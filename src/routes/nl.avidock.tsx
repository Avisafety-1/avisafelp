import { createFileRoute } from "@tanstack/react-router";
import AviDockPage from "@/components/AviDockPage";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/nl/avidock")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviDock", "nl"),
  component: () => <AviDockPage lang="nl" />,
});
