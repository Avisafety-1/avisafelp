import { createFileRoute } from "@tanstack/react-router";
import ProductDevelopment from "@/pages/ProductDevelopment";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/sv/avipilot")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviPilot", "sv"),
  component: () => <ProductDevelopment lang="sv" />,
});
