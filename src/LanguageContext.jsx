import { createContext, useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { getLocalePath } from "./seoConfig";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const language = pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
  const setLanguage = (nextLanguage) => {
    if (nextLanguage !== "en" && nextLanguage !== "es") return;
    const basePath = language === "es" ? pathname.slice(3) || "/" : pathname;
    navigate({ pathname: getLocalePath(basePath, nextLanguage), search, hash });
  };
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        es: language === "es",
        t: (en, es) => (language === "es" ? es : en),
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
