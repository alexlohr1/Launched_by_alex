import { useSyncExternalStore } from "react";
import { useLocation, useNavigate } from "react-router";

// During static rendering and hydration the server has no query or fragment.
const subscribe = () => () => {};
const staticLocation = () => "";

export function usePageChoices() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const query = useSyncExternalStore(subscribe, () => search, staticLocation);
  const anchor = useSyncExternalStore(subscribe, () => hash, staticLocation);
  const params = new URLSearchParams(query);
  const update = (changes, nextHash = hash) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    navigate({ pathname, search: next.toString(), hash: nextHash }, { replace: true });
  };
  return { params, anchor, update };
}
