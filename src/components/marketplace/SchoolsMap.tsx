import { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Crosshair, ExternalLink, Minus, Plus } from 'lucide-react';
import {
  buildGoogleMapsDirectionsUrl,
  formatDistanceKm,
  INDIA_DEFAULT_VIEW,
  isValidIndiaCoord,
} from '../../lib/geo.ts';
import { formatInr, type EnrichedMarketplaceSchool } from '../../lib/catalog.ts';

function buildPriceMarkerHtml(label: string, isActive: boolean): string {
  if (isActive) {
    return `<div style="transform:translate(-50%,-100%);display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:8px;background:#244DED;color:#FFFFFF;border:2px solid #FFFFFF;font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:700;white-space:nowrap;box-shadow:0 8px 20px rgba(36,77,237,0.38);cursor:pointer;">
      <span style="width:6px;height:6px;border-radius:9999px;background:#FFFFFF;display:inline-block;"></span>
      <span>${label}</span>
    </div>`;
  }
  return `<div style="transform:translate(-50%,-100%);display:inline-flex;align-items:center;gap:5px;padding:4px 9px;border-radius:7px;background:#FFFFFF;color:#102044;border:1.5px solid #102044;font-family:'JetBrains Mono',monospace;font-size:11.5px;font-weight:700;white-space:nowrap;box-shadow:0 4px 10px rgba(16,32,68,0.16);cursor:pointer;">
    <span style="width:5px;height:5px;border-radius:9999px;background:#244DED;display:inline-block;"></span>
    <span>${label}</span>
  </div>`;
}

export function SchoolsMap({
  schools,
  selectedSchoolId,
  onSelectSchool,
  originCoords = null,
  heightClassName = 'h-[420px] lg:h-full',
  singleSchoolMode = false,
  detailQuery = '',
}: {
  schools: EnrichedMarketplaceSchool[];
  selectedSchoolId: string | null;
  onSelectSchool?: (id: string) => void;
  originCoords?: { lat: number; lng: number } | null;
  heightClassName?: string;
  singleSchoolMode?: boolean;
  detailQuery?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const onSelectRef = useRef(onSelectSchool);

  useEffect(() => {
    onSelectRef.current = onSelectSchool;
  }, [onSelectSchool]);

  const mappedSchools = useMemo(
    () => schools.filter((s) => isValidIndiaCoord(s.latitude, s.longitude)),
    [schools],
  );

  const activeSchool = useMemo(
    () => mappedSchools.find((s) => s.id === selectedSchoolId) ?? mappedSchools[0] ?? null,
    [mappedSchools, selectedSchoolId],
  );

  // Initialize Leaflet instance once
  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const first = mappedSchools[0];
    const centerLat = originCoords?.lat ?? first?.latitude ?? INDIA_DEFAULT_VIEW.lat;
    const centerLng = originCoords?.lng ?? first?.longitude ?? INDIA_DEFAULT_VIEW.lng;

    const map = L.map(el, {
      center: [centerLat, centerLng],
      zoom: singleSchoolMode ? 16 : 11,
      minZoom: 5,
      maxZoom: 19,
      zoomControl: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    markersLayerRef.current = group;

    const ro = new ResizeObserver(() => {
      map.invalidateSize({ pan: false });
    });
    ro.observe(el);

    return () => {
      ro.disconnect();
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
    };
    // Initial creation only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync markers whenever school list, active pin, or search origin changes
  useEffect(() => {
    const map = mapRef.current;
    const group = markersLayerRef.current;
    if (!map || !group) return;

    group.clearLayers();

    if (originCoords && isValidIndiaCoord(originCoords.lat, originCoords.lng)) {
      L.circleMarker([originCoords.lat, originCoords.lng], {
        radius: 7,
        color: '#FFFFFF',
        fillColor: '#244DED',
        fillOpacity: 0.95,
        weight: 2,
      }).addTo(group);
    }

    for (const school of mappedSchools) {
      const isActive = activeSchool?.id === school.id;
      const pinText = singleSchoolMode
        ? school.name.split(' ').slice(0, 2).join(' ')
        : school.startingPriceInr != null
          ? formatInr(school.startingPriceInr)
          : 'Quote';

      const icon = L.divIcon({
        className: 'ds-price-pin',
        html: buildPriceMarkerHtml(pinText, isActive),
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });

      const marker = L.marker([Number(school.latitude), Number(school.longitude)], {
        icon,
        zIndexOffset: isActive ? 900 : 100,
      }).addTo(group);

      marker.on('click', () => {
        onSelectRef.current?.(school.id);
      });
    }
  }, [mappedSchools, activeSchool?.id, originCoords, singleSchoolMode]);

  // Fit bounds on filter list changes
  const boundsSignature = mappedSchools.map((s) => s.id).join(',');
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (singleSchoolMode && mappedSchools[0]) {
      map.setView([Number(mappedSchools[0].latitude), Number(mappedSchools[0].longitude)], 16);
      return;
    }

    if (mappedSchools.length === 1) {
      map.flyTo([Number(mappedSchools[0].latitude), Number(mappedSchools[0].longitude)], 14, {
        duration: 0.45,
      });
      return;
    }

    if (mappedSchools.length > 1) {
      const pts: L.LatLngTuple[] = mappedSchools.map((s) => [
        Number(s.latitude),
        Number(s.longitude),
      ]);
      if (originCoords && isValidIndiaCoord(originCoords.lat, originCoords.lng)) {
        pts.push([originCoords.lat, originCoords.lng]);
      }
      map.fitBounds(L.latLngBounds(pts), { padding: [44, 44], maxZoom: 14 });
    }
    // Intentionally re-fit when school set or origin coords change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [boundsSignature, originCoords?.lat, originCoords?.lng, singleSchoolMode]);

  const handleRecenter = () => {
    const map = mapRef.current;
    if (!map) return;
    if (activeSchool?.latitude != null && activeSchool?.longitude != null) {
      map.flyTo([activeSchool.latitude, activeSchool.longitude], 15, { duration: 0.45 });
    }
  };

  return (
    <div className={`relative isolate z-0 w-full overflow-hidden bg-[#EEF2F8] ${heightClassName}`}>
      <div ref={containerRef} className="h-full w-full" aria-label="Interactive verified schools map" />

      {activeSchool && (
        <div className="pointer-events-none absolute left-3 top-3 z-[450]">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#DEE4EF] bg-white/95 px-2.5 py-1 font-mono text-[11px] font-medium text-[#102044] shadow-xs">
            {activeSchool.latitude?.toFixed(4)}° N, {activeSchool.longitude?.toFixed(4)}° E
          </span>
        </div>
      )}

      {/* Map zoom + recenter controls */}
      <div className="absolute right-3 top-3 z-[450] flex flex-col overflow-hidden rounded-lg border border-[#DEE4EF] bg-white shadow-xs">
        <button
          type="button"
          onClick={() => mapRef.current?.zoomIn()}
          aria-label="Zoom in map"
          className="flex h-9 w-9 items-center justify-center border-b border-[#DEE4EF] text-[#102044] transition hover:bg-[#F6F8FC] sm:h-8 sm:w-8"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => mapRef.current?.zoomOut()}
          aria-label="Zoom out map"
          className="flex h-9 w-9 items-center justify-center border-b border-[#DEE4EF] text-[#102044] transition hover:bg-[#F6F8FC] sm:h-8 sm:w-8"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={handleRecenter}
          aria-label="Center on selected school"
          className="flex h-9 w-9 items-center justify-center text-[#102044] transition hover:bg-[#F6F8FC] sm:h-8 sm:w-8"
        >
          <Crosshair className="h-4 w-4" />
        </button>
      </div>

      {/* Selected school floating popup (multi-school explorer mode) */}
      {!singleSchoolMode && activeSchool && (
        <div className="absolute bottom-3 left-3 right-3 z-[450] rounded-xl border border-[#244DED] bg-white p-3 shadow-lg sm:right-auto sm:max-w-sm sm:p-3.5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-[13px] font-bold text-[#102044]">
                {activeSchool.name}
              </p>
              <p className="mt-0.5 truncate text-[11.5px] text-[#64748B]">
                {[activeSchool.city, activeSchool.pincode].filter(Boolean).join(' · ')} — Gate PIN Verified
              </p>
              <p className="mt-1 font-mono text-[11.5px] font-semibold text-[#102044] tabular-nums">
                {formatDistanceKm(activeSchool.distanceKm)
                  ? `${formatDistanceKm(activeSchool.distanceKm)} away · `
                  : ''}
                {activeSchool.startingPriceInr != null
                  ? `From ${formatInr(activeSchool.startingPriceInr)}`
                  : 'Quote on request'}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <Link
                to={`/schools/${activeSchool.slug}${detailQuery ? `?${detailQuery}` : ''}`}
                className="inline-flex h-8 items-center justify-center rounded-lg bg-[#244DED] px-3 text-[11.5px] font-semibold text-white hover:bg-[#193AC4]"
              >
                Book
              </Link>
              {activeSchool.latitude != null && activeSchool.longitude != null && (
                <a
                  href={buildGoogleMapsDirectionsUrl(activeSchool.latitude, activeSchool.longitude)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#244DED] underline underline-offset-2"
                >
                  Directions
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
