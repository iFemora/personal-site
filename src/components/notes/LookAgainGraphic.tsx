"use client";

import { motion, useReducedMotion } from "motion/react";
import { EASE } from "@femora/design-system/ease";

const C = 200;
const TURNS = 3;
const INNER = 8;
const OUTER = 182;
const MAX_THETA = TURNS * 2 * Math.PI;
const B = (OUTER - INNER) / MAX_THETA;
const OFFSET = -Math.PI / 2;

function at(month: number, extra = 0) {
  const theta = (month / 12) * MAX_THETA;
  const r = INNER + B * theta + extra;
  return {
    x: C + r * Math.cos(theta + OFFSET),
    y: C + r * Math.sin(theta + OFFSET),
    ux: Math.cos(theta + OFFSET),
    uy: Math.sin(theta + OFFSET),
  };
}

function path(from: number, to: number) {
  const steps = Math.max(2, Math.round((to - from) * 24));
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const p = at(from + ((to - from) * i) / steps);
    pts.push(`${i === 0 ? "M" : "L"}${p.x.toFixed(2)},${p.y.toFixed(2)}`);
  }
  return pts.join(" ");
}

const MARKS = [
  {
    n: "01",
    month: 2.5,
    when: "March",
    text: "Untangling one tool.",
  },
  {
    n: "02",
    month: 6.5,
    when: "Summer",
    text: "Shaping how a whole suite of products would feel together.",
  },
  {
    n: "03",
    month: 11.1,
    when: "Now",
    text: "The same way of working, wider each turn: small slices, fast prototypes, close to the user.",
  },
];

const NOW = MARKS[MARKS.length - 1].month;

export default function LookAgainGraphic() {
  const reduced = useReducedMotion();
  const draw = {
    pathLength: 1,
    transition: reduced
      ? { duration: 0 }
      : { duration: 2.4, ease: EASE, delay: 0.2 },
  };
  const trigger = reduced
    ? { animate: draw }
    : { whileInView: draw, viewport: { once: true, margin: "0px 0px -15% 0px" } };

  return (
    <figure className="mt-10 border-t border-rule pt-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
        The year, looked at again
      </p>
      <div className="mt-6 grid items-center gap-8 sm:grid-cols-[minmax(0,1fr)_240px] sm:gap-10">
        <svg
          viewBox="-28 -28 456 456"
          fill="none"
          role="img"
          aria-label="A spiral tracing the year from January at the centre to December at the outer edge. Each turn is wider than the last. Marks: March, untangling one tool; summer, shaping a whole suite; now, the same way of working, wider each turn."
          className="mx-auto w-full max-w-[360px]"
        >
          <path
            d={path(0, 12)}
            className="text-rule"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
          />
          {Array.from({ length: 13 }, (_, m) => {
            const len = 3 + m * 0.55;
            const a = at(m, -len);
            const b = at(m, len);
            return (
              <line
                key={m}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                className="text-muted"
                stroke="currentColor"
                strokeWidth={1.25}
                strokeLinecap="round"
                opacity={0.55}
              />
            );
          })}
          <motion.path
            d={path(0, NOW)}
            className="text-accent"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            {...trigger}
          />
          {MARKS.map((m) => {
            const p = at(m.month);
            const label = at(m.month, 22);
            return (
              <g key={m.n} className="text-accent">
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={6}
                  fill="var(--background)"
                  stroke="currentColor"
                  strokeWidth={2.5}
                />
                <text
                  x={label.x}
                  y={label.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="currentColor"
                  className="font-mono"
                  fontSize={20}
                >
                  {m.n}
                </text>
              </g>
            );
          })}
        </svg>

        <ol className="space-y-6">
          {MARKS.map((m) => (
            <li key={m.n}>
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent">
                {m.n} · {m.when}
              </p>
              <p className="mt-1 text-base leading-snug">{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
