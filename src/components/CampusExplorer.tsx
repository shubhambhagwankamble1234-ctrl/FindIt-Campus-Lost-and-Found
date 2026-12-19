import { useMemo, useState, type KeyboardEvent } from 'react';
import { CheckCircle2, Clock3, MapPin } from 'lucide-react';
import {
  CAMPUS_ZONES,
  getItemsForZone,
  type CampusZoneId,
} from '../utils/campusLocations';
import { formatDateForLang, type Translations } from '../i18n/translations';
import type { FeatureCopy } from '../i18n/featuresCopy';
import type { FoundItem, Language } from '../types';
import { ExpressiveText } from './ExpressiveHeading';
import { Reveal } from './ScrollReveal';

interface CampusExplorerProps {
  items: FoundItem[];
  t: Translations;
  f: FeatureCopy['explorer'];
  language: Language;
  onViewDetails: (item: FoundItem) => void;
  onClaim: (item: FoundItem) => void;
}

export function CampusExplorer({
  items,
  t,
  f,
  language,
  onViewDetails,
  onClaim,
}: CampusExplorerProps) {
  const [selectedZone, setSelectedZone] = useState<CampusZoneId>('library');

  const zoneCounts = useMemo(() => {
    const map: Record<CampusZoneId, number> = {
      library: 0,
      canteen: 0,
      labs: 0,
      engineering: 0,
      parking: 0,
      auditorium: 0,
    };
    for (const zone of CAMPUS_ZONES) {
      map[zone.id] = getItemsForZone(items, zone.id).length;
    }
    return map;
  }, [items]);

  const selectedItems = useMemo(
    () => getItemsForZone(items, selectedZone),
    [items, selectedZone]
  );

  const handleZoneKeyDown = (e: KeyboardEvent<SVGGElement>, id: CampusZoneId) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedZone(id);
    }
  };

  return (
    <section
      id="campus-map"
      className="border-t border-[#E4E7EC] bg-white py-12 sm:py-16 dark:border-[#2B313B] dark:bg-[#1C2026]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="up">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <h2 className="type-section text-[#14181F] dark:text-[#F1F3F6]">
                <ExpressiveText
                  text={f.title}
                  accentWord={
                    f.title.includes('Campus')
                      ? 'Campus'
                      : f.title.includes('कैंपस')
                      ? 'कैंपस'
                      : f.title.includes('कॅम्पस')
                      ? 'कॅम्पस'
                      : undefined
                  }
                />
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5B6472] dark:text-[#9BA3B0]">
                {f.subtitle}
              </p>
            </div>
            <p className="text-xs text-[#6E7785] dark:text-[#8B95A5]">{f.hint}</p>
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Original 2D Illustrated Campus Map */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-[#E4E7EC] bg-[#EEF1EC] dark:border-[#2B313B] dark:bg-[#171B20]">
              <svg
                viewBox="0 0 760 370"
                className="block h-auto w-full select-none"
                role="img"
                aria-label={f.title}
              >
                {/* Soft lawn ground */}
                <rect x="0" y="0" width="760" height="370" className="fill-[#EEF1EC] dark:fill-[#1A1F24]" />

                {/* Subtle campus lawn patches */}
                <rect x="18" y="20" width="724" height="330" rx="14" className="fill-[#E7ECE4] dark:fill-[#1E2429]" />

                {/* Main walkways */}
                <path
                  d="M 0 184 H 760"
                  strokeWidth="28"
                  className="stroke-[#F8F9FA] dark:stroke-[#262C34]"
                />
                <path
                  d="M 244 0 V 370"
                  strokeWidth="24"
                  className="stroke-[#F8F9FA] dark:stroke-[#262C34]"
                />
                <path
                  d="M 504 0 V 370"
                  strokeWidth="24"
                  className="stroke-[#F8F9FA] dark:stroke-[#262C34]"
                />

                {/* Dashed walkway center lines */}
                <path
                  d="M 16 184 H 744"
                  strokeWidth="1.2"
                  strokeDasharray="6 8"
                  className="stroke-[#D5DAE2] dark:stroke-[#38404B]"
                />
                <path
                  d="M 244 16 V 354"
                  strokeWidth="1.2"
                  strokeDasharray="6 8"
                  className="stroke-[#D5DAE2] dark:stroke-[#38404B]"
                />
                <path
                  d="M 504 16 V 354"
                  strokeWidth="1.2"
                  strokeDasharray="6 8"
                  className="stroke-[#D5DAE2] dark:stroke-[#38404B]"
                />

                {/* Central courtyard circle */}
                <circle
                  cx="374"
                  cy="184"
                  r="19"
                  className="fill-[#DDE5D9] stroke-[#C7D3C2] dark:fill-[#222B29] dark:stroke-[#34423E]"
                  strokeWidth="1.5"
                />
                <circle cx="374" cy="184" r="7" className="fill-[#9BB094] dark:fill-[#3D524A]" />

                {/* Subtle illustrated campus trees */}
                {[
                  [218, 30],
                  [262, 160],
                  [482, 26],
                  [732, 158],
                  [220, 344],
                  [524, 340],
                  [26, 152],
                  [26, 336],
                ].map(([cx, cy], idx) => (
                  <g key={idx}>
                    <circle cx={cx + 2} cy={cy + 3} r="9" className="fill-black/5 dark:fill-black/25" />
                    <circle cx={cx} cy={cy} r="9" className="fill-[#B7C9AE] dark:fill-[#2F4138]" />
                    <circle cx={cx - 2} cy={cy - 2} r="3.5" className="fill-[#CAD9C2] dark:fill-[#3D5448]" />
                  </g>
                ))}

                {/* Clickable building footprints */}
                {CAMPUS_ZONES.map((zone) => {
                  const isSelected = selectedZone === zone.id;
                  const count = zoneCounts[zone.id];
                  const centerX = zone.x + zone.w / 2;

                  return (
                    <g
                      key={zone.id}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      aria-label={`${f.zoneNames[zone.id]} — ${f.itemCount(count)}`}
                      onClick={() => setSelectedZone(zone.id)}
                      onKeyDown={(e) => handleZoneKeyDown(e, zone.id)}
                      className="cursor-pointer focus:outline-none group"
                    >
                      {/* Keyboard focus-visible halo */}
                      <rect
                        x={zone.x - 4}
                        y={zone.y - 4}
                        width={zone.w + 8}
                        height={zone.h + 8}
                        rx="11"
                        fill="none"
                        strokeWidth="2.5"
                        strokeDasharray="5 3"
                        className="opacity-0 stroke-[#1D4ED8] transition-opacity group-focus-visible:opacity-100 dark:stroke-[#60A5FA]"
                      />

                      {/* Building shadow */}
                      <rect
                        x={zone.x + 4}
                        y={zone.y + 6}
                        width={zone.w}
                        height={zone.h}
                        rx="8"
                        className="fill-[#14181F]/10 dark:fill-black/35"
                      />

                      {/* Building roof surface */}
                      <rect
                        x={zone.x}
                        y={zone.y}
                        width={zone.w}
                        height={zone.h}
                        rx="8"
                        strokeWidth={isSelected ? 2.5 : 1.4}
                        className={
                          isSelected
                            ? 'fill-[#EFF4FF] stroke-[#1D4ED8] transition-colors dark:fill-[#1D2B45] dark:stroke-[#60A5FA]'
                            : 'fill-white stroke-[#CBD2DD] transition-colors group-hover:fill-[#F7F9FC] group-hover:stroke-[#1D4ED8]/60 dark:fill-[#222730] dark:stroke-[#38404B] dark:group-hover:stroke-[#60A5FA] dark:group-hover:fill-[#272E3A]'
                        }
                      />

                      {/* Subtle architectural inner roof detail */}
                      <rect
                        x={zone.x + 10}
                        y={zone.y + 10}
                        width={zone.w - 20}
                        height={zone.h - 20}
                        rx="5"
                        className={
                          isSelected
                            ? 'fill-[#E2ECFF]/70 dark:fill-[#253657]/60'
                            : 'fill-[#F5F7FA] dark:fill-[#1C2129]'
                        }
                      />

                      {/* Parking lane stripes */}
                      {zone.id === 'parking' && (
                        <g className="stroke-[#CBD2DD] dark:stroke-[#3E4654]" strokeWidth="1.2">
                          <line x1={zone.x + 30} y1={zone.y + 18} x2={zone.x + 30} y2={zone.y + 42} />
                          <line x1={zone.x + 56} y1={zone.y + 18} x2={zone.x + 56} y2={zone.y + 42} />
                          <line x1={zone.x + 82} y1={zone.y + 18} x2={zone.x + 82} y2={zone.y + 42} />
                          <line x1={zone.x + 108} y1={zone.y + 18} x2={zone.x + 108} y2={zone.y + 42} />
                          <line x1={zone.x + 134} y1={zone.y + 18} x2={zone.x + 134} y2={zone.y + 42} />
                        </g>
                      )}

                      {/* Building name */}
                      <text
                        x={centerX}
                        y={zone.labelY}
                        textAnchor="middle"
                        className={`font-display text-[13.5px] font-medium ${
                          isSelected
                            ? 'fill-[#1E3A8A] dark:fill-[#BFDBFE]'
                            : 'fill-[#14181F] dark:fill-[#E5E7EB]'
                        }`}
                      >
                        {f.zoneNames[zone.id]}
                      </text>

                      {/* Live item count label */}
                      <text
                        x={centerX}
                        y={zone.labelY + 20}
                        textAnchor="middle"
                        className={`text-[11px] font-medium ${
                          count > 0
                            ? isSelected
                              ? 'fill-[#1D4ED8] dark:fill-[#93C5FD]'
                              : 'fill-[#475569] dark:fill-[#9BA3B0]'
                            : 'fill-[#94A3B8] dark:fill-[#6E7785]'
                        }`}
                      >
                        {f.itemCount(count)}
                      </text>

                      {/* Corner count indicator dot */}
                      {count > 0 && (
                        <g transform={`translate(${zone.x + zone.w - 18}, ${zone.y + 18})`}>
                          <circle
                            r="10"
                            className={
                              isSelected
                                ? 'fill-[#1D4ED8] dark:fill-[#3B82F6]'
                                : 'fill-[#334155] dark:fill-[#475569]'
                            }
                          />
                          <text
                            textAnchor="middle"
                            dominantBaseline="central"
                            className="fill-white text-[10px] font-semibold"
                          >
                            {count}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Accessible quick-select pills row below map */}
            <div className="no-scrollbar mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
              {CAMPUS_ZONES.map((zone) => {
                const active = selectedZone === zone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedZone(zone.id)}
                    className={`inline-flex min-h-10 sm:min-h-8 shrink-0 items-center gap-1.5 rounded-md border px-3 sm:px-2.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'border-[#1D4ED8] bg-[#EFF4FF] text-[#1D4ED8] dark:border-[#60A5FA] dark:bg-[#1D2B45] dark:text-[#93C5FD]'
                        : 'border-[#E4E7EC] bg-white text-[#5B6472] hover:text-[#14181F] dark:border-[#2B313B] dark:bg-[#1C2026] dark:text-[#9BA3B0] dark:hover:text-[#F1F3F6]'
                    }`}
                  >
                    <span>{f.zoneNames[zone.id]}</span>
                    <span className="tabular-nums opacity-75">{zoneCounts[zone.id]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Selected Location Details & Matching Items */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-lg border border-[#E4E7EC] bg-[#F7F8FA] p-4 sm:p-5 dark:border-[#2B313B] dark:bg-[#14171C]">
              <div className="flex items-start justify-between gap-3 border-b border-[#E4E7EC] pb-3.5 dark:border-[#2B313B]">
                <div>
                  <h3 className="font-display text-base font-semibold text-[#14181F] dark:text-[#F1F3F6]">
                    {f.zoneNames[selectedZone]}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5B6472] dark:text-[#9BA3B0]">
                    {f.zoneHints[selectedZone]}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-medium text-[#1D4ED8] tabular-nums dark:text-[#60A5FA]">
                  {f.itemCount(selectedItems.length)}
                </span>
              </div>

              {selectedItems.length > 0 ? (
                <ul className="mt-3.5 space-y-2.5">
                  {selectedItems.map((item) => {
                    const isAvailable = item.status === 'Available';
                    return (
                      <li
                        key={item.id}
                        className="rounded-md border border-[#E4E7EC] bg-white p-3.5 transition-colors hover:border-[#CBD2DD] dark:border-[#2B313B] dark:bg-[#1C2026] dark:hover:border-[#3E4654]"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-sans text-sm font-medium text-[#14181F] dark:text-[#F1F3F6]">
                              {item.name}
                            </p>
                            <p className="mt-0.5 flex items-center gap-1 text-xs text-[#5B6472] dark:text-[#9BA3B0]">
                              <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                              <span className="truncate">{item.location}</span>
                            </p>
                          </div>
                          <span
                            className={`inline-flex shrink-0 items-center gap-1 text-[11px] font-medium ${
                              isAvailable
                                ? 'text-[#166534] dark:text-[#4ADE80]'
                                : item.status === 'Claim Requested'
                                ? 'text-[#B45309] dark:text-[#FBBF24]'
                                : 'text-[#5B6472] dark:text-[#9BA3B0]'
                            }`}
                          >
                            {item.status === 'Claim Requested' ? (
                              <Clock3 className="h-3 w-3" aria-hidden="true" />
                            ) : (
                              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            )}
                            <span>{t.board.statuses[item.status]}</span>
                          </span>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
                          <span className="text-[#6E7785] tabular-nums dark:text-[#8B95A5]">
                            {t.board.categories[item.category]} ·{' '}
                            {formatDateForLang(item.dateFound, language)}
                          </span>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => onViewDetails(item)}
                              className="font-medium text-[#1D4ED8] hover:underline dark:text-[#60A5FA] cursor-pointer"
                            >
                              {f.openDetails}
                            </button>
                            {isAvailable && (
                              <button
                                type="button"
                                onClick={() => onClaim(item)}
                                className="rounded-sm bg-[#1D4ED8] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-[#1E40AF] cursor-pointer"
                              >
                                {f.claim}
                              </button>
                            )}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
                  <MapPin className="h-6 w-6 text-[#87909E]" aria-hidden="true" />
                  <p className="mt-2 text-xs text-[#5B6472] dark:text-[#9BA3B0]">
                    {f.selectedEmpty}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
