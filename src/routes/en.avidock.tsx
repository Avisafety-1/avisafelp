import { createFileRoute } from "@tanstack/react-router";
import AviDockPage from "@/components/AviDockPage";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/en/avidock")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviDock", "en"),
  component: () => <AviDockPage lang="en" />,
});
