import { createFileRoute } from "@tanstack/react-router";
import ProductDevelopment from "@/pages/ProductDevelopment";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/fi/avidock")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviDock", "fi"),
  component: () => <ProductDevelopment lang="fi" />,
});
