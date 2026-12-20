import { lazy, Suspense, useEffect, type ComponentType } from "react";
import { BrowserRouter, HashRouter, MemoryRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import HomePage from "./pages/HomePage";

// Inner pages load on demand so the first page opens fast, then are fetched quietly once the browser is idle,
// so moving between pages is instant.
type PageModule = { default: ComponentType };
const loaded: Record<string, PageModule> = {};
const imports: Record<string, () => Promise<PageModule>> = {
  "/tourism-os": () => import("./pages/TourismOsPage"),
  "/solutions": () => import("./pages/SolutionsPage"),
  "/work": () => import("./pages/WorkPage"),
  "/about": () => import("./pages/AboutPage"),
  "/contact": () => import("./pages/ContactPage"),
};
const load = (path: string) => imports[path]().then((m) => (loaded[path] = m));
// Once a page's code is here, hand it to React straight away (no loading screen in between).
const page = (path: string) =>
  lazy(() => (loaded[path] ? ({ then: (res: (m: PageModule) => void) => res(loaded[path]) } as unknown as Promise<PageModule>) : load(path)));

/** Loads the code for the page being opened, so the prebuilt page is swapped for the live one without a blank flash. */
export function preloadRoute(path: string): Promise<unknown> {
  const p = path.replace(/\/$/, "") || "/";
  if (/^\/(services|guides)(\/|$)/.test(p)) return seoPages().catch(() => {});
  return imports[p] ? load(p).catch(() => {}) : Promise.resolve();
}

// Service pages and guides share one module.
const seoPages = () => import("./pages/SeoPages");
const ServiceDetailPage = lazy(() => seoPages().then((m) => ({ default: m.ServiceDetailPage })));
const GuideDetailPage = lazy(() => seoPages().then((m) => ({ default: m.GuideDetailPage })));
const ServicesHubPage = lazy(() => seoPages().then((m) => ({ default: m.ServicesHubPage })));
const GuidesHubPage = lazy(() => seoPages().then((m) => ({ default: m.GuidesHubPage })));

const TourismOsPage = page("/tourism-os");
const SolutionsPage = page("/solutions");
const WorkPage = page("/work");
const AboutPage = page("/about");
const ContactPage = page("/contact");

function usePrefetchPages() {
  useEffect(() => {
    // Skip on data-saver or very slow connections.
    const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (c?.saveData || /2g/.test(c?.effectiveType ?? "")) return;
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 2500));
    const id = idle(() => Object.keys(imports).forEach((p) => void load(p).catch(() => {})));
    return () => (window.cancelIdleCallback ?? clearTimeout)(id as number);
  }, []);
}
const DesignSystemPage = lazy(() => import("./pages/DesignSystemPage"));
const PrivacyPage = lazy(() => import("./pages/PrivacyPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

// npm run build          -> clean URLs (/work), for a real web host
// npm run build:static   -> #/work URLs, opens from any folder or plain file host
// npm run build:preview  -> routes kept in memory, for previews inside a frame
const MODE = import.meta.env.VITE_ROUTER;
const Router = MODE === "hash" ? HashRouter : MODE === "memory" ? MemoryRouter : BrowserRouter;

export default function App() {
  usePrefetchPages();
  return (
    <Router>
      <Suspense fallback={<div className="page-loading" aria-hidden="true" />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="tourism-os" element={<TourismOsPage />} />
            <Route path="solutions" element={<SolutionsPage />} />
            <Route path="work" element={<WorkPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="design-system" element={<DesignSystemPage />} />
            <Route path="privacy" element={<PrivacyPage />} />
            <Route path="services" element={<ServicesHubPage />} />
            <Route path="services/:slug" element={<ServiceDetailPage />} />
            <Route path="guides" element={<GuidesHubPage />} />
            <Route path="guides/:slug" element={<GuideDetailPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}
