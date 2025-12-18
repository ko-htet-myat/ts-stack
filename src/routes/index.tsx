import { ComponentExample } from "@/components/component-example";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: () => (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight">
        Enterprise Dashboard
      </h1>
      <p className="text-muted-foreground">
        Welcome to your high-performance Web3/Finance application.
      </p>
      <ComponentExample />
    </div>
  ),
});
