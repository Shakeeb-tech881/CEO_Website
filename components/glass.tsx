"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type Map = { url: string; w: number; h: number; scale: number };

// Only Chromium can run an SVG filter on the backdrop. Other browsers claim
// support but draw nothing, so they keep the frosted style from globals.css.
const canRefract = () =>
  "userAgentData" in navigator &&
  !matchMedia("(prefers-reduced-transparency: reduce)").matches;

/** Encodes, per pixel, how far a curved glass edge bends the light behind it. */
function drawMap(w: number, h: number, radius: number): Map | null {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const img = ctx.createImageData(w, h);
  const r = Math.min(radius, w / 2, h / 2);
  const bezel = Math.min(18, h / 2);
  const bend = 22;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = x + 0.5 - w / 2;
      const dy = y + 0.5 - h / 2;
      const qx = Math.abs(dx) - (w / 2 - r);
      const qy = Math.abs(dy) - (h / 2 - r);
      const corner = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
      const depth = r - corner - Math.min(Math.max(qx, qy), 0);
      let nx = 0;
      let ny = 0;
      if (corner > 0) {
        nx = (Math.max(qx, 0) / corner) * Math.sign(dx);
        ny = (Math.max(qy, 0) / corner) * Math.sign(dy);
      } else if (qx > qy) nx = Math.sign(dx);
      else ny = Math.sign(dy);
      const edge = Math.min(1, Math.max(0, 1 - depth / bezel)) ** 2 * bend;
      const i = (y * w + x) * 4;
      img.data[i] = 128 - ((nx * edge) / bend) * 127;
      img.data[i + 1] = 128 - ((ny * edge) / bend) * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return { url: canvas.toDataURL(), w, h, scale: bend * 2 };
}

export function Glass({
  children,
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const id = `glass-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [map, setMap] = useState<Map | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canRefract()) return;
    const observer = new ResizeObserver(() => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (w && h) setMap(drawMap(w, h, parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`glass ${className}`}
      style={map ? { backdropFilter: `blur(6px) url(#${id}) saturate(1.5)` } : undefined}
    >
      {map && (
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <filter id={id} filterUnits="userSpaceOnUse" x="0" y="0" width={map.w} height={map.h} colorInterpolationFilters="sRGB">
            <feImage href={map.url} x="0" y="0" width={map.w} height={map.h} preserveAspectRatio="none" result="map" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={map.scale} xChannelSelector="R" yChannelSelector="G" />
            <feGaussianBlur stdDeviation={0.4} />
          </filter>
        </svg>
      )}
      {children}
    </div>
  );
}
