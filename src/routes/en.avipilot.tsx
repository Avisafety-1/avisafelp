import { createFileRoute } from "@tanstack/react-router";
import AviPilotPage from "@/components/AviPilotPage";
import { AVIPILOT_CONTENT } from "@/content/avipilot";
import { productDevelopmentHead } from "@/lib/product-development";

export const Route = createFileRoute("/en/avipilot")({
  staticData: { sitemap: false },
  head: () => {
    const head = productDevelopmentHead("AviPilot", "en");
    return { ...head, meta: head.meta.map((tag) => tag.name === "description" || tag.property === "og:description" ? { ...tag, content: AVIPILOT_CONTENT.en.intro } : tag) };
  },
  component: () => <AviPilotPage lang="en" />,
});
