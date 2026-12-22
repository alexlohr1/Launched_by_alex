import { useEffect } from "react";
import { useLocation } from "react-router";
import { categories, getService } from "../serviceCatalog";
export default function PageTop() {
  const { pathname, hash, search } = useLocation();
  const service = getService(new URLSearchParams(search).get("service"));
  const anchor =
    hash === "#offer-details" && service
      ? "offer-" + service.id
      : hash === "#custom"
        ? "web"
        : hash === "#examples"
          ? "catalog"
          : hash.slice(1);
  useEffect(() => {
    // Keep category navigation visible. Individual offer links go straight to their card.
    const destination = categories.some((c) => c.id === anchor) ? "catalog" : anchor;
    const target = destination && document.getElementById(destination);
    const show = () => target.scrollIntoView({ block: "start", behavior: "instant" });
    if (!target) window.scrollTo({ top: 0, behavior: "instant" });
    else if (target.closest("[hidden]")) {
      // The first render has no fragment. Give hydration time to reveal its category.
      const frame = requestAnimationFrame(show);
      return () => cancelAnimationFrame(frame);
    } else show();
  }, [pathname, anchor]);
  return null;
}
