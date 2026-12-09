import { createFileRoute } from "@tanstack/react-router";
import ProductDevelopment from "@/pages/ProductDevelopment";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/en/avipilot")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviPilot", "en"),
  component: () => <ProductDevelopment lang="en" />,
});
