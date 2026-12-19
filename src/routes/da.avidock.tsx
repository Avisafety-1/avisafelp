import { createFileRoute } from "@tanstack/react-router";
import AviDockPage from "@/components/AviDockPage";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/da/avidock")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviDock", "da"),
  component: () => <AviDockPage lang="da" />,
});
