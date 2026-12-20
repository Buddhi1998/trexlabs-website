/**
 * Build-time rendering: turns each page into static HTML (scripts/prerender.mjs writes the files).
 * Search engines and AI crawlers that don't run JavaScript then read the full page, not an empty shell.
 * Pages are imported directly here (in the browser they still load on demand).
 */
import { Suspense } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import HomePage from "./pages/HomePage";
import TourismOsPage from "./pages/TourismOsPage";
import SolutionsPage from "./pages/SolutionsPage";
import WorkPage from "./pages/WorkPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import DesignSystemPage from "./pages/DesignSystemPage";
import PrivacyPage from "./pages/PrivacyPage";
import NotFound from "./pages/NotFound";
import { GuideDetailPage, GuidesHubPage, ServiceDetailPage, ServicesHubPage } from "./pages/SeoPages";

export { headHtml, ROUTE_META } from "./lib/seo";
export { SERVICES_PAGES, GUIDES } from "./data/seoPages";

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      {/* Same loading boundary as App.tsx, so the browser can attach to this HTML exactly. */}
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
    </StaticRouter>,
  );
}
