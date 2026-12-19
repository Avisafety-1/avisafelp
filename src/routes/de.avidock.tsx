import { createFileRoute } from "@tanstack/react-router";
import AviDockPage from "@/components/AviDockPage";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/de/avidock")({
  staticData: { sitemap: false },
  head: () => productDevelopmentHead("AviDock", "de"),
  component: () => <AviDockPage lang="de" />,
});
