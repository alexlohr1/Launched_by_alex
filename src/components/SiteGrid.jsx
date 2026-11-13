import { useEffect, useRef } from "react";

/**
 * Site-wide canvas grid. Grid points are pulled *in* toward the pointer,
 * creating a gentle pressed-in indentation. No layout shifts or pointer capture.
 * The renderer idles as soon as the lens settles.
 */
export default function SiteGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return undefined;

    const hover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const gridSize = 74;
    const radius = 195;
    const radiusSquared = radius * radius;
    const displacement = 24;
    let width = 0;
    let height = 0;
    let pointerX = -1000;
    let pointerY = -1000;
    let targetX = -1000;
    let targetY = -1000;
    let strength = 0;
    let targetStrength = 0;
    let raf = 0;
    let lastFrame = 0;

    const canInteract = () => hover.matches && !reduced.matches;
    const warp = (x, y) => {
      if (strength < 0.002) return [x, y];
      const dx = x - pointerX;
      const dy = y - pointerY;
      const distSquared = dx * dx + dy * dy;
      if (distSquared >= radiusSquared || distSquared < 0.0001) return [x, y];
      const dist = Math.sqrt(distSquared);
      const normalized = dist / radius;
      // Smooth at both the cursor center and lens edge; no sharp vertex jumps.
      // The 6.75 factor keeps maximum displacement close to the previous 25px.
      const falloff = 6.75 * normalized * (1 - normalized) ** 2;
      const pull = displacement * strength * falloff;
      return [x - (dx / dist) * pull, y - (dy / dist) * pull];
    };

    const drawLines = () => {
      const step = 5;
      ctx.beginPath();
      for (let x = gridSize / 2; x < width + gridSize; x += gridSize) {
        for (let y = 0; y <= height + step; y += step) {
          const p = warp(x, y);
          if (y === 0) ctx.moveTo(p[0], p[1]);
          else ctx.lineTo(p[0], p[1]);
        }
      }
      for (let y = gridSize / 2; y < height + gridSize; y += gridSize) {
        for (let x = 0; x <= width + step; x += step) {
          const p = warp(x, y);
          if (x === 0) ctx.moveTo(p[0], p[1]);
          else ctx.lineTo(p[0], p[1]);
        }
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = "rgba(236, 231, 227, 0.11495)";
      drawLines();
      ctx.stroke();

      if (strength > 0.005) {
        const glow = ctx.createRadialGradient(pointerX, pointerY, 8, pointerX, pointerY, radius * 1.13);
        glow.addColorStop(0, `rgba(230, 198, 179, ${0.035 * strength})`);
        glow.addColorStop(0.3, `rgba(255, 149, 92, ${0.18 * strength})`);
        glow.addColorStop(0.65, `rgba(255, 165, 120, ${0.13 * strength})`);
        glow.addColorStop(1, "rgba(255, 148, 88, 0)");
        ctx.strokeStyle = glow;
        ctx.lineWidth = 1.15;
        drawLines();
        ctx.stroke();
      }
    };

    const animate = (time) => {
      raf = 0;
      if (time - lastFrame < 16) {
        raf = requestAnimationFrame(animate);
        return;
      }
      lastFrame = time;
      pointerX += (targetX - pointerX) * 0.22;
      pointerY += (targetY - pointerY) * 0.22;
      strength += (targetStrength - strength) * 0.13;
      if (strength < 0.002 && targetStrength === 0) strength = 0;
      render();
      const moving = Math.abs(pointerX - targetX) + Math.abs(pointerY - targetY) > 0.6;
      if ((moving && strength > 0.001) || Math.abs(strength - targetStrength) > 0.003) {
        raf = requestAnimationFrame(animate);
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(animate);
    };
    const onMove = (event) => {
      if (!canInteract()) return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (strength === 0) {
        pointerX = targetX;
        pointerY = targetY;
      }
      targetStrength = 1;
      schedule();
    };
    const onLeave = () => { targetStrength = 0; schedule(); };
    const onPointerOut = (event) => { if (!event.relatedTarget) onLeave(); };
    const onPreference = () => { targetStrength = 0; strength = 0; render(); };
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.ceil(width * dpr);
      canvas.height = Math.ceil(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render();
      document.documentElement.classList.add("grid-ready");
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onPointerOut);
    window.addEventListener("blur", onLeave);
    hover.addEventListener("change", onPreference);
    reduced.addEventListener("change", onPreference);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("pointerout", onPointerOut);
      hover.removeEventListener("change", onPreference);
      reduced.removeEventListener("change", onPreference);
      document.documentElement.classList.remove("grid-ready");
    };
  }, []);

  return <canvas ref={canvasRef} className="site-gravity-grid" aria-hidden="true" />;
}
