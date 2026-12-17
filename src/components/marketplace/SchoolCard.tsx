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
            ? 'border-2 border-[#244DED] shadow-sm'
            : 'border border-[#DEE4EF] hover:border-[#C2CCDD]'
        }`}
      >
        <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-start sm:gap-3">
          <div className="flex min-w-0 items-start gap-3">
            {coverUrl && (
              <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border border-[#DEE4EF] bg-[#F6F8FC] sm:h-20 sm:w-28">
                <img
                  src={coverUrl}
                  alt={school.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                {photoCount > 1 && (
                  <span className="absolute bottom-1 right-1 rounded bg-[#102044]/85 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-white">
                    +{photoCount - 1}
                  </span>
                )}
              </div>
            )}
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <h2 className="text-[15.5px] font-bold leading-snug tracking-tight text-[#102044] sm:text-[16px]">
                  {school.name}
                </h2>
                {school.isKycVerified && (
                  <span className="inline-flex items-center gap-1 rounded border border-[#086745]/20 bg-[#ECFDF3] px-2 py-0.5 text-[11px] font-semibold text-[#086745]">
                    <BadgeCheck className="h-3 w-3 text-[#086745]" />
                    Verified
                  </span>
                )}
                {distanceLabel && (
                  <span className="inline-flex items-center gap-1 rounded bg-[#EAF0FF] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#244DED] tabular-nums">
                    {distanceLabel} away
                  </span>
                )}
                {school.hasDriveShalaRating && (
                  <span className="inline-flex items-center gap-1 rounded border border-[#102044] bg-[#102044] px-2 py-0.5 font-mono text-[11px] font-semibold text-white tabular-nums">
                    <span>DriveShala</span>
                    <Star className="h-2.5 w-2.5 fill-white text-white" />
                    <span>
                      {Number(school.driveshalaRating).toFixed(1)} ({school.driveshalaReviewCount})
                    </span>
                  </span>
                )}
                {school.hasGoogleRating && (
                  <span className="inline-flex items-center gap-1 rounded border border-[#DEE4EF] bg-[#F6F8FC] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#102044] tabular-nums">
                    <span>Google</span>
                    <Star className="h-2.5 w-2.5 fill-[#244DED] text-[#244DED]" />
                    <span>
                      {Number(school.googleRating).toFixed(1)} ({school.googleReviewCount})
                    </span>
                  </span>
                )}
              </div>

              <p className="flex items-start gap-1.5 text-[12.5px] leading-snug text-[#64748B]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#64748B]" />
                <span className="line-clamp-2">{addressLine || 'Address verified on map'}</span>
              </p>
            </div>
          </div>

          <div className="hidden shrink-0 sm:block sm:text-right">
            {school.startingPriceInr != null ? (
              <>
                {school.startingMrpInr != null && (
                  <div className="font-mono text-[11.5px] text-[#64748B] line-through tabular-nums">
                    {formatInr(school.startingMrpInr)}
                  </div>
                )}
                <div className="font-mono text-[16px] font-bold text-[#102044] tabular-nums">
                  From {formatInr(school.startingPriceInr)}
                </div>
              </>
            ) : (
              <div className="font-mono text-[13px] font-semibold text-[#102044]">
                Quote on request
              </div>
            )}
          </div>
        </div>

        <div className="mt-3 flex flex-col justify-between gap-3 border-t border-[#DEE4EF] pt-3 sm:mt-3.5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-1.5">
            {capabilityTags.length > 0 ? (
              capabilityTags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[#DEE4EF] bg-[#F6F8FC] px-2.5 py-1 text-[11px] font-medium text-[#52617A]"
                >
                  {tag}
                </span>
              ))
            ) : (
              <span className="text-[11.5px] text-[#64748B]">Custom batch timings on request</span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2.5 border-t border-[#EEF2F8] pt-2.5 sm:shrink-0 sm:border-t-0 sm:pt-0">
            {/* Mobile compact price beside thumb CTA */}
            <div className="shrink-0 sm:hidden">
              {school.startingPriceInr != null ? (
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-[16px] font-bold text-[#102044] tabular-nums">
                    {formatInr(school.startingPriceInr)}
                  </span>
                  {school.startingMrpInr != null && (
                    <span className="font-mono text-[11px] text-[#64748B] line-through tabular-nums">
                      {formatInr(school.startingMrpInr)}
                    </span>
                  )}
                </div>
              ) : (
                <span className="font-mono text-[12px] font-semibold text-[#102044]">
                  Quote on request
                </span>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {school.latitude != null && school.longitude != null && (
                <a
                  href={buildGoogleMapsDirectionsUrl(school.latitude, school.longitude)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex h-10 items-center gap-1 rounded-lg border border-[#DEE4EF] bg-white px-3 text-[12px] font-medium text-[#102044] transition hover:border-[#244DED] hover:text-[#244DED] sm:h-9 sm:px-2.5"
                >
                  <Navigation className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
                  <span>Map</span>
                </a>
              )}
              <Link
                to={targetUrl}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-lg bg-[#244DED] px-3.5 text-[12.5px] font-semibold text-white transition hover:bg-[#193AC4] active:bg-[#19329E] sm:h-9 sm:px-4"
              >
                {school.startingPriceInr != null ? 'Book Now' : 'Check Slots'}
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#DEE4EF] bg-white transition-colors hover:border-[#244DED]/50">
      <div>
        {coverUrl && (
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#DEE4EF] bg-[#EEF2F8]">
            <img
              src={coverUrl}
              alt={`${school.name} driving school`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            {school.isKycVerified && (
              <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md border border-[#086745]/25 bg-[#ECFDF3]/95 px-2.5 py-1 text-[11px] font-semibold text-[#086745] backdrop-blur-xs">
                <BadgeCheck className="h-3.5 w-3.5 text-[#086745]" />
                <span>RTO Verified</span>
              </div>
            )}
            {distanceLabel && (
              <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-[#244DED] px-2.5 py-1 font-mono text-[11.5px] font-semibold text-white tabular-nums">
                <Navigation className="h-3 w-3" />
                <span>{distanceLabel}</span>
              </div>
            )}
            {photoCount > 1 && (
              <div className="absolute bottom-2.5 right-3 rounded bg-[#102044]/85 px-2 py-0.5 font-mono text-[10.5px] font-medium text-white">
                {photoCount} photos
              </div>
            )}
          </div>
        )}

        <div className="p-5">
          {!coverUrl && (school.isKycVerified || distanceLabel) && (
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              {school.isKycVerified ? (
                <span className="inline-flex items-center gap-1 rounded-md border border-[#086745]/20 bg-[#ECFDF3] px-2 py-0.5 text-[11px] font-semibold text-[#086745]">
                  <BadgeCheck className="h-3 w-3 text-[#086745]" />
                  <span>RTO Verified</span>
                </span>
              ) : (
                <span />
              )}
              {distanceLabel && (
                <span className="inline-flex items-center gap-1 rounded-md bg-[#EAF0FF] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#244DED] tabular-nums">
                  <Navigation className="h-3 w-3" />
                  <span>{distanceLabel}</span>
                </span>
              )}
            </div>
          )}
          <div className="space-y-2">
            <h3 className="line-clamp-1 text-[16.5px] font-bold tracking-tight text-[#102044]">
              {school.name}
            </h3>
            <p className="flex items-start gap-1.5 text-[12.5px] text-[#64748B]">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#64748B]" />
              <span className="line-clamp-2">{addressLine || 'Exact pin verified'}</span>
            </p>
            {(school.hasDriveShalaRating || school.hasGoogleRating) && (
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                {school.hasDriveShalaRating && (
                  <div className="inline-flex items-center gap-1 rounded border border-[#102044] bg-[#102044] px-2 py-0.5 font-mono text-[11px] font-semibold text-white tabular-nums">
                    <span>DriveShala</span>
                    <Star className="h-3 w-3 fill-white text-white" />
                    <span>{Number(school.driveshalaRating).toFixed(1)}</span>
                    <span className="text-white/75">({school.driveshalaReviewCount})</span>
                  </div>
                )}
                {school.hasGoogleRating && (
                  <div className="inline-flex items-center gap-1 rounded border border-[#DEE4EF] bg-[#F6F8FC] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#102044] tabular-nums">
                    <span>Google</span>
                    <Star className="h-3 w-3 fill-[#244DED] text-[#244DED]" />
                    <span>{Number(school.googleRating).toFixed(1)}</span>
                    <span className="text-[#64748B]">({school.googleReviewCount})</span>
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
                  className="rounded-md border border-[#DEE4EF] bg-[#F6F8FC] px-2.5 py-1 text-[11px] font-medium text-[#52617A]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2.5 border-t border-[#DEE4EF] bg-[#F6F8FC] px-4 py-3 sm:px-5 sm:py-3.5">
        <div className="min-w-0">
          <span className="block font-mono text-[10px] font-medium uppercase tracking-wider text-[#64748B]">
            {school.startingPriceInr != null ? 'Packages from' : 'Pricing'}
          </span>
          <span className="font-mono text-[16.5px] font-bold text-[#102044] tabular-nums sm:text-[17px]">
            {school.startingPriceInr != null ? formatInr(school.startingPriceInr) : 'On request'}
          </span>
        </div>

        <Link
          to={targetUrl}
          className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#244DED] px-3.5 text-[12px] font-semibold text-white transition hover:bg-[#193AC4] active:bg-[#19329E] sm:px-4 sm:text-[12.5px]"
        >
          <span className="sm:hidden">{school.startingPriceInr != null ? 'Book & View' : 'View School'}</span>
          <span className="hidden sm:inline">{school.startingPriceInr != null ? 'View Packages & Book' : 'View School & Reserve'}</span>
        </Link>
      </div>
    </article>
  );
}
