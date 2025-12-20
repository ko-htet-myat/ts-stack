import { sleep } from "@/lib/sleep";
import { PortfolioPage } from "@/pages";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(public)/portfolio")({
  loader: async () => {
    await sleep(2000);
  },
  component: PortfolioPage,
});
