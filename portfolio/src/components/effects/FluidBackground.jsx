import { useEffect, useRef, useState } from "react";
import { midnightBlue } from "../../data/portfolioThemes";
import FluidSimulation from "./fluid/FluidSimulation";

export default function FluidBackground() {
  const canvasRef = useRef(null);
  const layerRef = useRef(null);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sim = new FluidSimulation(canvas, { reducedMotion });

    if (!sim.supported) {
      document.documentElement.dataset.fluid = "fallback";
      setSupported(false);
      return () => {
        delete document.documentElement.dataset.fluid;
      };
    }

    document.documentElement.dataset.fluid = "webgl";

    let previous = null;
    let lastPointer = 0;
    let touchDown = null;
    let resizeTimer = 0;

    const updateOpacity = () => {
      if (!layerRef.current) return;
      const compact = window.innerWidth < 720;
      const opacity = midnightBlue.fluid.opacity;
      const base = compact ? opacity.mobile : opacity.desktop;
      const minimum = compact ? opacity.minMobile : opacity.minDesktop;
      const fade = Math.max(
        minimum,
        base - (window.scrollY / (window.innerHeight * 1.15)) * (base - minimum)
      );
      layerRef.current.style.opacity = fade.toFixed(3);
    };

    const onPointerMove = (event) => {
      if (reducedMotion) return;

      const x = event.clientX / window.innerWidth;
      const y = 1 - event.clientY / window.innerHeight;

      if (!previous) {
        previous = { x, y };
        return;
      }

      let dx = (x - previous.x) * 2800;
      let dy = (y - previous.y) * 2800;
      previous = { x, y };

      if (!Number.isFinite(dx) || !Number.isFinite(dy)) return;

      const magnitude = Math.hypot(dx, dy);
      if (magnitude < 0.5) return;
      if (magnitude > 320) {
        const scale = 320 / magnitude;
        dx *= scale;
        dy *= scale;
      }

      const now = performance.now();
      if (now - lastPointer < 34) return;
      lastPointer = now;

      sim.pointerSplat(x, y, dx, dy);
    };

    const onPointerDown = (event) => {
      if (reducedMotion) return;
      const x = event.clientX / window.innerWidth;
      const y = 1 - event.clientY / window.innerHeight;

      if (event.pointerType === "mouse") {
        sim.burst(x, y);
      } else {
        touchDown = {
          x: event.clientX,
          y: event.clientY,
          time: performance.now(),
          id: event.pointerId,
        };
      }
    };

    const onPointerUp = (event) => {
      if (reducedMotion || !touchDown || event.pointerId !== touchDown.id) return;

      const distance = Math.hypot(event.clientX - touchDown.x, event.clientY - touchDown.y);
      const elapsed = performance.now() - touchDown.time;
      touchDown = null;

      if (distance < 14 && elapsed < 650) {
        sim.burst(
          event.clientX / window.innerWidth,
          1 - event.clientY / window.innerHeight
        );
      }
    };

    const resetPointer = () => {
      previous = null;
    };

    const onVisibility = () => sim.setPaused(document.hidden);

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        sim.resize();
        updateOpacity();
      }, 160);
    };

    const onContextLost = (event) => {
      event.preventDefault();
      sim.stop();
      document.documentElement.dataset.fluid = "fallback";
      setSupported(false);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", resetPointer, { passive: true });
    window.addEventListener("blur", resetPointer);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", updateOpacity, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    canvas.addEventListener("webglcontextlost", onContextLost);

    updateOpacity();

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", resetPointer);
      window.removeEventListener("blur", resetPointer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", updateOpacity);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      delete document.documentElement.dataset.fluid;
      sim.dispose();
    };
  }, []);

  return (
    <div className="fluid-layer" ref={layerRef} aria-hidden="true">
      {supported ? (
        <canvas ref={canvasRef} className="fluid-canvas" />
      ) : (
        <div className="fluid-fallback" />
      )}
    </div>
  );
}
