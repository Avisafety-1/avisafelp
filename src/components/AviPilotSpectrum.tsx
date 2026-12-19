import { useId, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { bandColor } from "@/components/compliance/spectrum-colors";

/** The compliance prism in reverse: feature streams converge into AviSafe. */
export default function AviPilotSpectrum({ labels, heading }: { labels: string[]; heading: string }) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId().replace(/:/g, "");
  const visible = useInView(ref, { once: true, amount: 0.25 });
  const reduced = useReducedMotion() ?? false;
  const play = visible || reduced;
  const rowY = (i: number) => 70 + i * (560 / Math.max(1, labels.length - 1));
  return (
    <figure ref={ref} className="relative overflow-hidden rounded-3xl border border-border bg-foreground px-5 pb-6 pt-8 text-background shadow-card-custom sm:px-10">
      <figcaption className="relative z-10 max-w-2xl text-xl font-semibold sm:text-3xl">{heading}</figcaption>
      <div className="relative mt-6 h-[440px] sm:h-[520px]">
        <svg viewBox="0 0 1000 700" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.25" />
              <stop offset="55%" stopColor="currentColor" stopOpacity="0.03" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.16" />
            </linearGradient>
            <filter id={`${uid}-glow`} x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="7" /></filter>
          </defs>
          {labels.map((label, i) => {
            const y = rowY(i);
            const path = `M 430 ${y} C 540 ${y} 580 ${350 + (y - 350) * 0.2} 690 350`;
            const transition = reduced ? { duration: 0 } : { delay: 0.15 + i * 0.13, duration: 1.25 };
            return <g key={label}>
              <motion.path d={path} fill="none" stroke={bandColor(i, labels.length)} strokeWidth="15" opacity="0.5" filter={`url(#${uid}-glow)`} initial={{ pathLength: 0 }} animate={play ? { pathLength: 1 } : {}} transition={transition} />
              <motion.path d={path} fill="none" stroke={bandColor(i, labels.length)} strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={play ? { pathLength: 1 } : {}} transition={transition} />
              <motion.path d={path} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" pathLength="1" strokeDasharray="0.08 0.92" initial={{ strokeDashoffset: 0.08, opacity: 0 }} animate={play && !reduced ? { strokeDashoffset: -1, opacity: [0, 1, 1, 0] } : { opacity: 0 }} transition={{ delay: reduced ? 0 : 1.5 + i * 0.13, duration: reduced ? 0 : 1.6 }} />
            </g>;
          })}
          <motion.path d="M 690 350 L 940 350" stroke="currentColor" strokeWidth="6" strokeLinecap="round" initial={{ pathLength: 0 }} animate={play ? { pathLength: 1 } : {}} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 2.5 }} />
          <polygon points="760,205 660,495 860,495" fill={`url(#${uid}-glass)`} stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <ul className="absolute inset-0 list-none p-0">
          {labels.map((label, i) => <li key={label} className="absolute left-0 flex w-[41%] -translate-y-1/2 items-center gap-2 pr-2 text-xs font-medium leading-snug sm:gap-3 sm:text-base" style={{ top: `${rowY(i) / 7}%` }}><span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: bandColor(i, labels.length) }} aria-hidden="true" /><span>{label}</span></li>)}
        </ul>
        <span className="absolute left-[76%] top-[74%] -translate-x-1/2 text-base font-bold tracking-wide sm:text-2xl">AviSafe</span>
      </div>
    </figure>
  );
}