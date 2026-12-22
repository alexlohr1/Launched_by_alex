import { useState, useRef, useEffect, useEffectEvent } from "react";
import { useLanguage } from "../LanguageContext";

// The clock only runs for a visible showcase. Starting a new frame (including
// a manual step) gives the visitor the full interval before the next change.
export function useRotation(advance, frame, delay = 2800) {
  const root = useRef(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(null);
  const [pointer, setPointer] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const enabled = !(paused ?? reduced);
  const running = enabled && visible && !pointer && !keyboard;
  const tick = useEffectEvent(() => advance?.());

  useEffect(() => {
    const node = root.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => {
      setReduced(motion.matches);
      setPaused(null);
    };
    preference();
    let intersects = !window.IntersectionObserver;
    const sync = () => setVisible(intersects && !document.hidden);
    const observer =
      window.IntersectionObserver &&
      new IntersectionObserver(([entry]) => {
        intersects = entry.isIntersecting;
        sync();
      });
    observer?.observe(node);
    sync();
    motion.addEventListener("change", preference);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const timed = !!advance;
  useEffect(() => {
    if (!running || !timed) return;
    const id = window.setTimeout(tick, delay);
    return () => window.clearTimeout(id);
  }, [frame, delay, running, timed]);

  const resume = () => {
    setPointer(false);
    setKeyboard(false);
    setPaused(false);
  };
  const bind = {
    ref: root,
    "data-running": running,
    "data-opt-in": paused === false,
    onPointerMove: (e) => {
      if (e.pointerType === "mouse") setPointer(!!e.target.closest("[data-hold]"));
    },
    onPointerDown: (e) => {
      if (e.pointerType !== "mouse") setPointer(true);
    },
    onPointerUp: (e) => {
      if (e.pointerType !== "mouse") setPointer(false);
    },
    onPointerCancel: () => setPointer(false),
    onPointerLeave: () => setPointer(false),
    onFocus: (e) => setKeyboard(e.target.matches(":focus-visible") && !e.target.closest(".rotation")),
    onBlur: () => setKeyboard(false),
  };
  return {
    bind,
    enabled,
    running,
    reduced,
    resume,
    toggle: () => (enabled ? setPaused(true) : resume()),
  };
}

export function RotationToggle({ rotation }) {
  const { t } = useLanguage();
  const label = rotation.enabled
    ? t("Pause slideshow", "Pausar presentación")
    : t("Play slideshow", "Reproducir presentación");
  return (
    <button
      type="button"
      className="rotation"
      aria-label={label}
      title={label}
      onClick={rotation.toggle}
    >
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="currentColor">
        <path d={rotation.enabled ? "M5 4h3.5v12H5zM11.5 4H15v12h-3.5z" : "M5 3 17 10 5 17Z"} />
      </svg>
    </button>
  );
}
