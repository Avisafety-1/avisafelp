import { createFileRoute } from "@tanstack/react-router";
import AviPilotPage from "@/components/AviPilotPage";
import { AVIPILOT_CONTENT } from "@/content/avipilot";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/fi/avipilot")({
  staticData: { sitemap: false },
  head: () => {
    const head = productDevelopmentHead("AviPilot", "fi");
    return { ...head, meta: head.meta.map((tag) => tag.name === "description" || tag.property === "og:description" ? { ...tag, content: AVIPILOT_CONTENT.fi.intro } : tag) };
  },
  component: () => <AviPilotPage lang="fi" />,
});
