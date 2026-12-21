"use client";

import { useEffect, useRef, useState } from "react";
import { useViewportState } from "@/hooks/useViewport";

export default function CustomCursor() {
  const { isMobile, reducedMotion, mounted } = useViewportState();
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [cursorText, setCursorText] = useState<string>("");
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!mounted || isMobile || reducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    document.documentElement.classList.add("has-custom-cursor");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest<HTMLElement>(
        "[data-cursor], a, button, [role='button']"
      );

      if (interactive) {
        setIsHovering(true);
        const label = interactive.getAttribute("data-cursor") || "";
        setCursorText(label);
      } else {
        setIsHovering(false);
        setCursorText("");
      }
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const render = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = window.requestAnimationFrame(render);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [mounted, isMobile, reducedMotion]);

  if (!mounted || isMobile || reducedMotion) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-300 ease-out ${
            cursorText
              ? "h-16 w-16 border-white/80 bg-white/10 backdrop-blur-[2px]"
              : isHovering
                ? "h-10 w-10 border-white/70 bg-white/5"
                : "h-7 w-7 border-white/35 bg-transparent"
          }`}
        >
          {cursorText ? (
            <span className="font-mono-tech text-[9px] tracking-[0.18em] text-white uppercase">
              {cursorText}
            </span>
          ) : null}
        </div>
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[101] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white transition-opacity duration-200 ${
          isVisible && !cursorText ? "opacity-90" : "opacity-0"
        }`}
      />
    </>
  );
}
