import { Route, Routes, useLocation } from "react-router";
import { useLanguage } from "./LanguageContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PageTop from "./components/PageTop";
import SEO from "./components/SEO";
import Home from "./pages/Home";
import Work, { CaseStudy } from "./pages/Work";
import Services from "./pages/Services";
import Estimate from "./pages/Estimate";
import Process from "./pages/Process";
import About from "./pages/About";
import Contact from "./pages/Contact";
import SiteGrid from "./components/SiteGrid";
import "./index.css";
import "./studio.css";

const routes = {
  "/": Home,
  "/work": Work,
  "/work/:slug": CaseStudy,
  "/services": Services,
  "/process": Process,
  "/estimate": Estimate,
  "/team": About,
  "/contact": Contact,
};
export default function App() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  return (
    <>
      <SEO />
      <PageTop />
      <SiteGrid />
      <a href="#main" className="skip">
        {t("Skip to content", "Saltar al contenido")}
      </a>
      <Navbar />
      <main id="main" key={pathname.replace(/^\/es\b/, "") || "/"}>
        <Routes>
          {["", "/es"].flatMap((prefix) =>
            Object.entries(routes).map(([path, Component]) => {
              const url = prefix && path === "/" ? prefix : prefix + path;
              return <Route key={url} path={url} element={<Component />} />;
            }),
          )}
          <Route path="*" element={<Work />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
