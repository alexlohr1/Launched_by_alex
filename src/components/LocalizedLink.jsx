import { Link as RouterLink, NavLink as RouterNavLink } from "react-router";
import { useLanguage } from "../LanguageContext";
import { getLocalePath } from "../seoConfig";

function useLocalTo(to) {
  const { language } = useLanguage();
  if (typeof to === "string") return to.startsWith("/") ? getLocalePath(to, language) : to;
  if (to && typeof to === "object" && to.pathname?.startsWith("/")) {
    return { ...to, pathname: getLocalePath(to.pathname, language) };
  }
  return to;
}

export function LocalizedLink({ to, ...props }) {
  return <RouterLink to={useLocalTo(to)} {...props} />;
}
export function LocalizedNavLink({ to, ...props }) {
  return <RouterNavLink to={useLocalTo(to)} end={to === "/" ? true : props.end} {...props} />;
}
