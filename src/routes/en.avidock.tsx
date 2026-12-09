import { createFileRoute } from "@tanstack/react-router";
import ProductDevelopment from "@/pages/ProductDevelopment";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/en/avidock")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviDock", "en"),
  component: () => <ProductDevelopment lang="en" />,
});
