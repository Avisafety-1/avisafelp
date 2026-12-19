import { createFileRoute } from "@tanstack/react-router";
import AviDockPage from "@/components/AviDockPage";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/sv/avidock")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviDock", "sv"),
  component: () => <AviDockPage lang="sv" />,
});
