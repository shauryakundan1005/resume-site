"use client";

import { useEffect, useRef } from "react";
import { getGSAP } from "@/lib/gsap";

interface ScrollVideoProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

const TOTAL_FRAMES = 200;

function frameUrl(index: number): string {
  const clamped = Math.min(TOTAL_FRAMES - 1, Math.max(0, index));
  return `/frames/frame_${String(clamped).padStart(3, "0")}.webp`;
}

/**
 * Progressive order: frame 0 first, then coarse stride -> fine stride
 * so scrolling anywhere in the first 300ms already has sharp nearby frames.
 */
function buildProgressiveLoadOrder(total: number): number[] {
  const order: number[] = [];
  const seen = new Set<number>();
  const add = (idx: number) => {
    if (idx >= 0 && idx < total && !seen.has(idx)) {
      seen.add(idx);
      order.push(idx);
    }
  };

  add(0);
  add(Math.floor(total * 0.42)); // static reduced-motion hero frame
  for (const step of [16, 8, 4, 2, 1]) {
    for (let i = 0; i < total; i += step) {
      add(i);
    }
  }
  return order;
}

export default function ScrollVideo({
  scrollProgressRef,
  reducedMotion,
}: ScrollVideoProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const lastDrawnIndexRef = useRef<number>(-1);
  const smoothedFrameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let cancelled = false;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.floor(window.innerWidth * dpr);
      const h = Math.floor(window.innerHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        lastDrawnIndexRef.current = -1; // Force redraw on resize
      }
    };

    const findBestLoadedFrame = (targetIdx: number): HTMLImageElement | null => {
      const frames = framesRef.current;
      if (frames[targetIdx]) return frames[targetIdx];
      // Fall back to closest loaded frame while remaining frames finish decoding
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        if (targetIdx - offset >= 0 && frames[targetIdx - offset]) {
          return frames[targetIdx - offset];
        }
        if (targetIdx + offset < TOTAL_FRAMES && frames[targetIdx + offset]) {
          return frames[targetIdx + offset];
        }
      }
      return null;
    };

    const drawFrame = (index: number) => {
      const img = findBestLoadedFrame(index);
      if (!img) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth || 1280;
      const ih = img.naturalHeight || 720;

      // Exact object-fit: cover centered math
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;

      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
      lastDrawnIndexRef.current = index;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Progressive concurrent loader
    const loadOrder = buildProgressiveLoadOrder(TOTAL_FRAMES);
    let cursor = 0;
    const CONCURRENCY = 8;

    const loadNext = () => {
      if (cancelled || cursor >= loadOrder.length) return;
      const idx = loadOrder[cursor++];
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (cancelled) return;
        framesRef.current[idx] = img;
        if (idx === 0 && lastDrawnIndexRef.current === -1 && !reducedMotion) {
          drawFrame(0);
        }
        if (
          reducedMotion &&
          idx === Math.floor(TOTAL_FRAMES * 0.42) &&
          lastDrawnIndexRef.current === -1
        ) {
          drawFrame(idx);
        }
        loadNext();
      };
      img.onerror = () => {
        if (!cancelled) loadNext();
      };
      img.src = frameUrl(idx);
    };

    for (let i = 0; i < CONCURRENCY; i++) {
      loadNext();
    }

    const { gsap } = getGSAP();

    const onTick = () => {
      const progress = Math.min(1, Math.max(0, scrollProgressRef.current));

      // Gently deepen backdrop scrim past Hero so typography across sections stays effortless to read
      if (scrimRef.current) {
        const extraDim = progress > 0.1 ? Math.min(0.56, (progress - 0.1) * 1.45) : 0;
        scrimRef.current.style.opacity = extraDim.toFixed(3);
      }

      if (reducedMotion) return;

      const targetFrame = progress * (TOTAL_FRAMES - 1);
      const delta = targetFrame - smoothedFrameRef.current;

      if (Math.abs(delta) < 0.04) {
        smoothedFrameRef.current = targetFrame;
      } else {
        smoothedFrameRef.current += delta * 0.24;
      }

      const frameIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(smoothedFrameRef.current))
      );

      if (frameIdx !== lastDrawnIndexRef.current) {
        drawFrame(frameIdx);
      }
    };

    gsap.ticker.add(onTick);

    return () => {
      cancelled = true;
      gsap.ticker.remove(onTick);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [scrollProgressRef, reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]"
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full block"
      />

      {/* Center-clear vignette preserving Shaurya's face while grounding the edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 56% 68% at 50% 44%, rgba(5,5,5,0) 22%, rgba(5,5,5,0.48) 74%, rgba(5,5,5,0.9) 100%)",
        }}
      />

      {/* Subtle left & bottom legibility scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(5,5,5,0.62) 0%, rgba(5,5,5,0.18) 48%, rgba(5,5,5,0.38) 100%)",
        }}
      />

      {/* Adaptive scroll veil for lower editorial chapters */}
      <div
        ref={scrimRef}
        className="absolute inset-0 bg-[#050505] opacity-0"
      />
    </div>
  );
}
