import { DEVELOPMENT_STATUS } from "@/lib/product-development";
import type { Locale } from "@/lib/locales";

export default function ProductDevelopment({ lang }: { lang: Locale }) {
  return (
    <main className="flex min-h-[70svh] items-center justify-center bg-background px-6 pt-24 pb-12 text-foreground">
      <h1 className="text-center text-3xl font-semibold md:text-4xl">
        {DEVELOPMENT_STATUS[lang]}
      </h1>
    </main>
  );
}