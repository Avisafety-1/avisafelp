import { createFileRoute } from "@tanstack/react-router";
import ProductDevelopment from "@/pages/ProductDevelopment";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/pl/avipilot")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviPilot", "pl"),
  component: () => <ProductDevelopment lang="pl" />,
});
