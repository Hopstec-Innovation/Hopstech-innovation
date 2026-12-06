import { lazy, Suspense, type ComponentType } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Redirect, Route, Switch, useLocation } from "wouter";
import AnalyticsScript from "./components/AnalyticsScript";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ScrollProgress } from "./components/animations/ScrollProgress";
import { useAuth } from "./hooks/useAuth";
import { FullScreenLoader } from "./components/ui/loading-spinner";
import { getClientPortalLoginPath } from "./const";
import { dashboardPathForRole } from "@shared/roles";
import { matchPublicRoute, type PublicPageId } from "./content/public-routes";
import { lazyPublicPages } from "./public-pages";
import { PublicLocaleProvider } from "./content/i18n";

const ClientPortalPage = lazy(() => import("./pages/ClientPortalPage"));
const AuthVerifyPage = lazy(() => import("./pages/AuthVerifyPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const ClientProjectDetailPage = lazy(() => import("./pages/ClientProjectDetailPage"));
const MessagesPage = lazy(() => import("./pages/MessagesPage"));
const InvoicesPage = lazy(() => import("./pages/InvoicesPage"));
const SupportPage = lazy(() => import("./pages/SupportPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));
const InternalEngagementsPage = lazy(() => import("./pages/InternalEngagementsPage"));
const InternalIntakePage = lazy(() => import("./pages/InternalIntakePage"));
const InternalProjectPage = lazy(() => import("./pages/InternalProjectPage"));
const InternalTeamPage = lazy(() => import("./pages/InternalTeamPage"));
const InternalInboxPage = lazy(() => import("./pages/InternalInboxPage"));
const InternalStaffLoginPage = lazy(() => import("./pages/InternalStaffLoginPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

function RouteLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-center text-slate-400">
      Loading page...
    </div>
  );
}

function DashboardRedirect() {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return <FullScreenLoader message="Opening your dashboard..." />;
  }
  if (!isAuthenticated) {
    return <Redirect to={getClientPortalLoginPath()} />;
  }
  return (
    <Redirect to={user?.dashboardPath || dashboardPathForRole(user?.role)} />
  );
}

type InitialPage = { id: PublicPageId; Component: ComponentType };

function Router({ initialPage }: { initialPage?: InitialPage }) {
  const [path] = useLocation();
  const route = matchPublicRoute(path);
  if (route) {
    const Page = initialPage?.id === route.id ? initialPage.Component : lazyPublicPages[route.id];
    return (
      <PublicLocaleProvider route={route}>
        <Page />
      </PublicLocaleProvider>
    );
  }

  return (
    <Switch>
      <Route path={"/portfolio"}>{() => <Redirect to="/" />}</Route>
      <Route path={"/portfolio/:slug"}>{() => <Redirect to="/" />}</Route>
      <Route path={"/dashboard"}>{() => <DashboardRedirect />}</Route>
      <Route path={"/client-portal/projects/:id"}>{() => <ClientProjectDetailPage />}</Route>
      <Route path={"/client-portal/projects"}>{() => <ProjectsPage />}</Route>
      <Route path={"/client-portal/messages"}>{() => <MessagesPage />}</Route>
      <Route path={"/client-portal/invoices"}>{() => <InvoicesPage />}</Route>
      <Route path={"/client-portal/support"}>{() => <SupportPage />}</Route>
      <Route path={"/client-portal/profile"}>{() => <ProfilePage />}</Route>
      <Route path={"/client-portal/analytics"}>{() => <AnalyticsPage />}</Route>
      <Route path={"/client-portal"}>{() => <ClientPortalPage />}</Route>
      <Route path={"/internal/login"}>{() => <InternalStaffLoginPage />}</Route>
      <Route path={"/internal/intake"}>{() => <InternalIntakePage />}</Route>
      <Route path={"/internal/inbox"}>{() => <InternalInboxPage />}</Route>
      <Route path={"/internal/team"}>{() => <InternalTeamPage />}</Route>
      <Route path={"/internal/projects/:id"}>{() => <InternalProjectPage />}</Route>
      <Route path={"/internal"}>{() => <InternalEngagementsPage />}</Route>
      <Route path={"/auth/verify"}>{() => <AuthVerifyPage />}</Route>
      <Route path={"/404"}>{() => <NotFound />}</Route>
      <Route>{() => <NotFound />}</Route>
    </Switch>
  );
}

function App({ initialPage }: { initialPage?: InitialPage }) {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
        <TooltipProvider>
          <ScrollProgress />
          <AnalyticsScript />
          <Toaster />
          <Suspense fallback={<RouteLoader />}>
            <Router initialPage={initialPage} />
          </Suspense>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
