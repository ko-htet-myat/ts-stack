import {
  createRootRouteWithContext,
  Outlet,
  Link,
} from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { GlobalErrorComponent } from "@/components/common/global-error-component";
import type { AuthState } from "@/store/use-auth-store";

// Define the context type that the router expects (from main.tsx)
interface MyRouterContext {
  auth: AuthState;
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: () => (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <Outlet />
      <ReactQueryDevtools buttonPosition="bottom-right" />
    </div>
  ),
  errorComponent: ({ error }) => <GlobalErrorComponent error={error} />,
});
