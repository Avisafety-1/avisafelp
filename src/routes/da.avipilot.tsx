import { createFileRoute } from "@tanstack/react-router";
import ProductDevelopment from "@/pages/ProductDevelopment";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/da/avipilot")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviPilot", "da"),
  component: () => <ProductDevelopment lang="da" />,
});
