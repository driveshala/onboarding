import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  ExternalLink,
  Loader2,
  MapPin,
  MessageSquarePlus,
  Phone,
  Star,
} from 'lucide-react';
import SEOHead from '../components/ui/SEOHead.tsx';
import PageContainer from '../components/layout/PageContainer.tsx';
import Header from '../components/layout/Header.tsx';
import Footer from '../components/layout/Footer.tsx';
import { SchoolsMap } from '../components/marketplace/SchoolsMap.tsx';
import { BookingFlow } from '../components/marketplace/BookingFlow.tsx';
import { enrichSchool, type MarketplaceReview, type MarketplaceSchool } from '../lib/catalog.ts';
import { buildGoogleMapsDirectionsUrl, isValidIndiaCoord } from '../lib/geo.ts';
import { fetchMarketplaceCatalog, fetchSchoolBySlug, resolveMarketplaceApiBase } from '../lib/marketplace-api.ts';

export default function SchoolDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();

  const [school, setSchool] = useState<MarketplaceSchool | null>(null);
  const [loading, setLoading] = useState(true);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [revPhone, setRevPhone] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState('');
  const [revComment, setRevComment] = useState('');
  const [revBusy, setRevBusy] = useState(false);
  const [revError, setRevError] = useState<string | null>(null);
  const [revSuccess, setRevSuccess] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchSchoolBySlug(slug)
      .then((row) => {
        if (active) {
          setSchool(row);
          setActivePhotoIdx(0);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const enriched = useMemo(() => (school ? enrichSchool(school) : null), [school]);
  const schoolPhotos = school?.photos?.length
    ? school.photos
    : school?.cover_image_url
      ? [school.cover_image_url]
      : [];
  const hasPin = isValidIndiaCoord(school?.latitude, school?.longitude);
  const mapsUrl = hasPin
    ? buildGoogleMapsDirectionsUrl(Number(school?.latitude), Number(school?.longitude))
    : null;

  async function handleSubmitReview(e: React.FormEvent) {
    e.preventDefault();
    if (!school) return;
    setRevError(null);
    setRevSuccess(null);
    setRevBusy(true);
    try {
      const base = resolveMarketplaceApiBase();
      const res = await fetch(`${base}/api/public/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          schoolId: school.id,
          phone: revPhone.trim(),
          rating: revRating,
          title: revTitle.trim() || undefined,
          comment: revComment.trim(),
        }),
      });
      const json = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        review?: MarketplaceReview;
      } | null;
      if (!res.ok || !json?.ok) {
        throw new Error(json?.error || 'Could not submit verified review.');
      }
      setRevSuccess('Your verified DriveShala review is published.');
      setReviewFormOpen(false);
      setRevPhone('');
      setRevTitle('');
      setRevComment('');
      const refreshed = await fetchMarketplaceCatalog(true);
      const updated = refreshed.find((x) => x.id === school.id) ?? null;
      if (updated) setSchool(updated);
    } catch (err) {
      setRevError(err instanceof Error ? err.message : 'Could not publish review.');
    } finally {
      setRevBusy(false);
    }
  }

  return (
    <PageContainer>
      <SEOHead
        title={
          school
            ? `${school.name} (${school.city || 'Verified'}) — Packages & Booking | DriveShala`
            : 'Driving School Details | DriveShala'
        }
        description={
          school
            ? `Book Manual, Automatic, or Two-Wheeler driving lessons at ${school.name}, ${school.address || school.city || ''}. View pinned gate location & transparent fees.`
            : 'Explore verified motor driving schools on DriveShala.'
        }
        canonical={`https://driveshala.com/schools/${slug}`}
      />
      <Header />

      <main className="min-h-[75vh] bg-[#FAFAFA] py-6 sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex items-center justify-between gap-3">
            <Link
              to="/schools"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0A0A0A] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All driving schools</span>
            </Link>

            {school?.isKycVerified && (
              <span className="inline-flex items-center gap-1 rounded-md border border-[#0A0A0A]/20 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0A0A0A]">
                <BadgeCheck className="h-3.5 w-3.5 text-[#0A0A0A]" />
                RTO Verified School
              </span>
            )}
          </div>

          {loading ? (
            <div className="space-y-4">
              <div className="h-44 animate-pulse rounded-xl border border-[#E4E6EB] bg-white" />
              <div className="h-80 animate-pulse rounded-xl border border-[#E4E6EB] bg-white" />
            </div>
          ) : !school || !enriched ? (
            <div className="rounded-xl border border-[#E4E6EB] bg-white p-10 text-center">
              <h1 className="text-xl font-bold text-[#0A0A0A]">Driving school not found</h1>
              <p className="mt-2 text-[14px] text-[#6B7280]">
                The requested school may have updated its listing or URL.
              </p>
              <Link
                to="/schools"
                className="mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-[#0A0A0A] px-5 text-[13px] font-semibold text-[#FAFAFA]"
              >
                Browse Active Schools
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Top School Overview + Gate Map Strip */}
              <section className="rounded-xl border border-[#E4E6EB] bg-white p-4 sm:p-6">
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
                  <div className="space-y-3 lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h1 className="text-[22px] font-extrabold tracking-tight text-[#0A0A0A] sm:text-[28px]">
                        {school.name}
                      </h1>

                      {enriched.hasDriveShalaRating && (
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#0A0A0A] bg-[#0A0A0A] px-2.5 py-1 font-mono text-[11.5px] font-bold text-[#FAFAFA] tabular-nums">
                          <span>DriveShala</span>
                          <Star className="h-3 w-3 fill-[#FAFAFA] text-[#FAFAFA]" />
                          <span>
                            {Number(school.driveshalaRating).toFixed(1)} ({school.driveshalaReviewCount})
                          </span>
                        </span>
                      )}

                      {enriched.hasGoogleRating &&
                        (school.googleMapsUrl ? (
                          <a
                            href={school.googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md border border-[#0A0A0A]/20 bg-[#FAFAFA] px-2.5 py-1 font-mono text-[11.5px] font-bold text-[#0A0A0A] tabular-nums hover:border-[#0A0A0A]"
                          >
                            <span>Google Maps</span>
                            <Star className="h-3 w-3 fill-[#0A0A0A] text-[#0A0A0A]" />
                            <span>
                              {Number(school.googleRating).toFixed(1)} ({school.googleReviewCount})
                            </span>
                            <ExternalLink className="h-3 w-3 text-[#6B7280]" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#0A0A0A]/20 bg-[#FAFAFA] px-2.5 py-1 font-mono text-[11.5px] font-bold text-[#0A0A0A] tabular-nums">
                            <span>Google Maps</span>
                            <Star className="h-3 w-3 fill-[#0A0A0A] text-[#0A0A0A]" />
                            <span>
                              {Number(school.googleRating).toFixed(1)} ({school.googleReviewCount})
                            </span>
                          </span>
                        ))}
                    </div>

                    {school.listingConfig?.description && (
                      <p className="text-[13.5px] leading-relaxed text-[#4B5563]">
                        {school.listingConfig.description}
                      </p>
                    )}

                    <p className="flex items-start gap-2 text-[14px] text-[#374151]">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0A0A0A]" />
                      <span>
                        {[school.address, school.city, school.state, school.pincode]
                          .filter(Boolean)
                          .join(', ')}
                      </span>
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {mapsUrl && (
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#0A0A0A] bg-white px-3 text-[12.5px] font-semibold text-[#0A0A0A] hover:bg-[#FAFAFA]"
                        >
                          <span>Directions to School Gate</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {school.phone && (
                        <a
                          href={`tel:${school.phone}`}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E4E6EB] bg-[#FAFAFA] px-3 font-mono text-[12.5px] font-medium text-[#0A0A0A] hover:border-[#0A0A0A]"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#6B7280]" />
                          <span>{school.phone}</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {hasPin && (
                    <div className="lg:col-span-5">
                      <div className="overflow-hidden rounded-xl border border-[#E4E6EB]">
                        <SchoolsMap
                          schools={[enriched]}
                          selectedSchoolId={school.id}
                          singleSchoolMode
                          heightClassName="h-44 sm:h-48"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {schoolPhotos.length > 0 && (
                  <div className="mt-5 border-t border-[#E4E6EB] pt-5">
                    <div className="overflow-hidden rounded-xl border border-[#E4E6EB] bg-[#FAFAFA]">
                      <div className="aspect-[16/9] max-h-[360px] w-full overflow-hidden">
                        <img
                          src={schoolPhotos[activePhotoIdx] ?? schoolPhotos[0]}
                          alt={`${school.name} photo ${activePhotoIdx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                    {schoolPhotos.length > 1 && (
                      <div className="mt-2.5 flex items-center gap-2 overflow-x-auto pb-1">
                        {schoolPhotos.map((url, idx) => (
                          <button
                            key={url}
                            type="button"
                            onClick={() => setActivePhotoIdx(idx)}
                            className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                              idx === activePhotoIdx
                                ? 'border-[#0A0A0A]'
                                : 'border-transparent opacity-70 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={url}
                              alt={`${school.name} thumbnail ${idx + 1}`}
                              className="h-full w-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </section>

              {/* Course Package Selection & Checkout */}
              <BookingFlow
                school={school}
                initialCourseFilter={searchParams.get('course') ?? undefined}
                initialStartDate={searchParams.get('date') ?? undefined}
              />

              {/* Verified DriveShala Reviews + Enrolled Learner Submission */}
              <section className="rounded-xl border border-[#E4E6EB] bg-white p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-[13px] font-bold uppercase tracking-wider text-[#0A0A0A]">
                      DriveShala Learner Reviews
                    </h2>
                    <p className="mt-0.5 text-[12.5px] text-[#6B7280]">
                      {enriched.hasDriveShalaRating
                        ? `${Number(school.driveshalaRating).toFixed(1)} average from ${school.driveshalaReviewCount} verified DriveShala learner${school.driveshalaReviewCount === 1 ? '' : 's'}.`
                        : 'Only students who enrolled or booked with this school can publish a verified review.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setReviewFormOpen((v) => !v);
                      setRevError(null);
                      setRevSuccess(null);
                    }}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#0A0A0A] bg-white px-3 text-[12.5px] font-semibold text-[#0A0A0A] hover:bg-[#FAFAFA]"
                  >
                    <MessageSquarePlus className="h-3.5 w-3.5" />
                    <span>{reviewFormOpen ? 'Close form' : 'Rate this school'}</span>
                  </button>
                </div>

                {revSuccess && (
                  <p className="mt-3 rounded-lg border border-[#0A0A0A] bg-[#FAFAFA] px-3 py-2 text-[12.5px] font-medium text-[#0A0A0A]">
                    {revSuccess}
                  </p>
                )}

                {reviewFormOpen && (
                  <form
                    onSubmit={(e) => void handleSubmitReview(e)}
                    className="mt-4 space-y-3 rounded-xl border border-[#E4E6EB] bg-[#FAFAFA] p-4"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="review-phone"
                          className="mb-1 block text-[12px] font-semibold text-[#0A0A0A]"
                        >
                          Registered Student Mobile
                        </label>
                        <input
                          id="review-phone"
                          type="tel"
                          required
                          maxLength={10}
                          value={revPhone}
                          onChange={(e) => setRevPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                          placeholder="10-digit enrolled number"
                          className="h-10 w-full rounded-lg border border-[#E4E6EB] bg-white px-3 font-mono text-[13px] text-[#0A0A0A]"
                        />
                      </div>

                      <div>
                        <span className="mb-1 block text-[12px] font-semibold text-[#0A0A0A]">
                          Rating (1 to 5)
                        </span>
                        <div className="flex items-center gap-1.5">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <button
                              key={n}
                              type="button"
                              onClick={() => setRevRating(n)}
                              className={`inline-flex h-10 flex-1 items-center justify-center gap-1 rounded-lg border font-mono text-[13px] font-bold transition ${
                                revRating >= n
                                  ? 'border-[#0A0A0A] bg-[#0A0A0A] text-[#FAFAFA]'
                                  : 'border-[#E4E6EB] bg-white text-[#6B7280]'
                              }`}
                            >
                              {n}★
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="review-title"
                        className="mb-1 block text-[12px] font-semibold text-[#0A0A0A]"
                      >
                        Headline (optional)
                      </label>
                      <input
                        id="review-title"
                        type="text"
                        maxLength={100}
                        value={revTitle}
                        onChange={(e) => setRevTitle(e.target.value)}
                        placeholder="e.g. Patient instructor & clear RTO test prep"
                        className="h-10 w-full rounded-lg border border-[#E4E6EB] bg-white px-3 text-[13px] text-[#0A0A0A]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="review-comment"
                        className="mb-1 block text-[12px] font-semibold text-[#0A0A0A]"
                      >
                        Your real experience
                      </label>
                      <textarea
                        id="review-comment"
                        required
                        rows={2}
                        maxLength={500}
                        value={revComment}
                        onChange={(e) => setRevComment(e.target.value)}
                        placeholder="Share instructor quality, vehicle condition, or schedule adherence..."
                        className="w-full rounded-lg border border-[#E4E6EB] bg-white p-3 text-[13px] text-[#0A0A0A]"
                      />
                    </div>

                    {revError && (
                      <p className="rounded-lg border border-[#0A0A0A] bg-white px-3 py-2 text-[12.5px] font-medium text-[#0A0A0A]">
                        {revError}
                      </p>
                    )}

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={revBusy}
                        className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0A0A0A] px-4 text-[13px] font-semibold text-[#FAFAFA] disabled:opacity-60"
                      >
                        {revBusy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                        <span>Submit Verified Review</span>
                      </button>
                    </div>
                  </form>
                )}

                {school.reviews && school.reviews.length > 0 && (
                  <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                    {school.reviews.map((rev) => (
                      <div key={rev.id} className="rounded-lg border border-[#E4E6EB] bg-[#FAFAFA] p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 font-mono text-[12px] font-bold text-[#0A0A0A]">
                            <Star className="h-3.5 w-3.5 fill-[#0A0A0A] text-[#0A0A0A]" />
                            {Number(rev.rating).toFixed(1)}
                          </span>
                          <span className="font-mono text-[11px] text-[#6B7280]">
                            {rev.created_at.slice(0, 10)}
                          </span>
                        </div>
                        {rev.title && (
                          <p className="mt-2 text-[13.5px] font-semibold text-[#0A0A0A]">{rev.title}</p>
                        )}
                        {rev.comment && (
                          <p className="mt-1 text-[13px] leading-relaxed text-[#4B5563]">{rev.comment}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </PageContainer>
  );
}
