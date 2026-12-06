import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { httpBatchLink } from "@trpc/client";
import { renderToString } from "react-dom/server";
import superjson from "superjson";
import { Router } from "wouter";
import App from "./App";
import { loadPublicPage } from "./public-pages";
import { trpc } from "./lib/trpc";
import { SITE_URL, type PublicRoute } from "./content/public-routes";

export async function renderPublicPage(route: PublicRoute) {
  const { default: Component } = await loadPublicPage[route.id]();
  const queryClient = new QueryClient();
  const client = trpc.createClient({
    links: [httpBatchLink({
      url: SITE_URL + "/api/trpc",
      transformer: superjson,
      fetch() {
        throw new Error("Public prerender must not call the API");
      },
    })],
  });
  return renderToString(
    <trpc.Provider client={client} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        <Router ssrPath={route.path}>
          <App initialPage={{ id: route.id, Component }} />
        </Router>
      </QueryClientProvider>
    </trpc.Provider>
  );
}
