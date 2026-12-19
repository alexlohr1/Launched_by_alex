import { useEffect } from "react";
import { useLocation } from "react-router";

function PageTop() {
  const { pathname, hash, search } = useLocation();
  // Maintain direct links from the original sample gallery and service list.
  const sampleOnly = !hash && pathname.endsWith("/services") && new URLSearchParams(search).has("sample") && !new URLSearchParams(search).has("service");
  const sectionId = sampleOnly ? "examples"
    : hash === "#custom" || hash === "#hosting" || (hash.startsWith("#offer-") && hash !== "#offer-details") ? "catalog"
    : hash.slice(1);

  useEffect(() => {
    const section = sectionId && document.getElementById(sectionId);
    if (section) section.scrollIntoView({ block: "start", behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, sectionId]);

  return null;
}

export default PageTop;
