import { createFileRoute } from "@tanstack/react-router";
import ProductDevelopment from "@/pages/ProductDevelopment";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/fi/avipilot")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviPilot", "fi"),
  component: () => <ProductDevelopment lang="fi" />,
});
