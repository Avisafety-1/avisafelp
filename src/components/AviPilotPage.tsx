import { Activity, ArrowDown, ArrowRight, FileCheck2, MapPin, Radio, Route, ShieldCheck, TriangleAlert } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import { AVIPILOT_CONTENT } from "@/content/avipilot";
import { DEVELOPMENT_STATUS } from "@/lib/product-development";
import type { Locale } from "@/lib/locales";

const FEATURE_ICONS = [Route, MapPin, Activity, TriangleAlert, ShieldCheck, FileCheck2];

export default function AviPilotPage({ lang }: { lang: Locale }) {
  const content = AVIPILOT_CONTENT[lang];
  const contactUrl = "mailto:kontakt@avisafe.no?subject=AviPilot";
  return (
    <main className="min-h-screen overflow-hidden bg-background pb-20 pt-28 text-foreground md:pt-36">
      <div className="container mx-auto max-w-6xl space-y-16 px-5 md:space-y-24">
        <header className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="pointer-events-none absolute -top-24 left-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />{DEVELOPMENT_STATUS[lang]}
            </span>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-primary">AviPilot</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight md:text-6xl">{content.heading}</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl">{content.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={contactUrl} className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">{content.contact}<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
              <a href="#avipilot-features" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 font-semibold transition-colors hover:bg-muted/50">{content.explore}<ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
            </div>
          </div>
          <div className="relative rounded-3xl border border-border bg-card/70 p-6 shadow-card-custom backdrop-blur-xl md:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
              <span className="font-semibold">AviSafe</span><Radio className="h-5 w-5 text-primary" aria-hidden="true" /><span className="font-semibold">DJI Pilot 2</span>
            </div>
            <h2 className="mt-6 text-lg font-semibold">{content.flowHeading}</h2>
            <ol className="mt-5 space-y-3">
              {content.flow.map((step, index) => <li key={step} className="flex items-center gap-4 rounded-xl border border-border bg-background/50 px-4 py-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">{index + 1}</span><span className="min-w-0 font-medium">{step}</span></li>)}
            </ol>
          </div>
        </header>
        <section id="avipilot-features" className="scroll-mt-28" aria-labelledby="avipilot-features-heading">
          <SectionReveal>
            <h2 id="avipilot-features-heading" className="mb-8 text-3xl font-bold md:text-4xl">{content.featuresHeading}</h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {content.featureTitles.map((title, index) => {
                const Icon = FEATURE_ICONS[index] ?? FileCheck2;
                return <article key={title} className="rounded-2xl border border-border bg-card/70 p-7 shadow-card-custom backdrop-blur-xl"><div className="mb-5 inline-flex rounded-xl bg-primary/10 p-3"><Icon className="h-6 w-6 text-primary" aria-hidden="true" /></div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{content.featureTexts[index]}</p></article>;
              })}
            </div>
          </SectionReveal>
        </section>
        <section aria-labelledby="avipilot-setup-heading">
          <SectionReveal>
            <h2 id="avipilot-setup-heading" className="mb-8 text-3xl font-bold md:text-4xl">{content.setupHeading}</h2>
            <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {content.stepTitles.map((title, index) => <li key={title} className="border-t border-border pt-6"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">{index + 1}</span><h3 className="mt-5 text-xl font-semibold">{title}</h3><p className="mt-3 break-words leading-relaxed text-muted-foreground">{content.stepTexts[index]}</p></li>)}
            </ol>
          </SectionReveal>
        </section>
        <SectionReveal className="rounded-3xl border border-border bg-card/70 px-6 py-12 text-center shadow-card-custom backdrop-blur-xl md:px-12">
          <h2 className="text-3xl font-bold md:text-4xl">{content.contactHeading}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{content.contactText}</p>
          <a href={contactUrl} className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">{content.contact}<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
        </SectionReveal>
      </div>
    </main>
  );
}
