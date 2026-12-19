import { ArrowDown, ArrowRight, BarChart3, Drone, Gamepad2, Layers3, Radio, Route } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import { AVIDOCK_CONTENT } from "@/content/avidock";
import { DEVELOPMENT_STATUS } from "@/lib/product-development";
import type { Locale } from "@/lib/locales";

const WORKFLOW_ICONS = [Route, Radio, BarChart3];

export default function AviDockPage({ lang }: { lang: Locale }) {
  const content = AVIDOCK_CONTENT[lang];
  const contactUrl = "mailto:kontakt@avisafe.no?subject=AviDock";
  return (
    <main className="avipilot-theme min-h-screen overflow-hidden bg-background pb-20 pt-28 text-foreground md:pt-36">
      <div className="container mx-auto max-w-6xl space-y-16 px-5 md:space-y-24">
        <header className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="pointer-events-none absolute -top-24 left-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
          <div className="relative">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">AviDock</p>
              <span className="rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">{DEVELOPMENT_STATUS[lang]}</span>
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-6xl">{content.heading}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{content.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={contactUrl} className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">{content.contact}<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
              <a href="#avidock-workflow" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 font-semibold transition-colors hover:bg-muted/50">{content.explore}<ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card/70 px-6 py-8 shadow-card-custom backdrop-blur-xl sm:p-10">
            <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-accent/10 via-transparent to-transparent" aria-hidden="true" />
            <div className="relative flex flex-col items-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-accent/30 bg-accent/10 text-accent"><Drone className="h-12 w-12" strokeWidth={1.3} aria-hidden="true" /></div>
              <p className="mt-4 text-lg font-semibold">DJI Dock</p>
              <div className="my-5 h-12 w-px bg-linear-to-b from-accent/60 to-accent/10" aria-hidden="true" />
              <div className="flex w-full items-center gap-4 rounded-2xl border border-border bg-background/70 p-5"><Layers3 className="h-8 w-8 shrink-0 text-accent" aria-hidden="true" /><div><p className="text-xl font-bold">AviSafe</p><p className="mt-1 text-sm text-muted-foreground">{content.platform}</p></div></div>
              <div className="mt-6 grid w-full grid-cols-3 gap-2 text-center">
                {content.titles.map((title, i) => { const Icon = WORKFLOW_ICONS[i] ?? Route; return <div key={title} className="min-w-0 rounded-xl border border-border bg-background/40 px-1 py-3"><Icon className="mx-auto mb-2 h-4 w-4 text-accent" aria-hidden="true" /><p className="break-words text-xs font-medium">{title}</p></div>; })}
              </div>
            </div>
          </div>
        </header>
        <section id="avidock-workflow" className="scroll-mt-28" aria-labelledby="avidock-workflow-heading">
          <SectionReveal>
            <h2 id="avidock-workflow-heading" className="text-3xl font-bold tracking-tight md:text-4xl">{content.workflowHeading}</h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{content.workflowIntro}</p>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {content.titles.map((title, i) => { const Icon = WORKFLOW_ICONS[i] ?? Route; return <article key={title} className="rounded-2xl border border-border bg-card/70 p-7 shadow-card-custom backdrop-blur-xl"><div className="mb-6 flex items-center justify-between"><Icon className="h-7 w-7 text-accent" strokeWidth={1.5} aria-hidden="true" /><span className="text-sm font-medium text-muted-foreground" aria-hidden="true">0{i + 1}</span></div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{content.texts[i]}</p></article>; })}
            </div>
          </SectionReveal>
        </section>
        <SectionReveal className="relative overflow-hidden rounded-3xl border border-accent/20 bg-card/70 p-7 shadow-card-custom backdrop-blur-xl md:p-12">
          <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-accent/10 via-transparent to-transparent" aria-hidden="true" />
          <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div className="max-w-2xl"><p className="text-sm font-semibold uppercase tracking-widest text-accent">{content.simulatorLabel}</p><h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">{content.simulatorHeading}</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">{content.simulatorText}</p><p className="mt-6 text-sm font-medium text-accent">{content.simulatorNote}</p></div>
            <div className="flex h-28 w-28 items-center justify-center rounded-full border border-accent/20 bg-accent/10 md:h-40 md:w-40" aria-hidden="true"><Gamepad2 className="h-14 w-14 text-accent md:h-20 md:w-20" strokeWidth={1} /></div>
          </div>
        </SectionReveal>
        <SectionReveal className="rounded-3xl border border-border bg-card/70 px-6 py-12 text-center shadow-card-custom backdrop-blur-xl md:px-12">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight md:text-4xl">{content.contactHeading}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{content.contactText}</p>
          <a href={contactUrl} className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">{content.contact}<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
        </SectionReveal>
      </div>
    </main>
  );
}