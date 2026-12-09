import { createFileRoute } from "@tanstack/react-router";
import ProductDevelopment from "@/pages/ProductDevelopment";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/pl/avidock")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviDock", "pl"),
  component: () => <ProductDevelopment lang="pl" />,
});
