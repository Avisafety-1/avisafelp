import { createFileRoute } from "@tanstack/react-router";
import AviDockPage from "@/components/AviDockPage";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/fi/avidock")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviDock", "fi"),
  component: () => <AviDockPage lang="fi" />,
});
