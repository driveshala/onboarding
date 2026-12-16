import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Loader2,
  LocateFixed,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import {
  type MarketplacePackage,
  type MarketplaceSchool,
  enrichSchool,
  formatInr,
  packageEffectivePrice,
} from '../../lib/catalog.ts';
import { buildGoogleMapsDirectionsUrl } from '../../lib/geo.ts';
import {
  type BookingConfirmationReceipt,
  type BookingSlotValue,
  createRazorpayBookingOrder,
  loadRazorpayCheckoutScript,
  reservePayAtSchoolBooking,
  verifyRazorpayBooking,
} from '../../lib/checkout-api.ts';
import { reverseGeocodeIndia } from '../../lib/marketplace-api.ts';

function getTodayIso() {
  return new Date().toISOString().split('T')[0];
}

function getTomorrowIso() {
  return new Date(Date.now() + 86_400_000).toISOString().split('T')[0];
}

export function BookingFlow({
  school,
  initialCourseFilter,
  initialStartDate,
}: {
  school: MarketplaceSchool;
  initialCourseFilter?: string;
  initialStartDate?: string;
}) {
  const enriched = useMemo(() => enrichSchool(school), [school]);
  const packages = useMemo(() => school.packages ?? [], [school.packages]);
  const availableSlots = enriched.enabledSlots;
  const paymentModes = enriched.paymentModes;
  const [todayIso] = useState(getTodayIso);

  const defaultPkgId = useMemo(() => {
    if (packages.length === 0) return null;
    if (initialCourseFilter === 'car_automatic') {
      const auto = packages.find((p) => p.transmission_type === 'automatic');
      if (auto) return auto.id;
    }
    if (initialCourseFilter === 'bike') {
      const bike = packages.find((p) => p.vehicle_type === 'bike');
      if (bike) return bike.id;
    }
    if (initialCourseFilter === 'car_manual') {
      const manual = packages.find(
        (p) => p.vehicle_type === 'car' && (p.transmission_type ?? 'manual') === 'manual',
      );
      if (manual) return manual.id;
    }
    return packages[0].id;
  }, [packages, initialCourseFilter]);

  const [selectedPkgId, setSelectedPkgId] = useState<string | null>(defaultPkgId);
  const [startDate, setStartDate] = useState(() => initialStartDate || getTomorrowIso());
  const [timeSlot, setTimeSlot] = useState<BookingSlotValue>(() => availableSlots[0]?.key ?? '07:00-09:00');
  const [trainerPreference, setTrainerPreference] = useState<'any' | 'female'>('any');
  const [pickupType, setPickupType] = useState<'school_gate' | 'doorstep'>('school_gate');
  const [pickupAddress, setPickupAddress] = useState('');
  const [pickupCoords, setPickupCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locatingPickup, setLocatingPickup] = useState(false);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  const [busyMode, setBusyMode] = useState<'razorpay' | 'reserve' | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmationReceipt | null>(null);

  const selectedPkg: MarketplacePackage | null =
    packages.find((p) => p.id === selectedPkgId) ?? packages[0] ?? null;

  const effectiveTotalInr = selectedPkg ? packageEffectivePrice(selectedPkg) : null;
  const canOfferPickup = enriched.supportsPickup || Boolean(selectedPkg?.includes_pickup);
  const canOfferFemaleTrainer = enriched.supportsFemaleTrainer;
  const effectivePickupType = canOfferPickup ? pickupType : 'school_gate';
  const effectiveTrainerPreference = canOfferFemaleTrainer ? trainerPreference : 'any';
  const resolvedTimeSlot = availableSlots.some((s) => s.key === timeSlot)
    ? timeSlot
    : availableSlots[0]?.key ?? '07:00-09:00';
  const showPayOnlineBtn = effectiveTotalInr != null && paymentModes.onlineRazorpay;
  const showPayAtSchoolBtn = effectiveTotalInr == null || paymentModes.payAtSchool;

  const detectPickupLocation = () => {
    if (!navigator.geolocation) {
      setErrorMsg('Browser GPS is unavailable. Type your pickup address manually.');
      return;
    }
    setLocatingPickup(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(6));
        const lng = Number(pos.coords.longitude.toFixed(6));
        setPickupCoords({ lat, lng });
        const area = await reverseGeocodeIndia(lat, lng);
        if (area) setPickupAddress(area);
        setLocatingPickup(false);
      },
      () => {
        setLocatingPickup(false);
        setErrorMsg('Could not access GPS permission. Enter pickup landmark manually.');
      },
      { enableHighAccuracy: true, timeout: 8000 },
    );
  };

  const validateClientForm = (): string | null => {
    if (fullName.trim().length < 2) return 'Enter your full name to continue.';
    const digits = phone.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(digits)) return 'Enter a valid 10-digit Indian mobile number.';
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return 'Enter a valid email address or leave it blank.';
    }
    if (!startDate) return 'Select a preferred start date.';
    if (effectivePickupType === 'doorstep' && pickupAddress.trim().length < 5) {
      return 'Enter your doorstep pickup address or landmark.';
    }
    return null;
  };

  const buildPayload = () => ({
    schoolId: school.id,
    packageId: selectedPkg?.id ?? null,
    fullName: fullName.trim(),
    phone: phone.trim(),
    email: email.trim(),
    startDate,
    timeSlot: resolvedTimeSlot,
    trainerPreference: effectiveTrainerPreference,
    pickupType: effectivePickupType,
    pickupAddress: effectivePickupType === 'doorstep' ? pickupAddress.trim() : undefined,
    pickupLatitude: pickupCoords?.lat ?? null,
    pickupLongitude: pickupCoords?.lng ?? null,
    notes: notes.trim() || undefined,
  });

  const handlePayOnline = async () => {
    const err = validateClientForm();
    if (err) {
      setErrorMsg(err);
      return;
    }
    if (!selectedPkg) {
      await handleReserveSlot();
      return;
    }

    setErrorMsg(null);
    setBusyMode('razorpay');
    try {
      const order = await createRazorpayBookingOrder(buildPayload());
      const RazorpayCtor = await loadRazorpayCheckoutScript();

      const rzp = new RazorpayCtor({
        key: order.keyId,
        amount: order.amountPaise,
        currency: order.currency,
        name: 'DriveShala',
        description: `${order.packageName} — ${order.schoolName}`,
        order_id: order.orderId,
        prefill: {
          name: fullName.trim(),
          contact: `+91${phone.replace(/\D/g, '').slice(-10)}`,
          ...(email.trim() ? { email: email.trim() } : {}),
        },
        theme: { color: '#0A0A0A' },
        modal: {
          ondismiss: () => {
            setBusyMode(null);
          },
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const receipt = await verifyRazorpayBooking({
              ...buildPayload(),
              packageId: selectedPkg.id,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              bookingRef: order.bookingRef,
            });
            setConfirmation(receipt);
          } catch (verifyErr) {
            setErrorMsg(
              verifyErr instanceof Error
                ? verifyErr.message
                : 'Payment received, but confirmation failed. Contact support with your payment ID.',
            );
          } finally {
            setBusyMode(null);
          }
        },
      });

      rzp.on('payment.failed', (resp) => {
        setBusyMode(null);
        setErrorMsg(resp.error?.description || 'Payment did not complete. You can retry or reserve at school.');
      });

      rzp.open();
    } catch (e) {
      setBusyMode(null);
      setErrorMsg(e instanceof Error ? e.message : 'Unable to start Razorpay checkout.');
    }
  };

  const handleReserveSlot = async () => {
    const err = validateClientForm();
    if (err) {
      setErrorMsg(err);
      return;
    }
    setErrorMsg(null);
    setBusyMode('reserve');
    try {
      const receipt = await reservePayAtSchoolBooking(buildPayload());
      setConfirmation(receipt);
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : 'Could not complete slot reservation.');
    } finally {
      setBusyMode(null);
    }
  };

  if (confirmation) {
    const mapsUrl =
      confirmation.school.latitude != null && confirmation.school.longitude != null
        ? buildGoogleMapsDirectionsUrl(
            Number(confirmation.school.latitude),
            Number(confirmation.school.longitude),
          )
        : null;

    return (
      <div className="rounded-xl border-2 border-[#0A0A0A] bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E6EB] pb-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0A0A0A] text-[#FAFAFA]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A0A0A]">
                {confirmation.mode === 'razorpay' ? 'Payment Verified & Confirmed' : 'Slot Reserved'}
              </span>
              <h2 className="text-xl font-extrabold tracking-tight text-[#0A0A0A]">
                {confirmation.mode === 'quote_request'
                  ? 'Batch & Fee Request Sent'
                  : 'Your Driving Course Is Booked'}
              </h2>
            </div>
          </div>

          <div className="rounded-lg border border-[#E4E6EB] bg-[#FAFAFA] px-3.5 py-2 text-left sm:text-right">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
              Booking Ref
            </span>
            <span className="font-mono text-[15px] font-bold text-[#0A0A0A]">
              {confirmation.bookingRef}
            </span>
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">School</dt>
            <dd className="mt-1 text-[14px] font-bold text-[#0A0A0A]">{confirmation.school.name}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">Course</dt>
            <dd className="mt-1 text-[14px] font-semibold text-[#0A0A0A]">{confirmation.packageName}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">Schedule</dt>
            <dd className="mt-1 font-mono text-[13px] font-semibold text-[#0A0A0A]">
              {confirmation.startDate} · {confirmation.slotLabel}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">Fee Status</dt>
            <dd className="mt-1 font-mono text-[14px] font-bold text-[#0A0A0A]">
              {confirmation.amountInr > 0
                ? `${formatInr(confirmation.amountInr)} (${confirmation.mode === 'razorpay' ? 'Paid' : 'Pay at School'})`
                : 'Shared on school call'}
            </dd>
          </div>
          {confirmation.paymentId && (
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">Payment ID</dt>
              <dd className="mt-1 font-mono text-[12.5px] text-[#374151]">{confirmation.paymentId}</dd>
            </div>
          )}
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">School Phone</dt>
            <dd className="mt-1 font-mono text-[13px] text-[#0A0A0A]">
              {confirmation.school.phone || 'Assigned upon confirmation'}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E4E6EB] pt-5">
          {mapsUrl && (
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0A0A0A] px-4 text-[13px] font-semibold text-[#FAFAFA] hover:bg-[#1C1C1C]"
            >
              Directions to School Gate
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#E4E6EB] bg-white px-4 text-[13px] font-semibold text-[#0A0A0A] hover:bg-[#FAFAFA]"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / Save Receipt
          </button>
          <button
            type="button"
            onClick={() => setConfirmation(null)}
            className="ml-auto text-[13px] font-medium text-[#6B7280] hover:text-[#0A0A0A]"
          >
            Book another course
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 pb-32 lg:grid-cols-12 lg:pb-6">
      {/* Left column: Configurator steps */}
      <div className="space-y-6 lg:col-span-8">
        {/* Step 1: Course Package Selection */}
        <section className="rounded-xl border border-[#E4E6EB] bg-white p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[13px] font-bold uppercase tracking-wider text-[#0A0A0A]">
              1. Choose Course Package
            </h2>
            <span className="font-mono text-[11px] text-[#6B7280]">
              {packages.length > 0 ? `${packages.length} active plans` : 'Custom batch'}
            </span>
          </div>

          {packages.length > 0 ? (
            <div className="space-y-2.5" role="radiogroup" aria-label="Driving course packages">
              {packages.map((pkg) => {
                const selected = selectedPkg?.id === pkg.id;
                const effective = packageEffectivePrice(pkg);
                const mrp = Math.round(Number(pkg.price || 0));
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setSelectedPkgId(pkg.id)}
                    className={`w-full rounded-xl p-4 text-left transition-all ${
                      selected
                        ? 'border-2 border-[#0A0A0A] bg-white shadow-xs'
                        : 'border border-[#E4E6EB] bg-white hover:border-[#9CA3AF]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                            selected ? 'border-2 border-[#0A0A0A]' : 'border border-[#9CA3AF]'
                          }`}
                        >
                          {selected && <span className="h-2 w-2 rounded-full bg-[#0A0A0A]" />}
                        </span>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[14.5px] font-bold text-[#0A0A0A]">{pkg.name}</span>
                            {pkg.is_popular && (
                              <span className="rounded bg-[#0A0A0A] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#FAFAFA]">
                                Popular
                              </span>
                            )}
                          </div>
                          <p className="mt-1 font-mono text-[12px] text-[#6B7280]">
                            {pkg.total_sessions} sessions · {pkg.session_duration_minutes} min
                            {pkg.includes_pickup ? ' · Doorstep Pickup' : ''}
                            {pkg.includes_test_preparation ? ' · RTO Prep' : ''}
                          </p>
                          {pkg.description && (
                            <p className="mt-1 text-[12.5px] text-[#4B5563]">{pkg.description}</p>
                          )}
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <div className="font-mono text-[16px] font-bold text-[#0A0A0A] tabular-nums">
                          {formatInr(effective)}
                        </div>
                        {mrp > effective && (
                          <div className="font-mono text-[11.5px] text-[#6B7280] line-through tabular-nums">
                            {formatInr(mrp)}
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-[#E4E6EB] bg-[#FAFAFA] p-4 text-[13px] text-[#374151]">
              <p className="font-semibold text-[#0A0A0A]">
                Request batch timings &amp; customized fee directly from {school.name}
              </p>
              <p className="mt-1 text-[12.5px] text-[#6B7280]">
                This recently verified school has not published fixed package tariffs online yet. Select your preferred schedule below and reserve a callback/slot with zero upfront charge.
              </p>
            </div>
          )}
        </section>

        {/* Step 2: Schedule, Trainer & Pickup */}
        <section className="rounded-xl border border-[#E4E6EB] bg-white p-4 sm:p-6">
          <h2 className="mb-4 text-[13px] font-bold uppercase tracking-wider text-[#0A0A0A]">
            2. Customize Schedule &amp; Preferences
          </h2>

          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-start-date"
                  className="mb-1.5 block text-[12.5px] font-semibold text-[#0A0A0A]"
                >
                  Preferred Start Date
                </label>
                <input
                  id="booking-start-date"
                  type="date"
                  min={todayIso}
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="h-11 w-full rounded-lg border border-[#E4E6EB] bg-white px-3 font-mono text-base text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none sm:text-[13px]"
                />
              </div>

              {canOfferFemaleTrainer && (
                <div>
                  <span className="mb-1.5 block text-[12.5px] font-semibold text-[#0A0A0A]">
                    Trainer Preference
                  </span>
                  <div className="grid h-11 grid-cols-2 rounded-lg border border-[#E4E6EB] bg-[#FAFAFA] p-1">
                    <button
                      type="button"
                      onClick={() => setTrainerPreference('any')}
                      className={`rounded-md text-[12px] transition ${
                        effectiveTrainerPreference === 'any'
                          ? 'bg-white font-semibold text-[#0A0A0A] shadow-xs'
                          : 'font-medium text-[#6B7280]'
                      }`}
                    >
                      Any Certified
                    </button>
                    <button
                      type="button"
                      onClick={() => setTrainerPreference('female')}
                      className={`rounded-md text-[12px] transition ${
                        effectiveTrainerPreference === 'female'
                          ? 'bg-white font-semibold text-[#0A0A0A] shadow-xs'
                          : 'font-medium text-[#6B7280]'
                      }`}
                    >
                      Female Trainer
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div>
              <span className="mb-1.5 block text-[12.5px] font-semibold text-[#0A0A0A]">
                Available Training Slots
              </span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                {availableSlots.map((s) => {
                  const active = resolvedTimeSlot === s.key;
                  return (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() => setTimeSlot(s.key)}
                      className={`h-10 rounded-lg font-mono text-[12px] tabular-nums transition ${
                        active
                          ? 'border-2 border-[#0A0A0A] bg-[#0A0A0A] font-semibold text-white'
                          : 'border border-[#E4E6EB] bg-white font-medium text-[#0A0A0A] hover:border-[#9CA3AF]'
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {canOfferPickup ? (
              <div>
                <span className="mb-1.5 block text-[12.5px] font-semibold text-[#0A0A0A]">
                  Pickup Preference
                </span>
                <div className="grid grid-cols-2 rounded-lg border border-[#E4E6EB] bg-[#FAFAFA] p-1">
                  <button
                    type="button"
                    onClick={() => setPickupType('school_gate')}
                    className={`h-9 rounded-md text-[12.5px] transition ${
                      effectivePickupType === 'school_gate'
                        ? 'bg-white font-semibold text-[#0A0A0A] shadow-xs'
                        : 'font-medium text-[#6B7280]'
                    }`}
                  >
                    Start at School Gate
                  </button>
                  <button
                    type="button"
                    onClick={() => setPickupType('doorstep')}
                    className={`h-9 rounded-md text-[12.5px] transition ${
                      effectivePickupType === 'doorstep'
                        ? 'bg-white font-semibold text-[#0A0A0A] shadow-xs'
                        : 'font-medium text-[#6B7280]'
                    }`}
                  >
                    Doorstep Pickup
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-[#E4E6EB] bg-[#FAFAFA] px-3.5 py-2.5 text-[12.5px] text-[#374151]">
                Lessons start directly at <strong className="text-[#0A0A0A]">{school.name}</strong> gate pin.
              </div>
            )}

            {effectivePickupType === 'doorstep' && (
              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="pickup-address-input"
                    className="text-[12.5px] font-semibold text-[#0A0A0A]"
                  >
                    Pickup Address / Landmark
                  </label>
                  <button
                    type="button"
                    onClick={detectPickupLocation}
                    disabled={locatingPickup}
                    className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#0A0A0A] underline underline-offset-2 disabled:opacity-50"
                  >
                    {locatingPickup ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <LocateFixed className="h-3 w-3" />
                    )}
                    Use GPS address
                  </button>
                </div>
                <input
                  id="pickup-address-input"
                  type="text"
                  value={pickupAddress}
                  onChange={(e) => setPickupAddress(e.target.value)}
                  placeholder="House/Apartment, Street, Nearest Landmark"
                  className="h-11 w-full rounded-lg border border-[#E4E6EB] bg-white px-3 text-base text-[#0A0A0A] placeholder:text-[#9CA3AF] focus:border-[#0A0A0A] focus:outline-none sm:text-[13.5px]"
                />
              </div>
            )}
          </div>
        </section>

        {/* Step 3: Learner Contact */}
        <section className="rounded-xl border border-[#E4E6EB] bg-white p-4 sm:p-6">
          <h2 className="mb-4 text-[13px] font-bold uppercase tracking-wider text-[#0A0A0A]">
            3. Learner Contact Details
          </h2>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="learner-full-name"
                className="mb-1.5 block text-[12.5px] font-semibold text-[#0A0A0A]"
              >
                Full Name <span className="font-bold text-[#0A0A0A]">*</span>
              </label>
              <input
                id="learner-full-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Rohan Shetty"
                className="h-11 w-full rounded-lg border border-[#E4E6EB] bg-white px-3 text-base text-[#0A0A0A] placeholder:text-[#9CA3AF] focus:border-[#0A0A0A] focus:outline-none sm:text-[13.5px]"
              />
            </div>

            <div>
              <label
                htmlFor="learner-phone"
                className="mb-1.5 block text-[12.5px] font-semibold text-[#0A0A0A]"
              >
                Mobile Number <span className="font-bold text-[#0A0A0A]">*</span>
              </label>
              <div className="flex h-11 overflow-hidden rounded-lg border border-[#E4E6EB] focus-within:border-[#0A0A0A]">
                <span className="inline-flex items-center border-r border-[#E4E6EB] bg-[#FAFAFA] px-3 font-mono text-[13px] font-semibold text-[#0A0A0A]">
                  +91
                </span>
                <input
                  id="learner-phone"
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="9845012345"
                  className="h-full w-full border-0 bg-white px-3 font-mono text-base text-[#0A0A0A] placeholder:text-[#9CA3AF] focus:outline-none sm:text-[13.5px]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="learner-email"
                className="mb-1.5 block text-[12.5px] font-semibold text-[#0A0A0A]"
              >
                Email Address (for receipt)
              </label>
              <input
                id="learner-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-11 w-full rounded-lg border border-[#E4E6EB] bg-white px-3 text-base text-[#0A0A0A] placeholder:text-[#9CA3AF] focus:border-[#0A0A0A] focus:outline-none sm:text-[13.5px]"
              />
            </div>

            <div>
              <label
                htmlFor="learner-notes"
                className="mb-1.5 block text-[12.5px] font-semibold text-[#0A0A0A]"
              >
                Special Request (optional)
              </label>
              <input
                id="learner-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Need Learner's Licence help"
                className="h-11 w-full rounded-lg border border-[#E4E6EB] bg-white px-3 text-base text-[#0A0A0A] placeholder:text-[#9CA3AF] focus:border-[#0A0A0A] focus:outline-none sm:text-[13.5px]"
              />
            </div>
          </div>

          {errorMsg && (
            <p className="mt-3 rounded-lg border border-[#0A0A0A] bg-[#0A0A0A]/[0.04] px-3 py-2 text-[12.5px] font-medium text-[#0A0A0A]">
              {errorMsg}
            </p>
          )}
        </section>
      </div>

      {/* Desktop Right Checkout Summary */}
      <aside className="hidden lg:col-span-4 lg:block">
        <div className="sticky top-24 rounded-xl border border-[#0A0A0A] bg-white p-5 shadow-sm">
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#6B7280]">
            Booking Summary
          </p>
          <h3 className="mt-1 text-[16px] font-bold text-[#0A0A0A]">
            {selectedPkg ? selectedPkg.name : 'Custom Course Inquiry'}
          </h3>
          <p className="mt-0.5 text-[12.5px] text-[#6B7280]">{school.name}</p>

          <dl className="mt-4 space-y-2 border-y border-[#E4E6EB] py-3.5 text-[12.5px]">
            <div className="flex justify-between">
              <dt className="text-[#6B7280]">Start date</dt>
              <dd className="font-mono font-semibold text-[#0A0A0A]">{startDate}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#6B7280]">Slot</dt>
              <dd className="font-mono font-semibold text-[#0A0A0A]">
                {availableSlots.find((s) => s.key === resolvedTimeSlot)?.label}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#6B7280]">Trainer</dt>
              <dd className="font-medium text-[#0A0A0A]">
                {effectiveTrainerPreference === 'female' ? 'Prefer Female' : 'Certified Instructor'}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#6B7280]">Pickup</dt>
              <dd className="font-medium text-[#0A0A0A]">
                {effectivePickupType === 'doorstep' ? 'Doorstep Pickup' : 'School Gate'}
              </dd>
            </div>
          </dl>

          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-[13px] font-semibold text-[#6B7280]">Total Fee</span>
            <span className="font-mono text-[22px] font-bold text-[#0A0A0A] tabular-nums">
              {effectiveTotalInr != null ? formatInr(effectiveTotalInr) : 'On Request'}
            </span>
          </div>

          <div className="mt-5 space-y-2.5">
            {showPayOnlineBtn && (
              <button
                type="button"
                disabled={busyMode !== null}
                onClick={handlePayOnline}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0A0A0A] text-[13.5px] font-semibold text-[#FAFAFA] transition hover:bg-[#1C1C1C] disabled:opacity-60"
              >
                {busyMode === 'razorpay' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CreditCard className="h-4 w-4" />
                )}
                <span>Pay Online via Razorpay</span>
              </button>
            )}

            {showPayAtSchoolBtn && (
              <button
                type="button"
                disabled={busyMode !== null}
                onClick={handleReserveSlot}
                className={`flex h-10 w-full items-center justify-center gap-2 rounded-lg text-[13px] font-semibold transition disabled:opacity-60 ${
                  showPayOnlineBtn
                    ? 'border border-[#0A0A0A] bg-white text-[#0A0A0A] hover:bg-[#FAFAFA]'
                    : 'h-11 bg-[#0A0A0A] text-[13.5px] text-[#FAFAFA] hover:bg-[#1C1C1C]'
                }`}
              >
                {busyMode === 'reserve' && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>
                  {effectiveTotalInr != null
                    ? 'Reserve Slot — Pay at School'
                    : 'Request Batch Slot & Quote'}
                </span>
              </button>
            )}
          </div>

          <p className="mt-3.5 flex items-center gap-1.5 text-[11.5px] text-[#0A0A0A]/65">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#0A0A0A]" />
            Direct school enrollment. Cancel or reschedule prior to batch start.
          </p>
        </div>
      </aside>

      {/* Mobile Sticky Bottom Checkout Bar */}
      <div className="safe-bottom fixed bottom-0 left-0 right-0 z-40 border-t border-[#E4E6EB] bg-white px-4 py-3 shadow-[0_-8px_24px_-8px_rgba(17,19,24,0.12)] lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="shrink-0">
            <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6B7280]">
              Total
            </span>
            <span className="font-mono text-[19px] font-bold text-[#0A0A0A] tabular-nums">
              {effectiveTotalInr != null ? formatInr(effectiveTotalInr) : 'On Call'}
            </span>
          </div>

          <div className="flex flex-1 flex-col gap-1.5">
            {showPayOnlineBtn && (
              <button
                type="button"
                disabled={busyMode !== null}
                onClick={handlePayOnline}
                className="flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-[#0A0A0A] text-[12.5px] font-semibold text-[#FAFAFA] disabled:opacity-60"
              >
                {busyMode === 'razorpay' && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Pay Online via Razorpay</span>
              </button>
            )}
            {showPayAtSchoolBtn && (
              <button
                type="button"
                disabled={busyMode !== null}
                onClick={handleReserveSlot}
                className={`flex w-full items-center justify-center gap-1.5 rounded-lg font-semibold disabled:opacity-60 ${
                  showPayOnlineBtn
                    ? 'min-h-[42px] border border-[#0A0A0A] bg-white text-[12.5px] text-[#0A0A0A]'
                    : 'min-h-[44px] bg-[#0A0A0A] text-[13px] text-[#FAFAFA]'
                }`}
              >
                {busyMode === 'reserve' && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>
                  {effectiveTotalInr != null
                    ? 'Reserve Slot — Pay at School'
                    : 'Request Batch Slot & Quote'}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
