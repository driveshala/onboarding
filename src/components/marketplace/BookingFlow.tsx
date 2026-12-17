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
        theme: { color: '#244DED' },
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
      <div className="rounded-xl border-2 border-[#086745]/30 bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#DEE4EF] pb-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ECFDF3] text-[#086745]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#086745]">
                {confirmation.mode === 'razorpay' ? 'Payment Verified & Confirmed' : 'Slot Reserved'}
              </span>
              <h2 className="text-xl font-extrabold tracking-tight text-[#102044]">
                {confirmation.mode === 'quote_request'
                  ? 'Batch & Fee Request Sent'
                  : 'Your Driving Course Is Booked'}
              </h2>
            </div>
          </div>

          <div className="rounded-lg border border-[#DEE4EF] bg-[#F6F8FC] px-3.5 py-2 text-left sm:text-right">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
              Booking Ref
            </span>
            <span className="font-mono text-[15px] font-bold text-[#102044]">
              {confirmation.bookingRef}
            </span>
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">School</dt>
            <dd className="mt-1 text-[14px] font-bold text-[#102044]">{confirmation.school.name}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">Course</dt>
            <dd className="mt-1 text-[14px] font-semibold text-[#102044]">{confirmation.packageName}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">Schedule</dt>
            <dd className="mt-1 font-mono text-[13px] font-semibold text-[#102044]">
              {confirmation.startDate} · {confirmation.slotLabel}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">Fee Status</dt>
            <dd className="mt-1 font-mono text-[14px] font-bold text-[#102044]">
              {confirmation.amountInr > 0
                ? `${formatInr(confirmation.amountInr)} (${confirmation.mode === 'razorpay' ? 'Paid' : 'Pay at School'})`
                : 'Shared on school call'}
            </dd>
          </div>
          {confirmation.paymentId && (
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">Payment ID</dt>
              <dd className="mt-1 font-mono text-[12.5px] text-[#52617A]">{confirmation.paymentId}</dd>
            </div>
          )}
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">School Phone</dt>
            <dd className="mt-1 font-mono text-[13px] text-[#102044]">
              {confirmation.school.phone || 'Assigned upon confirmation'}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#DEE4EF] pt-5">
          {mapsUrl && (
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#244DED] px-4 text-[13px] font-semibold text-white hover:bg-[#193AC4]"
            >
              Directions to School Gate
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#DEE4EF] bg-white px-4 text-[13px] font-semibold text-[#102044] hover:bg-[#F6F8FC]"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / Save Receipt
          </button>
          <button
            type="button"
            onClick={() => setConfirmation(null)}
            className="ml-auto text-[13px] font-medium text-[#64748B] hover:text-[#102044]"
          >
            Book another course
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 pb-28 lg:grid-cols-12 lg:pb-6">
      {/* Left column: Configurator steps */}
      <div className="space-y-6 lg:col-span-8">
        {/* Step 1: Course Package Selection */}
        <section className="rounded-xl border border-[#DEE4EF] bg-white p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[13px] font-bold uppercase tracking-wider text-[#102044]">
              1. Choose Course Package
            </h2>
            <span className="shrink-0 font-mono text-[11px] text-[#64748B]">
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
                        ? 'border-2 border-[#244DED] bg-[#EAF0FF]/35 shadow-xs'
                        : 'border border-[#DEE4EF] bg-white hover:border-[#C2CCDD]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                            selected ? 'border-2 border-[#244DED]' : 'border border-[#C2CCDD]'
                          }`}
                        >
                          {selected && <span className="h-2 w-2 rounded-full bg-[#244DED]" />}
                        </span>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[14.5px] font-bold text-[#102044]">{pkg.name}</span>
                            {pkg.is_popular && (
                              <span className="rounded bg-[#EAF0FF] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#244DED]">
                                Popular
                              </span>
                            )}
                          </div>
                          <p className="mt-1 font-mono text-[12px] text-[#64748B]">
                            {pkg.total_sessions} sessions · {pkg.session_duration_minutes} min
                            {pkg.includes_pickup ? ' · Doorstep Pickup' : ''}
                            {pkg.includes_test_preparation ? ' · RTO Prep' : ''}
                          </p>
                          {pkg.description && (
                            <p className="mt-1 text-[12.5px] text-[#52617A]">{pkg.description}</p>
                          )}
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <div className="font-mono text-[16px] font-bold text-[#102044] tabular-nums">
                          {formatInr(effective)}
                        </div>
                        {mrp > effective && (
                          <div className="font-mono text-[11.5px] text-[#64748B] line-through tabular-nums">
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
            <div className="rounded-xl border border-[#DEE4EF] bg-[#F6F8FC] p-4 text-[13px] text-[#52617A]">
              <p className="font-semibold text-[#102044]">
                Request batch timings &amp; customized fee directly from {school.name}
              </p>
              <p className="mt-1 text-[12.5px] text-[#64748B]">
                This recently verified school has not published fixed package tariffs online yet. Select your preferred schedule below and reserve a callback/slot with zero upfront charge.
              </p>
            </div>
          )}
        </section>

        {/* Step 2: Schedule, Trainer & Pickup */}
        <section className="rounded-xl border border-[#DEE4EF] bg-white p-4 sm:p-6">
          <h2 className="mb-4 text-[13px] font-bold uppercase tracking-wider text-[#102044]">
            2. Customize Schedule &amp; Preferences
          </h2>

          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-start-date"
                  className="mb-1.5 block text-[12.5px] font-semibold text-[#102044]"
                >
                  Preferred Start Date
                </label>
                <input
                  id="booking-start-date"
                  type="date"
                  min={todayIso}
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="h-11 w-full rounded-lg border border-[#DEE4EF] bg-white px-3 font-mono text-base text-[#102044] focus:border-[#244DED] focus:outline-none sm:text-[13px]"
                />
              </div>

              {canOfferFemaleTrainer && (
                <div>
                  <span className="mb-1.5 block text-[12.5px] font-semibold text-[#102044]">
                    Trainer Preference
                  </span>
                  <div className="grid h-11 grid-cols-2 rounded-lg border border-[#DEE4EF] bg-[#F6F8FC] p-1">
                    <button
                      type="button"
                      onClick={() => setTrainerPreference('any')}
                      className={`rounded-md text-[12px] transition ${
                        effectiveTrainerPreference === 'any'
                          ? 'bg-white font-semibold text-[#244DED] shadow-xs'
                          : 'font-medium text-[#64748B]'
                      }`}
                    >
                      Any Certified
                    </button>
                    <button
                      type="button"
                      onClick={() => setTrainerPreference('female')}
                      className={`rounded-md text-[12px] transition ${
                        effectiveTrainerPreference === 'female'
                          ? 'bg-white font-semibold text-[#244DED] shadow-xs'
                          : 'font-medium text-[#64748B]'
                      }`}
                    >
                      Female Trainer
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div>
              <span className="mb-1.5 block text-[12.5px] font-semibold text-[#102044]">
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
                      className={`h-10 rounded-lg px-2 font-mono text-[11.5px] tabular-nums transition sm:text-[12px] ${
                        active
                          ? 'border-2 border-[#244DED] bg-[#EAF0FF] font-semibold text-[#244DED]'
                          : 'border border-[#DEE4EF] bg-white font-medium text-[#102044] hover:border-[#C2CCDD]'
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
                <span className="mb-1.5 block text-[12.5px] font-semibold text-[#102044]">
                  Pickup Preference
                </span>
                <div className="grid grid-cols-2 rounded-lg border border-[#DEE4EF] bg-[#F6F8FC] p-1">
                  <button
                    type="button"
                    onClick={() => setPickupType('school_gate')}
                    className={`h-9 rounded-md text-[12.5px] transition ${
                      effectivePickupType === 'school_gate'
                        ? 'bg-white font-semibold text-[#244DED] shadow-xs'
                        : 'font-medium text-[#64748B]'
                    }`}
                  >
                    Start at School Gate
                  </button>
                  <button
                    type="button"
                    onClick={() => setPickupType('doorstep')}
                    className={`h-9 rounded-md text-[12.5px] transition ${
                      effectivePickupType === 'doorstep'
                        ? 'bg-white font-semibold text-[#244DED] shadow-xs'
                        : 'font-medium text-[#64748B]'
                    }`}
                  >
                    Doorstep Pickup
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-[#DEE4EF] bg-[#F6F8FC] px-3.5 py-2.5 text-[12.5px] text-[#52617A]">
                Lessons start directly at <strong className="text-[#102044]">{school.name}</strong> gate pin.
              </div>
            )}

            {effectivePickupType === 'doorstep' && (
              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="pickup-address-input"
                    className="text-[12.5px] font-semibold text-[#102044]"
                  >
                    Pickup Address / Landmark
                  </label>
                  <button
                    type="button"
                    onClick={detectPickupLocation}
                    disabled={locatingPickup}
                    className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#244DED] underline underline-offset-2 disabled:opacity-50"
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
                  className="h-11 w-full rounded-lg border border-[#DEE4EF] bg-white px-3 text-base text-[#102044] placeholder:text-[#8C9BB5] focus:border-[#244DED] focus:outline-none sm:text-[13.5px]"
                />
              </div>
            )}
          </div>
        </section>

        {/* Step 3: Learner Contact */}
        <section className="rounded-xl border border-[#DEE4EF] bg-white p-4 sm:p-6">
          <h2 className="mb-4 text-[13px] font-bold uppercase tracking-wider text-[#102044]">
            3. Learner Contact Details
          </h2>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="learner-full-name"
                className="mb-1.5 block text-[12.5px] font-semibold text-[#102044]"
              >
                Full Name <span className="font-bold text-[#244DED]">*</span>
              </label>
              <input
                id="learner-full-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Rohan Shetty"
                className="h-11 w-full rounded-lg border border-[#DEE4EF] bg-white px-3 text-base text-[#102044] placeholder:text-[#8C9BB5] focus:border-[#244DED] focus:outline-none sm:text-[13.5px]"
              />
            </div>

            <div>
              <label
                htmlFor="learner-phone"
                className="mb-1.5 block text-[12.5px] font-semibold text-[#102044]"
              >
                Mobile Number <span className="font-bold text-[#244DED]">*</span>
              </label>
              <div className="flex h-11 overflow-hidden rounded-lg border border-[#DEE4EF] focus-within:border-[#244DED]">
                <span className="inline-flex items-center border-r border-[#DEE4EF] bg-[#F6F8FC] px-3 font-mono text-[13px] font-semibold text-[#102044]">
                  +91
                </span>
                <input
                  id="learner-phone"
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="9845012345"
                  className="h-full w-full border-0 bg-white px-3 font-mono text-base text-[#102044] placeholder:text-[#8C9BB5] focus:outline-none sm:text-[13.5px]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="learner-email"
                className="mb-1.5 block text-[12.5px] font-semibold text-[#102044]"
              >
                Email Address (for receipt)
              </label>
              <input
                id="learner-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-11 w-full rounded-lg border border-[#DEE4EF] bg-white px-3 text-base text-[#102044] placeholder:text-[#8C9BB5] focus:border-[#244DED] focus:outline-none sm:text-[13.5px]"
              />
            </div>

            <div>
              <label
                htmlFor="learner-notes"
                className="mb-1.5 block text-[12.5px] font-semibold text-[#102044]"
              >
                Special Request (optional)
              </label>
              <input
                id="learner-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Need Learner's Licence help"
                className="h-11 w-full rounded-lg border border-[#DEE4EF] bg-white px-3 text-base text-[#102044] placeholder:text-[#8C9BB5] focus:border-[#244DED] focus:outline-none sm:text-[13.5px]"
              />
            </div>
          </div>

          {errorMsg && (
            <p className="mt-3 rounded-lg border border-[#B42318]/25 bg-[#FEF3F2] px-3 py-2 text-[12.5px] font-medium text-[#B42318]">
              {errorMsg}
            </p>
          )}
        </section>
      </div>

      {/* Desktop Right Checkout Summary */}
      <aside className="hidden lg:col-span-4 lg:block">
        <div className="sticky top-24 rounded-xl border border-[#C7D5FF] bg-white p-5 shadow-sm">
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#244DED]">
            Booking Summary
          </p>
          <h3 className="mt-1 text-[16px] font-bold text-[#102044]">
            {selectedPkg ? selectedPkg.name : 'Custom Course Inquiry'}
          </h3>
          <p className="mt-0.5 text-[12.5px] text-[#64748B]">{school.name}</p>

          <dl className="mt-4 space-y-2 border-y border-[#DEE4EF] py-3.5 text-[12.5px]">
            <div className="flex justify-between">
              <dt className="text-[#64748B]">Start date</dt>
              <dd className="font-mono font-semibold text-[#102044]">{startDate}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#64748B]">Slot</dt>
              <dd className="font-mono font-semibold text-[#102044]">
                {availableSlots.find((s) => s.key === resolvedTimeSlot)?.label}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#64748B]">Trainer</dt>
              <dd className="font-medium text-[#102044]">
                {effectiveTrainerPreference === 'female' ? 'Prefer Female' : 'Certified Instructor'}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#64748B]">Pickup</dt>
              <dd className="font-medium text-[#102044]">
                {effectivePickupType === 'doorstep' ? 'Doorstep Pickup' : 'School Gate'}
              </dd>
            </div>
          </dl>

          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-[13px] font-semibold text-[#64748B]">Total Fee</span>
            <span className="font-mono text-[22px] font-bold text-[#102044] tabular-nums">
              {effectiveTotalInr != null ? formatInr(effectiveTotalInr) : 'On Request'}
            </span>
          </div>

          <div className="mt-5 space-y-2.5">
            {showPayOnlineBtn && (
              <button
                type="button"
                disabled={busyMode !== null}
                onClick={handlePayOnline}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#244DED] text-[13.5px] font-semibold text-white transition hover:bg-[#193AC4] active:bg-[#19329E] disabled:bg-[#C7D5FF]"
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
                    ? 'border border-[#DEE4EF] bg-white text-[#102044] hover:border-[#244DED] hover:text-[#244DED]'
                    : 'h-11 bg-[#244DED] text-[13.5px] text-white hover:bg-[#193AC4]'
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

          <p className="mt-3.5 flex items-center gap-1.5 text-[11.5px] text-[#52617A]">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#086745]" />
            Direct school enrollment. Cancel or reschedule prior to batch start.
          </p>
        </div>
      </aside>

      {/* Mobile Sticky Bottom Checkout Bar */}
      <div className="safe-bottom fixed bottom-0 left-0 right-0 z-50 border-t border-[#DEE4EF] bg-white/95 px-4 py-2.5 backdrop-blur-md shadow-[0_-8px_24px_-8px_rgba(16,32,68,0.14)] lg:hidden">
        {showPayOnlineBtn && showPayAtSchoolBtn ? (
          <div className="mx-auto max-w-lg space-y-2">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#64748B]">
                Total Payable
              </span>
              <span className="font-mono text-[17px] font-bold text-[#102044] tabular-nums">
                {effectiveTotalInr != null ? formatInr(effectiveTotalInr) : 'On Call'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={busyMode !== null}
                onClick={handleReserveSlot}
                className="flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-[#DEE4EF] bg-white px-2 text-[12px] font-semibold text-[#102044] hover:border-[#244DED] disabled:opacity-60"
              >
                {busyMode === 'reserve' && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span className="truncate">Reserve at School</span>
              </button>
              <button
                type="button"
                disabled={busyMode !== null}
                onClick={handlePayOnline}
                className="flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-[#244DED] px-2 text-[12px] font-semibold text-white hover:bg-[#193AC4] disabled:bg-[#C7D5FF]"
              >
                {busyMode === 'razorpay' && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span className="truncate">Pay Online</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
            <div className="shrink-0">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                Total
              </span>
              <span className="font-mono text-[19px] font-bold text-[#102044] tabular-nums">
                {effectiveTotalInr != null ? formatInr(effectiveTotalInr) : 'On Call'}
              </span>
            </div>

            <div className="flex flex-1">
              {showPayOnlineBtn && (
                <button
                  type="button"
                  disabled={busyMode !== null}
                  onClick={handlePayOnline}
                  className="flex h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-[#244DED] text-[13px] font-semibold text-white hover:bg-[#193AC4] disabled:bg-[#C7D5FF]"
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
                  className="flex h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-[#244DED] text-[13px] font-semibold text-white hover:bg-[#193AC4] disabled:opacity-60"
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
        )}
      </div>
    </div>
  );
}
