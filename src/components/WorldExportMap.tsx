import React, { useMemo } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldData from 'world-atlas/countries-110m.json';

const WIDTH = 820;
const HEIGHT = 390;

// Origin: Maharashtra, India
const ORIGIN_LONLAT: [number, number] = [74.5, 19.8];

export const WorldExportMap: React.FC = () => {
  const { countries, projection, pathGen } = useMemo(() => {
    const topo = worldData as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const fc = feature(topo, topo.objects.countries);
    // Drop Antarctica (010) for balanced horizontal corporate framing
    const filtered = {
      ...fc,
      features: fc.features.filter((f) => String(f.id) !== '010'),
    };
    const proj = geoNaturalEarth1().fitExtent(
      [
        [8, 12],
        [WIDTH - 8, HEIGHT - 12],
      ],
      filtered
    );
    const pg = geoPath(proj);
    return { countries: filtered.features, projection: proj, pathGen: pg };
  }, []);

  const originPt = projection(ORIGIN_LONLAT);

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className="w-full h-auto select-none"
      role="img"
      aria-label="World map highlighting India and Maharashtra as export origin"
    >
      {/* Real Natural Earth Country & Continent Geometry (No Fabricated Routes) */}
      <g>
        {countries.map((country, idx) => {
          const isIndia = String(country.id) === '356';
          const d = pathGen(country) || '';
          return (
            <path
              key={String(country.id ?? idx)}
              d={d}
              fill={isIndia ? '#142D20' : '#CAD7C0'}
              stroke={isIndia ? '#FFFFFF' : '#E4EBDD'}
              strokeWidth={isIndia ? 1.1 : 0.65}
            />
          );
        })}
      </g>

      {/* Maharashtra, India Origin Pin (Brand Red Accent) */}
      {originPt && (
        <g transform={`translate(${originPt[0]}, ${originPt[1]})`}>
          <circle r="16" fill="#C51E28" fillOpacity="0.18" />
          <path
            d="M0 -17C-5.2 -17 -9.2 -12.8 -9.2 -7.4C-9.2 -1.4 0 6 0 6C0 6 9.2 -1.4 9.2 -7.4C9.2 -12.8 5.2 -17 0 -17Z"
            fill="#C51E28"
            stroke="#FFFFFF"
            strokeWidth="1.8"
          />
          <circle cy="-7.4" r="2.8" fill="#FFFFFF" />
        </g>
      )}
    </svg>
  );
};
