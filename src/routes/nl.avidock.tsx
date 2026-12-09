import { createFileRoute } from "@tanstack/react-router";
import ProductDevelopment from "@/pages/ProductDevelopment";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/nl/avidock")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviDock", "nl"),
  component: () => <ProductDevelopment lang="nl" />,
});
