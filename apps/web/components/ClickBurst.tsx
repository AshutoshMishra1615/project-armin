"use client";

import { useEffect } from "react";

const COLORS = ["#f2b632", "#ff6b8b", "#fff5e0", "#c88d2b", "#ff9e3d", "#f5d374"];
const SPARK_COUNT = 7;

/**
 * Lightweight festive golden spark burst at every pointer click.
 * Uses direct DOM nodes + CSS animations (zero React re-renders, zero layout shift)
 * and automatically respects `prefers-reduced-motion`.
 */
export function ClickBurst() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const onPointerDown = (event: PointerEvent) => {
      if (
        reduced.matches ||
        event.button !== 0 ||
        document.documentElement.dataset.navbarVisible === "true"
      ) {
        return;
      }

      const host = document.createElement("span");
      host.className = "click-burst";
      host.setAttribute("aria-hidden", "true");
      host.style.left = `${event.clientX}px`;
      host.style.top = `${event.clientY}px`;

      const ring = document.createElement("span");
      ring.className = "click-burst__ring";
      host.appendChild(ring);

      for (let i = 0; i < SPARK_COUNT; i++) {
        const spark = document.createElement("span");
        spark.className = "click-burst__spark";
        const angle = (i / SPARK_COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
        const distance = 22 + Math.random() * 18;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;
        const size = 4 + Math.random() * 3.5;

        spark.style.setProperty("--dx", `${dx.toFixed(1)}px`);
        spark.style.setProperty("--dy", `${dy.toFixed(1)}px`);
        spark.style.setProperty("--spark-color", COLORS[i % COLORS.length] ?? "#f2b632");
        spark.style.setProperty("--spark-rot", `${Math.round((angle * 180) / Math.PI)}deg`);
        spark.style.width = `${size.toFixed(1)}px`;
        spark.style.height = `${size.toFixed(1)}px`;
        host.appendChild(spark);
      }

      document.body.appendChild(host);
      window.setTimeout(() => host.remove(), 580);
    };

    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return null;
}
