import { createFileRoute } from "@tanstack/react-router";
import ProductDevelopment from "@/pages/ProductDevelopment";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/da/avidock")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviDock", "da"),
  component: () => <ProductDevelopment lang="da" />,
});
