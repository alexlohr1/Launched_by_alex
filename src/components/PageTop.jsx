import { useEffect } from "react";
import { useLocation } from "react-router";
import { getService } from "../serviceCatalog";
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
    const target = anchor && document.getElementById(anchor);
    if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, anchor]);
  return null;
}
