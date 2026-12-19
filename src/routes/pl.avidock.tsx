import { createFileRoute } from "@tanstack/react-router";
import AviDockPage from "@/components/AviDockPage";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/pl/avidock")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviDock", "pl"),
  component: () => <AviDockPage lang="pl" />,
});
