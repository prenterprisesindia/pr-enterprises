import React, { useMemo, useState } from 'react';
import { geoNaturalEarth1, geoPath, geoGraticule10 } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldData from 'world-atlas/countries-110m.json';

const WIDTH = 820;
const HEIGHT = 420;

interface HubPin {
  id: string;
  city: string;
  lonlat: [number, number];
  focus: string;
}

const MAHARASHTRA_HUBS: HubPin[] = [
  {
    id: 'nashik',
    city: 'Nashik',
    lonlat: [73.79, 19.99],
    focus: 'Grapes · Pomegranates · Onions',
  },
  {
    id: 'manmad',
    city: 'Manmad',
    lonlat: [74.44, 20.25],
    focus: 'Red Onions · Rail & Road Hub',
  },
  {
    id: 'sangli',
    city: 'Sangli',
    lonlat: [74.58, 16.85],
    focus: 'Turmeric · Chillies · Grapes',
  },
];

interface WorldExportMapProps {
  activeHubId?: string;
  onSelectHub?: (id: string) => void;
}

export const WorldExportMap: React.FC<WorldExportMapProps> = ({
  activeHubId = 'nashik',
}) => {
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  const { countries, projection, pathGen, graticulePath } = useMemo(() => {
    const topo = worldData as unknown as Topology<{
      countries: GeometryCollection<{ name?: string }>;
    }>;
    const fc = feature(topo, topo.objects.countries);
    const filtered = {
      ...fc,
      features: fc.features.filter((f) => String(f.id) !== '010'),
    };

    const proj = geoNaturalEarth1().fitExtent(
      [
        [10, 14],
        [WIDTH - 10, HEIGHT - 14],
      ],
      filtered
    );

    const pg = geoPath(proj);
    const grat = pg(geoGraticule10()) || '';
    return {
      countries: filtered.features,
      projection: proj,
      pathGen: pg,
      graticulePath: grat,
    };
  }, []);

  const activeHub =
    MAHARASHTRA_HUBS.find((h) => h.id === activeHubId) || MAHARASHTRA_HUBS[0];
  const originPt = projection(activeHub.lonlat);

  return (
    <div className="relative rounded-2xl border border-[#142D20]/15 bg-[#142D20] overflow-hidden shadow-sm">
      {/* Sleek Dark Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#142D20] text-white border-b border-white/10">
        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E4EBDD]">
          <span className="h-2 w-2 rounded-full bg-[#C51E28]" />
          {activeHub.city}, Maharashtra
        </span>

        <span className="text-[11px] font-semibold text-[#E4EBDD]/85 truncate">
          {hoveredCountry
            ? `${hoveredCountry} — Export Enquiries Welcome`
            : activeHub.focus}
        </span>
      </div>

      {/* Dark Executive Global Atlas */}
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="w-full h-auto select-none block bg-[#142D20]"
        role="img"
        aria-label="Global agricultural export map highlighting Maharashtra, India"
      >
        <rect width={WIDTH} height={HEIGHT} fill="#142D20" />
        <path
          d={graticulePath}
          fill="none"
          stroke="#E4EBDD"
          strokeOpacity="0.07"
          strokeWidth="0.6"
        />

        <g>
          {countries.map((country, idx) => {
            const isIndia = String(country.id) === '356';
            const name = country.properties?.name || null;
            const isHovered = Boolean(name && hoveredCountry === name);
            const d = pathGen(country) || '';
            return (
              <path
                key={String(country.id ?? idx)}
                d={d}
                onMouseEnter={() => name && setHoveredCountry(name)}
                onMouseLeave={() => setHoveredCountry(null)}
                fill={
                  isIndia
                    ? '#E4EBDD'
                    : isHovered
                    ? '#7A9A58'
                    : '#2B4D36'
                }
                stroke={isIndia ? '#FFFFFF' : '#142D20'}
                strokeWidth={isIndia ? 1.2 : 0.7}
                className="transition-colors duration-150 cursor-pointer"
              />
            );
          })}
        </g>

        {/* Animated Maharashtra Radar & Origin Pin */}
        {originPt && (
          <g transform={`translate(${originPt[0]}, ${originPt[1]})`}>
            <circle
              r="24"
              fill="#C51E28"
              fillOpacity="0.24"
              className="animate-pulse"
            />
            <circle r="13" fill="#C51E28" fillOpacity="0.35" />
            <path
              d="M0 -18C-5.5 -18 -9.8 -13.5 -9.8 -7.8C-9.8 -1.5 0 6.5 0 6.5C0 6.5 9.8 -1.5 9.8 -7.8C9.8 -13.5 5.5 -18 0 -18Z"
              fill="#C51E28"
              stroke="#FFFFFF"
              strokeWidth="1.9"
            />
            <circle cy="-7.8" r="3" fill="#FFFFFF" />
          </g>
        )}
      </svg>
    </div>
  );
};
