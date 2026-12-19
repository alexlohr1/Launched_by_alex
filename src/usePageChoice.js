import { useSyncExternalStore } from "react";
import { useLocation, useNavigate } from "react-router";

// The static build has no query string. React Router supplies changes after hydration.
const subscribe = () => () => {};
const staticSearch = () => "";

export function usePageChoice(key) {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const current = useSyncExternalStore(subscribe, () => search, staticSearch);
  const params = new URLSearchParams(current);
  const choose = value => {
    params.set(key, value);
    navigate({ pathname, search: params.toString(), hash }, { replace: true });
  };
  return [params.get(key) || "", choose];
}
