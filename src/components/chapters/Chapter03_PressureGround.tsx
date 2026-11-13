"use client";

import React, { useState, useMemo } from "react";
import { DashboardData, PiOverWickets, ByOverItem } from "@/types/data";
import { formatPercent } from "@/lib/formatters";

interface Chapter03Props {
  data: DashboardData;
}

export const Chapter03_PressureGround: React.FC<Chapter03Props> = ({ data }) => {
  const [hoveredCell, setHoveredCell] = useState<PiOverWickets | null>(null);
  const piOverWickets = data.pi_over_wickets;
  const byOver = data.by_over;
  const chaseRrr = data.chase_by_rrr;

  // Polar chart dimensions
  const size = 560;
  const center = size / 2;
  const maxRadius = center - 50;
  const innerRadius = 35;

  // Transform pi_over_wickets into polar coordinates:
  // Angle = over 1 to 20 (clockwise from 12 o'clock)
  // Radius = wickets lost 0 to 9 (0 at pitch / inner ring, 9 at boundary)
  const cells = useMemo(() => {
    return piOverWickets.map((item) => {
      // Over 1 to 20 mapped to radians (-PI/2 is top/12 o'clock)
      const angleStep = (2 * Math.PI) / 20;
      const angle = (item.over - 1) * angleStep - Math.PI / 2;
      const angleNext = item.over * angleStep - Math.PI / 2;
      const midAngle = (angle + angleNext) / 2;

      // Radius by wickets lost 0 to 9
      const rStep = (maxRadius - innerRadius) / 10;
      const r = innerRadius + item.wkts_lost * rStep;

      const x = Number((center + r * Math.cos(midAngle)).toFixed(2));
      const y = Number((center + r * Math.sin(midAngle)).toFixed(2));

      // Color mapping from PI:
      // PI ~0.20 (calm cyan/teal) to ~0.65+ (hot royal pink)
      const isHigh = item.mean_pi >= 0.567;
      const isLow = item.mean_pi < 0.352;
      const fill = isHigh ? "#EA1B86" : isLow ? "#00B4D8" : "#F59E0B";

      // Opacity by sample size n (log scaled up to max n ~9000)
      const opacity = Number(Math.min(1, Math.max(0.4, Math.log10(item.n + 1) / 4)).toFixed(3));

      return {
        ...item,
        x,
        y,
        fill,
        opacity,
        radius: Number(Math.max(5, Math.min(14, Math.sqrt(item.n) / 7)).toFixed(2)),
      };
    });
  }, [piOverWickets, maxRadius, innerRadius, center]);

  // Outer ring of high-pressure share by over
  const outerRings = useMemo(() => {
    const angleStep = (2 * Math.PI) / 20;
    return byOver.map((bo) => {
      const startAngle = (bo.over - 1) * angleStep - Math.PI / 2;
      const endAngle = bo.over * angleStep - Math.PI / 2;
      const midAngle = (startAngle + endAngle) / 2;
      const r = maxRadius + 22;
      const x = Number((center + r * Math.cos(midAngle)).toFixed(2));
      const y = Number((center + r * Math.sin(midAngle)).toFixed(2));

      return {
        ...bo,
        x,
        y,
      };
    });
  }, [byOver, maxRadius, center]);

  return (
    <section
      id="chapter-3"
      className="py-24 px-4 sm:px-8 max-w-7xl mx-auto"
      aria-label="Chapter 3: The Pressure Ground"
    >
      {/* Premium gradient divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-pink-200 to-transparent mb-16" />

      <div className="mb-10">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-pink-50 to-white border border-pink-200 text-xs font-mono font-bold tracking-widest text-[#EA1B86] uppercase shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#EA1B86] shadow-[0_0_6px_rgba(234,27,134,0.6)]" />
          Chapter 03
        </span>
        <h2 className="font-serif text-4xl sm:text-6xl font-bold text-[#0A1B3F] mt-3 leading-tight">
          The Pressure <em className="italic text-[#EA1B86]">Ground</em>
        </h2>
        <p className="text-base sm:text-lg font-sans text-slate-600 mt-3 max-w-3xl leading-relaxed">
          Signature polar visual shaped like a cricket ground. Pressure lives where wickets fall
          early in the innings, or where late overs arrive with heavy work left to do.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Polar Cricket Stadium SVG Visual */}
        <div className="lg:col-span-8 flex flex-col items-center justify-center p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 relative">
          <div className="w-full flex items-center justify-between text-xs font-mono text-slate-500 font-semibold mb-3">
            <span>Angle = Over (1 to 20 clockwise)</span>
            <span>Radius = Wickets Lost (0 at pitch to 9 at boundary)</span>
          </div>

          <div className="relative w-full max-w-[560px] aspect-square flex items-center justify-center">
            <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full overflow-visible">
              {/* Boundary Oval Outer Turf */}
              <circle
                cx={center}
                cy={center}
                r={maxRadius + 32}
                fill="#F8FAFC"
                stroke="#E2E8F0"
                strokeWidth="1.5"
              />

              {/* Boundary Rope Marker */}
              <circle
                cx={center}
                cy={center}
                r={maxRadius}
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeWidth="2"
              />

              {/* 30-Yard Circle Marker */}
              <circle
                cx={center}
                cy={center}
                r={innerRadius + 4 * ((maxRadius - innerRadius) / 10)}
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1"
                strokeDasharray="4,4"
              />

              {/* Radial spoke lines for overs */}
              {Array.from({ length: 20 }).map((_, i) => {
                const angle = (i * 2 * Math.PI) / 20 - Math.PI / 2;
                const x2 = Number((center + (maxRadius + 8) * Math.cos(angle)).toFixed(2));
                const y2 = Number((center + (maxRadius + 8) * Math.sin(angle)).toFixed(2));
                return (
                  <line
                    key={i}
                    x1={center}
                    y1={center}
                    x2={x2}
                    y2={y2}
                    stroke="#E2E8F0"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Center 22-Yard Pitch Rectangle */}
              <rect
                x={center - 10}
                y={center - 18}
                width="20"
                height="36"
                fill="#F1EFEA"
                stroke="#D1D5DB"
                strokeWidth="1.5"
                rx="3"
              />

              {/* Polar Data Points: Over x Wickets */}
              {cells.map((cell, idx) => (
                <circle
                  key={idx}
                  cx={cell.x}
                  cy={cell.y}
                  r={cell.radius}
                  fill={cell.fill}
                  opacity={cell.opacity}
                  stroke={hoveredCell === cell ? "#0A1B3F" : "#FFFFFF"}
                  strokeWidth={hoveredCell === cell ? 2.5 : 1}
                  className="cursor-pointer transition-all duration-200 shadow-xs"
                  onMouseEnter={() => setHoveredCell(cell)}
                  onClick={() => setHoveredCell(cell)}
                />
              ))}

              {/* Over Numerals on outer perimeter */}
              {outerRings.map((or) => (
                <text
                  key={or.over}
                  x={or.x}
                  y={or.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="bold"
                  fill="#475569"
                >
                  {or.over}
                </text>
              ))}
            </svg>

            {/* Hover Tooltip Overlay */}
            {hoveredCell && (
              <div className="absolute top-4 right-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-xl text-xs font-mono space-y-1 pointer-events-none z-20">
                <div className="font-bold text-[#0A1B3F]">
                  Over {hoveredCell.over} • {hoveredCell.wkts_lost} Wickets Lost
                </div>
                <div className="text-slate-600">
                  Mean PI: <strong className="text-[#EA1B86]">{hoveredCell.mean_pi.toFixed(3)}</strong>
                </div>
                <div className="text-slate-500">Sample: {hoveredCell.n} Deliveries</div>
              </div>
            )}
          </div>

          {/* Color Key */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-[11px] font-mono text-slate-600 font-semibold">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#00B4D8]" />
              Low (&lt; 0.352)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
              Moderate (0.352–0.567)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#EA1B86]" />
              High (&ge; 0.567)
            </span>
            <span className="text-slate-400 font-normal">| Radius = Sample Size</span>
          </div>
        </div>

        {/* Right Column (4 cols): Chase by RRR Companion Strip */}
        <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 space-y-6">
          <div>
            <span className="text-xs font-mono text-[#00B4D8] uppercase font-bold tracking-wide">
              Companion Telemetry
            </span>
            <h3 className="font-serif text-2xl font-bold text-[#0A1B3F] mt-1">
              Chase Distress by Required Rate
            </h3>
            <p className="text-xs font-sans text-slate-500 mt-1 leading-relaxed">
              When required run rate breaches 10 RPO, wickets double and boundary rates compress as
              defenders pack boundary catchers.
            </p>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {chaseRrr.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-center justify-between"
              >
                <div>
                  <span className="font-bold text-[#0A1B3F] block">
                    RRR: {item.rb}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Sample: {item.n.toLocaleString()} balls
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-xs font-semibold text-[#EA1B86]">
                    Wk: {formatPercent(item.wicket_rate)}
                  </div>
                  <div className="text-[11px] text-slate-600">
                    Bnd: {formatPercent(item.boundary_rate)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
