import { useEffect } from "react";
import { useLocation } from "react-router";

function PageTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const section = hash && document.getElementById(hash.slice(1));
    if (section) section.scrollIntoView({ block: "start", behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

export default PageTop;
