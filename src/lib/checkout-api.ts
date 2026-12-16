import { resolveMarketplaceApiBase } from './marketplace-api.ts';

export type BookingSlotValue = string;

export const BOOKING_SLOTS: Array<{ value: BookingSlotValue; label: string }> = [
  { value: '07:00-09:00', label: '7:00 AM – 9:00 AM' },
  { value: '09:00-11:00', label: '9:00 AM – 11:00 AM' },
  { value: '16:00-18:00', label: '4:00 PM – 6:00 PM' },
  { value: '18:00-20:00', label: '6:00 PM – 8:00 PM' },
];

export interface CheckoutBookingPayload {
  schoolId: string;
  packageId: string | null;
  fullName: string;
  phone: string;
  email: string;
  startDate: string;
  timeSlot: BookingSlotValue;
  trainerPreference: 'any' | 'female';
  pickupType: 'school_gate' | 'doorstep';
  pickupAddress?: string;
  pickupLatitude?: number | null;
  pickupLongitude?: number | null;
  notes?: string;
}

export interface BookingConfirmationReceipt {
  mode: 'razorpay' | 'pay_at_school' | 'quote_request';
  bookingId: string | null;
  bookingRef: string;
  slotLabel: string;
  startDate: string;
  amountInr: number;
  paymentId?: string;
  packageName: string;
  school: {
    name: string;
    slug: string;
    address: string | null;
    city: string | null;
    pincode: string | null;
    phone: string | null;
    latitude: number | null;
    longitude: number | null;
  };
}

export async function createRazorpayBookingOrder(payload: CheckoutBookingPayload) {
  const base = resolveMarketplaceApiBase();
  const res = await fetch(`${base}/api/public/checkout/order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.ok) {
    throw new Error(json?.error || 'Could not start online checkout.');
  }
  return json as {
    ok: true;
    keyId: string;
    orderId: string;
    amountPaise: number;
    amountInr: number;
    currency: string;
    bookingRef: string;
    schoolName: string;
    packageName: string;
  };
}

export async function verifyRazorpayBooking(
  payload: CheckoutBookingPayload & {
    packageId: string;
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
    bookingRef: string;
  },
): Promise<BookingConfirmationReceipt> {
  const base = resolveMarketplaceApiBase();
  const res = await fetch(`${base}/api/public/checkout/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.ok) {
    throw new Error(json?.error || 'Could not confirm payment.');
  }
  return json as BookingConfirmationReceipt;
}

export async function reservePayAtSchoolBooking(
  payload: CheckoutBookingPayload,
): Promise<BookingConfirmationReceipt> {
  const base = resolveMarketplaceApiBase();
  const res = await fetch(`${base}/api/public/checkout/reserve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.ok) {
    throw new Error(json?.error || 'Could not reserve booking slot.');
  }
  return json as BookingConfirmationReceipt;
}

type RazorpayInstance = {
  on: (event: string, cb: (resp: { error?: { description?: string } }) => void) => void;
  open: () => void;
};

type RazorpayConstructor = new (opts: Record<string, unknown>) => RazorpayInstance;

export function loadRazorpayCheckoutScript(): Promise<RazorpayConstructor> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Checkout is only available in a browser.'));
  }
  const existing = (window as unknown as { Razorpay?: RazorpayConstructor }).Razorpay;
  if (existing) return Promise.resolve(existing);

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => {
      const ctor = (window as unknown as { Razorpay?: RazorpayConstructor }).Razorpay;
      if (ctor) resolve(ctor);
      else reject(new Error('Razorpay SDK failed to initialize.'));
    };
    script.onerror = () => reject(new Error('Could not load Razorpay checkout SDK.'));
    document.body.appendChild(script);
  });
}
