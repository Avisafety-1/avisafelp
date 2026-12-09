import { createFileRoute } from "@tanstack/react-router";
import ProductDevelopment from "@/pages/ProductDevelopment";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/sv/avidock")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviDock", "sv"),
  component: () => <ProductDevelopment lang="sv" />,
});
