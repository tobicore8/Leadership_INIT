"use client";

import type { Metrics } from "@/lib/types";
import { METRIC_KEYS } from "@/lib/types";
import { useLocale } from "./LocaleProvider";

// Categorical slots 1–3 of the dataviz reference palette (validated on white:
// CVD and normal-vision separation pass; contrast < 3:1 for 2 and 3, so the chart
// always carries a legend, direct end labels and a table view).
const SERIES = { team: "#257de0", standing: "#f47230", result: "#00b894" } as const;

const W = 600;
const H = 220;
const PAD = { left: 30, right: 104, top: 14, bottom: 30 };

/** Team, Standing and Result over a chapter. No score, no grade: just the course. */
export function ChapterChart({ points }: { points: Metrics[] }) {
  const { t } = useLocale();
  if (points.length < 2) return null;
  const x = (i: number) => PAD.left + (i * (W - PAD.left - PAD.right)) / (points.length - 1);
  const y = (v: number) => PAD.top + ((10 - v) * (H - PAD.top - PAD.bottom)) / 10;
  const label = (i: number) => (i === 0 ? t.chartStart : t.chartAfter(i));

  // Direct labels at the line ends; spread them apart when values coincide.
  const last = points[points.length - 1]!;
  const ends = METRIC_KEYS.map((k) => ({ k, y: y(last[k]) })).sort((a, b) => a.y - b.y);
  for (let i = 1; i < ends.length; i++) ends[i]!.y = Math.max(ends[i]!.y, ends[i - 1]!.y + 15);

  return (
    <figure>
      <figcaption className="text-lg font-semibold">{t.chartTitle}</figcaption>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm" aria-hidden="true">
        {METRIC_KEYS.map((k) => (
          <li key={k} className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: SERIES[k] }} />
            {t.metricNames[k]}
          </li>
        ))}
      </ul>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 block h-auto w-full" role="img" aria-label={t.chartTitle}>
        {[0, 5, 10].map((v) => (
          <g key={v}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(v)} y2={y(v)} stroke="#e7e2d8" strokeWidth={1} />
            <text x={PAD.left - 8} y={y(v)} textAnchor="end" dominantBaseline="central" fontSize={11} fill="#55606e">
              {v}
            </text>
          </g>
        ))}
        {points.map((_, i) => (
          <text key={i} x={x(i)} y={H - 10} textAnchor="middle" fontSize={11} fill="#55606e">
            {label(i)}
          </text>
        ))}
        {METRIC_KEYS.map((k) => (
          <g key={k}>
            <polyline
              points={points.map((p, i) => `${x(i)},${y(p[k])}`).join(" ")}
              fill="none"
              stroke={SERIES[k]}
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {points.map((p, i) => (
              <g key={i}>
                <circle cx={x(i)} cy={y(p[k])} r={4} fill={SERIES[k]} stroke="#ffffff" strokeWidth={2} />
                {/* Larger invisible hit target with a native tooltip. */}
                <circle cx={x(i)} cy={y(p[k])} r={11} fill="transparent">
                  <title>{`${t.metricNames[k]} · ${label(i)}: ${p[k]}`}</title>
                </circle>
              </g>
            ))}
          </g>
        ))}
        {ends.map(({ k, y: ly }) => (
          <g key={k}>
            <circle cx={W - PAD.right + 12} cy={ly} r={4} fill={SERIES[k]} />
            <text x={W - PAD.right + 21} y={ly} dominantBaseline="central" fontSize={12} fill="#1c2430">
              {`${t.metricNames[k]} ${last[k]}`}
            </text>
          </g>
        ))}
      </svg>
      <details className="mt-2 text-sm">
        <summary className="cursor-pointer font-medium text-muted">{t.chartTable}</summary>
        <table className="mt-2 w-full text-left tabular-nums">
          <thead>
            <tr>
              <th className="py-1 pr-3 font-semibold">{t.chartPoint}</th>
              {METRIC_KEYS.map((k) => (
                <th key={k} className="py-1 pr-3 font-semibold">
                  {t.metricNames[k]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {points.map((p, i) => (
              <tr key={i} className="border-t border-line">
                <td className="py-1 pr-3">{label(i)}</td>
                {METRIC_KEYS.map((k) => (
                  <td key={k} className="py-1 pr-3">
                    {p[k]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
