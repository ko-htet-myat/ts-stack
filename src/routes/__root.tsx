import {
  createRootRouteWithContext,
  Outlet,
  Link,
} from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { GlobalErrorComponent } from "@/components/global-error-component";
import type { AuthState } from "@/store/use-auth-store";

// Define the context type that the router expects (from main.tsx)
interface MyRouterContext {
  auth: AuthState;
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: () => (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      {/* Global Navigation Bar */}
      <nav className="flex items-center gap-4 p-4 border-b bg-card">
        <Link to="/" className="font-medium [&.active]:text-blue-500">
          Dashboard
        </Link>
        <Link to="/portfolio" className="font-medium [&.active]:text-blue-500">
          Portfolio
        </Link>
      </nav>

      {/* Main Content Area */}
      <main className="p-6">
        <Outlet />
      </main>
      <ReactQueryDevtools buttonPosition="bottom-right" />
    </div>
  ),
  errorComponent: ({ error }) => <GlobalErrorComponent error={error} />,
  pendingComponent: () => (
    <div className="flex h-screen items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
    </div>
  ),
});
