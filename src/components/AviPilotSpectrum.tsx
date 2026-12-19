import { useEffect, useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { bandColor } from "@/components/compliance/spectrum-colors";

/** The compliance prism in reverse: feature streams converge into AviSafe. */
export default function AviPilotSpectrum({ labels, heading, pauseLabel, playLabel }: { labels: string[]; heading: string; pauseLabel: string; playLabel: string }) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId().replace(/:/g, "");
  const visible = useInView(ref, { once: true, amount: 0.25 });
  const reduced = useReducedMotion() ?? false;
  const [running, setRunning] = useState(false);
  useEffect(() => { setRunning(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  const play = visible || reduced;
  const rowY = (i: number) => 70 + i * (560 / Math.max(1, labels.length - 1));
  return (
    <figure ref={ref} className="relative overflow-hidden rounded-3xl border border-border bg-foreground px-5 pb-6 pt-8 text-background shadow-card-custom sm:px-10">
      <style>{`@keyframes avipilot-stream { from { stroke-dashoffset: 10; } to { stroke-dashoffset: -100; } }`}</style>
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
            </g>;
          })}
          <polygon points="690,350 815,325 815,375" fill={`url(#${uid}-glass)`} />
          <path d="M 690 350 L 815 350" stroke="currentColor" strokeWidth="18" strokeOpacity="0.45" filter={`url(#${uid}-glow)`} />
          <motion.path d="M 690 350 L 960 350" stroke="currentColor" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={play ? { pathLength: 1 } : {}} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 2.5 }} />
          {labels.map((label, i) => <path key={label} data-testid="avipilot-pulse" d={`M 430 ${rowY(i)} C 540 ${rowY(i)} 580 ${350 + (rowY(i) - 350) * 0.2} 690 350 L 815 350 L 960 350`} fill="none" stroke="currentColor" strokeOpacity="0.9" strokeWidth="6" strokeLinecap="round" pathLength="100" strokeDasharray="7 103" style={{ opacity: running ? 1 : 0, animation: `avipilot-stream 3.5s linear ${i * -0.45}s infinite`, animationPlayState: running && visible ? "running" : "paused" }} />)}
        </svg>
        <svg viewBox="0 0 200 240" className="pointer-events-none absolute left-[62%] top-[29%] h-[42%] w-[26%]" aria-hidden="true">
          <polygon points="100,5 5,235 195,235" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
        <ul className="absolute inset-0 list-none p-0">
          {labels.map((label, i) => <li key={label} className="absolute left-0 flex w-[41%] -translate-y-1/2 items-center gap-2 pr-2 text-xs font-medium leading-snug sm:gap-3 sm:text-base" style={{ top: `${rowY(i) / 7}%` }}><span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: bandColor(i, labels.length) }} aria-hidden="true" /><span>{label}</span></li>)}
        </ul>
        <span className="absolute left-[75%] top-[62%] -translate-x-1/2 text-sm font-bold tracking-wide sm:top-[73%] sm:text-2xl">AviPilot</span>
        <span className="absolute right-0 top-[55%] text-xs font-semibold sm:text-lg">AviSafe</span>
      </div>
      <button type="button" onClick={() => setRunning(value => !value)} className="rounded-full border border-background/30 px-4 py-2 text-sm font-medium transition-colors hover:bg-background/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background">{running ? pauseLabel : playLabel}</button>
    </figure>
  );
}