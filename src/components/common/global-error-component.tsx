import { Button } from "@/components/ui/button";
import { useRouter } from "@tanstack/react-router";

export function GlobalErrorComponent({ error }: { error: any }) {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-100 p-6 text-center">
      <h2 className="text-2xl font-bold text-destructive">Unexpected Error</h2>
      <p className="mt-2 text-muted-foreground max-w-md">
        {error?.message ||
          "An unexpected error occurred in the system. Please try again or contact support."}
      </p>
      <div className="flex gap-4 mt-6">
        <Button onClick={() => window.location.reload()}>Reload Page</Button>
        <Button variant="outline" onClick={() => router.invalidate()}>
          Retry Action
        </Button>
      </div>
    </div>
  );
}
