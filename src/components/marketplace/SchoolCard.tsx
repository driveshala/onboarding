import { Link } from 'react-router-dom';
import { BadgeCheck, MapPin, Navigation, Star } from 'lucide-react';
import { formatDistanceKm, buildGoogleMapsDirectionsUrl } from '../../lib/geo.ts';
import { formatInr, type EnrichedMarketplaceSchool } from '../../lib/catalog.ts';

export function SchoolCard({
  school,
  variant = 'grid',
  active = false,
  onSelect,
  detailQuery = '',
}: {
  school: EnrichedMarketplaceSchool;
  variant?: 'grid' | 'list';
  active?: boolean;
  onSelect?: () => void;
  detailQuery?: string;
}) {
  const distanceLabel = formatDistanceKm(school.distanceKm);
  const targetUrl = `/schools/${school.slug}${detailQuery ? `?${detailQuery}` : ''}`;
  const coverUrl = school.photos?.[0] ?? school.cover_image_url ?? null;
  const photoCount = school.photos?.length ?? (coverUrl ? 1 : 0);

  const capabilityTags: string[] = [];
  if (school.supportsManualCar) capabilityTags.push('Car Manual');
  if (school.supportsAutomaticCar) capabilityTags.push('Car Automatic');
  if (school.supportsBike) capabilityTags.push('Two-Wheeler');
  if (school.supportsPickup) capabilityTags.push('Doorstep Pickup');
  if (school.supportsTestPrep) capabilityTags.push('RTO Test Prep');
  if (school.supportsFemaleTrainer) capabilityTags.push('Female Instructor');

  const addressLine = [school.address, school.city, school.pincode]
    .filter((x) => Boolean(x && x.trim()))
    .join(', ');

  if (variant === 'list') {
    return (
      <article
        onClick={onSelect}
        className={`rounded-xl bg-white p-4 sm:p-5 transition-all cursor-pointer ${
          active
            ? 'border-2 border-[#0A0A0A] shadow-sm'
            : 'border border-[#E4E6EB] hover:border-[#0A0A0A]'
        }`}
      >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div className="flex min-w-0 items-start gap-3.5">
            {coverUrl && (
              <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border border-[#0A0A0A]/12 bg-[#FAFAFA] sm:h-20 sm:w-28">
                <img
                  src={coverUrl}
                  alt={school.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                {photoCount > 1 && (
                  <span className="absolute bottom-1 right-1 rounded bg-[#0A0A0A]/85 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#FAFAFA]">
                    +{photoCount - 1}
                  </span>
                )}
              </div>
            )}
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-[15.5px] font-bold tracking-tight text-[#0A0A0A]">
                  {school.name}
                </h2>
                {school.isKycVerified && (
                  <span className="inline-flex items-center gap-1 rounded border border-[#0A0A0A]/15 bg-[#FAFAFA] px-2 py-0.5 text-[11px] font-medium text-[#0A0A0A]">
                    <BadgeCheck className="h-3 w-3 text-[#0A0A0A]" />
                    Verified
                  </span>
                )}
                {distanceLabel && (
                  <span className="inline-flex items-center gap-1 rounded bg-[#0A0A0A] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#FAFAFA] tabular-nums">
                    {distanceLabel} away
                  </span>
                )}
                {school.hasDriveShalaRating && (
                  <span className="inline-flex items-center gap-1 rounded border border-[#0A0A0A] bg-[#0A0A0A] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#FAFAFA] tabular-nums">
                    <span>DriveShala</span>
                    <Star className="h-2.5 w-2.5 fill-[#FAFAFA] text-[#FAFAFA]" />
                    <span>
                      {Number(school.driveshalaRating).toFixed(1)} ({school.driveshalaReviewCount})
                    </span>
                  </span>
                )}
                {school.hasGoogleRating && (
                  <span className="inline-flex items-center gap-1 rounded border border-[#0A0A0A]/20 bg-[#FAFAFA] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0A0A0A] tabular-nums">
                    <span>Google</span>
                    <Star className="h-2.5 w-2.5 fill-[#0A0A0A] text-[#0A0A0A]" />
                    <span>
                      {Number(school.googleRating).toFixed(1)} ({school.googleReviewCount})
                    </span>
                  </span>
                )}
              </div>

              <p className="flex items-start gap-1.5 text-[12.5px] text-[#6B7280]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B7280]" />
                <span className="line-clamp-2">{addressLine || 'Address verified on map'}</span>
              </p>
            </div>
          </div>

          <div className="shrink-0 sm:text-right">
            {school.startingPriceInr != null ? (
              <>
                {school.startingMrpInr != null && (
                  <div className="font-mono text-[11.5px] text-[#6B7280] line-through tabular-nums">
                    {formatInr(school.startingMrpInr)}
                  </div>
                )}
                <div className="font-mono text-[16px] font-bold text-[#0A0A0A] tabular-nums">
                  From {formatInr(school.startingPriceInr)}
                </div>
              </>
            ) : (
              <div className="font-mono text-[13px] font-semibold text-[#0A0A0A]">
                Quote on request
              </div>
            )}
          </div>
        </div>

        <div className="mt-3.5 flex flex-col justify-between gap-3 border-t border-[#E4E6EB] pt-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-1.5">
            {capabilityTags.length > 0 ? (
              capabilityTags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-[#E4E6EB] bg-[#FAFAFA] px-2.5 py-1 text-[11px] font-medium text-[#374151]"
                >
                  {tag}
                </span>
              ))
            ) : (
              <span className="text-[11.5px] text-[#6B7280]">Custom batch timings on request</span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {school.latitude != null && school.longitude != null && (
              <a
                href={buildGoogleMapsDirectionsUrl(school.latitude, school.longitude)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#E4E6EB] bg-white px-2.5 text-[12px] font-medium text-[#374151] transition hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
              >
                <Navigation className="h-3 w-3" />
                Map
              </a>
            )}
            <Link
              to={targetUrl}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex h-9 items-center justify-center rounded-lg bg-[#0A0A0A] px-4 text-[12.5px] font-semibold text-white transition hover:bg-[#1F242D]"
            >
              {school.startingPriceInr != null ? 'Select Package & Book' : 'Check Slots & Fee'}
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#E4E6EB] bg-white transition-colors hover:border-[#0A0A0A]">
      <div>
        {coverUrl && (
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E4E6EB] bg-[#F3F4F6]">
            <img
              src={coverUrl}
              alt={`${school.name} driving school`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            {school.isKycVerified && (
              <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md border border-[#0A0A0A]/15 bg-[#FAFAFA]/95 px-2.5 py-1 text-[11px] font-semibold text-[#0A0A0A] backdrop-blur-xs">
                <BadgeCheck className="h-3.5 w-3.5 text-[#0A0A0A]" />
                <span>RTO Verified</span>
              </div>
            )}
            {distanceLabel && (
              <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-[#0A0A0A] px-2.5 py-1 font-mono text-[11.5px] font-semibold text-[#FAFAFA] tabular-nums">
                <Navigation className="h-3 w-3" />
                <span>{distanceLabel}</span>
              </div>
            )}
            {photoCount > 1 && (
              <div className="absolute bottom-2.5 right-3 rounded bg-[#0A0A0A]/80 px-2 py-0.5 font-mono text-[10.5px] font-medium text-[#FAFAFA]">
                {photoCount} photos
              </div>
            )}
          </div>
        )}

        <div className="p-5">
          {!coverUrl && (school.isKycVerified || distanceLabel) && (
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              {school.isKycVerified ? (
                <span className="inline-flex items-center gap-1 rounded-md border border-[#0A0A0A]/15 bg-[#FAFAFA] px-2 py-0.5 text-[11px] font-semibold text-[#0A0A0A]">
                  <BadgeCheck className="h-3 w-3 text-[#0A0A0A]" />
                  <span>RTO Verified</span>
                </span>
              ) : (
                <span />
              )}
              {distanceLabel && (
                <span className="inline-flex items-center gap-1 rounded-md bg-[#0A0A0A] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#FAFAFA] tabular-nums">
                  <Navigation className="h-3 w-3" />
                  <span>{distanceLabel}</span>
                </span>
              )}
            </div>
          )}
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-[16.5px] font-bold tracking-tight text-[#0A0A0A]">
                {school.name}
              </h3>
              <p className="mt-1 flex items-start gap-1.5 text-[12.5px] text-[#6B7280]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B7280]" />
                <span className="line-clamp-2">{addressLine || 'Exact pin verified'}</span>
              </p>
            </div>
            {(school.hasDriveShalaRating || school.hasGoogleRating) && (
              <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
                {school.hasDriveShalaRating && (
                  <div className="inline-flex items-center gap-1 rounded border border-[#0A0A0A] bg-[#0A0A0A] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#FAFAFA] tabular-nums">
                    <span>DriveShala</span>
                    <Star className="h-3 w-3 fill-[#FAFAFA] text-[#FAFAFA]" />
                    <span>{Number(school.driveshalaRating).toFixed(1)}</span>
                    <span className="text-[#FAFAFA]/75">({school.driveshalaReviewCount})</span>
                  </div>
                )}
                {school.hasGoogleRating && (
                  <div className="inline-flex items-center gap-1 rounded border border-[#0A0A0A]/20 bg-[#FAFAFA] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0A0A0A] tabular-nums">
                    <span>Google</span>
                    <Star className="h-3 w-3 fill-[#0A0A0A] text-[#0A0A0A]" />
                    <span>{Number(school.googleRating).toFixed(1)}</span>
                    <span className="text-[#6B7280]">({school.googleReviewCount})</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {capabilityTags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {capabilityTags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[#E4E6EB] bg-[#FAFAFA] px-2.5 py-1 text-[11px] font-medium text-[#374151]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[#E4E6EB] bg-[#FAFAFA] px-5 py-3.5">
        <div>
          <span className="block font-mono text-[10px] font-medium uppercase tracking-wider text-[#6B7280]">
            {school.startingPriceInr != null ? 'Packages from' : 'Pricing'}
          </span>
          <span className="font-mono text-[17px] font-bold text-[#0A0A0A] tabular-nums">
            {school.startingPriceInr != null ? formatInr(school.startingPriceInr) : 'On request'}
          </span>
        </div>

        <Link
          to={targetUrl}
          className="inline-flex h-10 items-center justify-center rounded-lg bg-[#0A0A0A] px-4 text-[12.5px] font-semibold text-white transition hover:bg-[#1F242D]"
        >
          {school.startingPriceInr != null ? 'View Packages & Book' : 'View School & Reserve'}
        </Link>
      </div>
    </article>
  );
}
