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
  const streamColor = (i: number) => i === 0 ? "hsl(var(--accent))" : bandColor(i, labels.length);
  // Each stream enters the triangle's left face slightly apart, then meets the others at the exit point.
  const stream = (i: number) => {
    const y = rowY(i);
    const entryY = 350 + (y - 350) * 0.09;
    const entryX = 688 - (entryY - 350) * 0.25;
    return `M 430 ${y} C 540 ${y} ${entryX - 110} ${entryY} ${entryX} ${entryY} L 812 350`;
  };
  return (
    <figure ref={ref} className="relative overflow-hidden rounded-3xl border border-border bg-card/70 px-5 pb-6 pt-8 text-foreground shadow-card-custom backdrop-blur-xl sm:px-10">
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
            const transition = reduced ? { duration: 0 } : { delay: 0.15 + i * 0.13, duration: 1.25 };
            return <g key={label}>
              <motion.path d={stream(i)} fill="none" stroke={bandColor(i, labels.length)} strokeWidth="15" opacity="0.5" filter={`url(#${uid}-glow)`} initial={{ pathLength: 0 }} animate={play ? { pathLength: 1 } : {}} transition={transition} />
              <motion.path d={stream(i)} fill="none" stroke={bandColor(i, labels.length)} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={play ? { pathLength: 1 } : {}} transition={transition} />
            </g>;
          })}
          <path d="M 800 350 L 960 350" stroke="currentColor" strokeWidth="20" strokeOpacity="0.5" filter={`url(#${uid}-glow)`} />
          <motion.path d="M 812 350 L 960 350" stroke="currentColor" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={play ? { pathLength: 1 } : {}} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 2.2 }} />
          {labels.map((label, i) => <path key={label} data-testid="avipilot-pulse" data-direction="forward" d={`${stream(i)} L 960 350`} fill="none" stroke="currentColor" strokeOpacity="0.95" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" pathLength="100" strokeDasharray="6 104" style={{ opacity: running ? 1 : 0, animation: `avipilot-stream 3.5s linear ${i * -0.5}s infinite`, animationPlayState: running && visible ? "running" : "paused" }} />)}
          {labels.map((label, i) => {
            if (i % 3 !== 0) return null;
            const pulseStyle = { opacity: running ? 1 : 0, animation: `avipilot-stream 4.2s linear ${-1.1 - i * 0.6}s infinite reverse`, animationPlayState: running && visible ? "running" : "paused" };
            return <g key={`${label}-return`}>
              {i === 0 && <path data-testid="avipilot-return-glow" d={`${stream(i)} L 960 350`} fill="none" stroke={streamColor(i)} strokeOpacity="0.8" strokeWidth="6" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" pathLength="100" strokeDasharray="9 101" style={{ ...pulseStyle, filter: "drop-shadow(0 0 4px hsl(var(--accent)))" }} />}
              <path data-testid="avipilot-return-pulse" data-direction="reverse" d={`${stream(i)} L 960 350`} fill="none" stroke={i === 0 ? "currentColor" : streamColor(i)} strokeOpacity={i === 0 ? 1 : 0.95} strokeWidth={i === 0 ? 2.5 : 6} vectorEffect={i === 0 ? "non-scaling-stroke" : undefined} strokeLinecap="round" strokeLinejoin="round" pathLength="100" strokeDasharray={i === 0 ? "9 101" : "6 104"} style={pulseStyle} />
            </g>;
          })}
        </svg>
        <div className="pointer-events-none absolute left-[62%] top-1/2 w-[26%] -translate-y-1/2">
          <svg viewBox="0 0 200 240" className="block w-full" aria-hidden="true">
            <polygon points="100,5 5,235 195,235" fill={`url(#${uid}-glass)`} stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
          <span className="absolute left-1/2 top-full mt-2 -translate-x-1/2 text-sm font-bold tracking-wide sm:mt-3 sm:text-2xl">AviPilot</span>
        </div>
        <span className="absolute left-[96%] top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground shadow-[0_0_14px_4px_rgba(255,255,255,0.55)]" aria-hidden="true" />
        <span className="absolute right-0 top-1/2 -translate-y-[175%] text-xs font-semibold sm:text-lg">AviSafe</span>
        <ul className="absolute inset-0 list-none p-0">
          {labels.map((label, i) => <li key={label} className="absolute left-0 flex w-[41%] -translate-y-1/2 items-center gap-2 pr-2 text-xs font-medium leading-snug sm:gap-3 sm:text-base" style={{ top: `${rowY(i) / 7}%` }}><span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: bandColor(i, labels.length) }} aria-hidden="true" /><span>{label}</span></li>)}
        </ul>
      </div>
      <button type="button" onClick={() => setRunning(value => !value)} className="rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">{running ? pauseLabel : playLabel}</button>
    </figure>
  );
}