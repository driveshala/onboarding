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

      <main className="min-h-[75vh] bg-[#FAFBFD] py-6 sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex items-center justify-between gap-3">
            <Link
              to="/schools"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#244DED] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All driving schools</span>
            </Link>

            {school?.isKycVerified && (
              <span className="inline-flex items-center gap-1 rounded-md border border-[#086745]/20 bg-[#ECFDF3] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#086745]">
                <BadgeCheck className="h-3.5 w-3.5 text-[#086745]" />
                RTO Verified School
              </span>
            )}
          </div>

          {loading ? (
            <div className="space-y-4">
              <div className="h-44 animate-pulse rounded-xl border border-[#DEE4EF] bg-white" />
              <div className="h-80 animate-pulse rounded-xl border border-[#DEE4EF] bg-white" />
            </div>
          ) : !school || !enriched ? (
            <div className="rounded-xl border border-[#DEE4EF] bg-white p-10 text-center">
              <h1 className="text-xl font-bold text-[#102044]">Driving school not found</h1>
              <p className="mt-2 text-[14px] text-[#64748B]">
                The requested school may have updated its listing or URL.
              </p>
              <Link
                to="/schools"
                className="mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-[#244DED] px-5 text-[13px] font-semibold text-white hover:bg-[#193AC4]"
              >
                Browse Active Schools
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Top School Overview + Gate Map Strip */}
              <section className="rounded-xl border border-[#DEE4EF] bg-white p-4 sm:p-6">
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
                  <div className="space-y-3 lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h1 className="text-[22px] font-extrabold tracking-tight text-[#102044] sm:text-[28px]">
                        {school.name}
                      </h1>

                      {enriched.hasDriveShalaRating && (
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#102044] bg-[#102044] px-2.5 py-1 font-mono text-[11.5px] font-bold text-white tabular-nums">
                          <span>DriveShala</span>
                          <Star className="h-3 w-3 fill-white text-white" />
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
                            className="inline-flex items-center gap-1.5 rounded-md border border-[#DEE4EF] bg-[#F6F8FC] px-2.5 py-1 font-mono text-[11.5px] font-bold text-[#102044] tabular-nums hover:border-[#244DED]"
                          >
                            <span>Google Maps</span>
                            <Star className="h-3 w-3 fill-[#244DED] text-[#244DED]" />
                            <span>
                              {Number(school.googleRating).toFixed(1)} ({school.googleReviewCount})
                            </span>
                            <ExternalLink className="h-3 w-3 text-[#64748B]" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#DEE4EF] bg-[#F6F8FC] px-2.5 py-1 font-mono text-[11.5px] font-bold text-[#102044] tabular-nums">
                            <span>Google Maps</span>
                            <Star className="h-3 w-3 fill-[#244DED] text-[#244DED]" />
                            <span>
                              {Number(school.googleRating).toFixed(1)} ({school.googleReviewCount})
                            </span>
                          </span>
                        ))}
                    </div>

                    {school.listingConfig?.description && (
                      <p className="text-[13.5px] leading-relaxed text-[#52617A]">
                        {school.listingConfig.description}
                      </p>
                    )}

                    <p className="flex items-start gap-2 text-[14px] text-[#52617A]">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#244DED]" />
                      <span>
                        {[school.address, school.city, school.state, school.pincode]
                          .filter(Boolean)
                          .join(', ')}
                      </span>
                    </p>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      {mapsUrl && (
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#DEE4EF] bg-white px-3.5 text-[12.5px] font-semibold text-[#102044] hover:border-[#244DED] hover:text-[#244DED]"
                        >
                          <span>Directions to School Gate</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {school.phone && (
                        <a
                          href={`tel:${school.phone}`}
                          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#DEE4EF] bg-[#F6F8FC] px-3.5 font-mono text-[12.5px] font-medium text-[#102044] hover:border-[#244DED]"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#244DED]" />
                          <span>{school.phone}</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {hasPin && (
                    <div className="lg:col-span-5">
                      <div className="overflow-hidden rounded-xl border border-[#DEE4EF]">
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
                  <div className="mt-5 border-t border-[#DEE4EF] pt-5">
                    <div className="overflow-hidden rounded-xl border border-[#DEE4EF] bg-[#F6F8FC]">
                      <div className="aspect-[16/9] max-h-[360px] w-full overflow-hidden">
                        <img
                          src={schoolPhotos[activePhotoIdx] ?? schoolPhotos[0]}
                          alt={`${school.name} photo ${activePhotoIdx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                    {schoolPhotos.length > 1 && (
                      <div className="no-scrollbar mt-2.5 flex items-center gap-2 overflow-x-auto pb-1">
                        {schoolPhotos.map((url, idx) => (
                          <button
                            key={url}
                            type="button"
                            onClick={() => setActivePhotoIdx(idx)}
                            className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                              idx === activePhotoIdx
                                ? 'border-[#244DED]'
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
              <section className="rounded-xl border border-[#DEE4EF] bg-white p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-[13px] font-bold uppercase tracking-wider text-[#102044]">
                      DriveShala Learner Reviews
                    </h2>
                    <p className="mt-0.5 text-[12.5px] text-[#64748B]">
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
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#DEE4EF] bg-white px-3 text-[12.5px] font-semibold text-[#102044] hover:border-[#244DED] hover:text-[#244DED]"
                  >
                    <MessageSquarePlus className="h-3.5 w-3.5" />
                    <span>{reviewFormOpen ? 'Close form' : 'Rate this school'}</span>
                  </button>
                </div>

                {revSuccess && (
                  <p className="mt-3 rounded-lg border border-[#086745]/25 bg-[#ECFDF3] px-3 py-2 text-[12.5px] font-medium text-[#086745]">
                    {revSuccess}
                  </p>
                )}

                {reviewFormOpen && (
                  <form
                    onSubmit={(e) => void handleSubmitReview(e)}
                    className="mt-4 space-y-3 rounded-xl border border-[#DEE4EF] bg-[#F6F8FC] p-4"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="review-phone"
                          className="mb-1 block text-[12px] font-semibold text-[#102044]"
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
                          className="h-10 w-full rounded-lg border border-[#DEE4EF] bg-white px-3 font-mono text-base text-[#102044] focus:border-[#244DED] focus:outline-none sm:text-[13px]"
                        />
                      </div>

                      <div>
                        <span className="mb-1 block text-[12px] font-semibold text-[#102044]">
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
                                  ? 'border-[#244DED] bg-[#244DED] text-white'
                                  : 'border-[#DEE4EF] bg-white text-[#64748B]'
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
                        className="mb-1 block text-[12px] font-semibold text-[#102044]"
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
                        className="h-10 w-full rounded-lg border border-[#DEE4EF] bg-white px-3 text-base text-[#102044] focus:border-[#244DED] focus:outline-none sm:text-[13px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="review-comment"
                        className="mb-1 block text-[12px] font-semibold text-[#102044]"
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
                        className="w-full rounded-lg border border-[#DEE4EF] bg-white p-3 text-base text-[#102044] focus:border-[#244DED] focus:outline-none sm:text-[13px]"
                      />
                    </div>

                    {revError && (
                      <p className="rounded-lg border border-[#B42318]/25 bg-[#FEF3F2] px-3 py-2 text-[12.5px] font-medium text-[#B42318]">
                        {revError}
                      </p>
                    )}

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={revBusy}
                        className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#244DED] px-4 text-[13px] font-semibold text-white hover:bg-[#193AC4] disabled:bg-[#C7D5FF]"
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
                      <div key={rev.id} className="rounded-lg border border-[#DEE4EF] bg-[#F6F8FC] p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 font-mono text-[12px] font-bold text-[#102044]">
                            <Star className="h-3.5 w-3.5 fill-[#244DED] text-[#244DED]" />
                            {Number(rev.rating).toFixed(1)}
                          </span>
                          <span className="font-mono text-[11px] text-[#64748B]">
                            {rev.created_at.slice(0, 10)}
                          </span>
                        </div>
                        {rev.title && (
                          <p className="mt-2 text-[13.5px] font-semibold text-[#102044]">{rev.title}</p>
                        )}
                        {rev.comment && (
                          <p className="mt-1 text-[13px] leading-relaxed text-[#52617A]">{rev.comment}</p>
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
