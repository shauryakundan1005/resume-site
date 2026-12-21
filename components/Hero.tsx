"use client";

import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { SITE_META } from "@/lib/data";
import { getGSAP } from "@/lib/gsap";
import { useViewportState } from "@/hooks/useViewport";
import Magnetic from "@/components/Magnetic";

export default function Hero() {
  const { reducedMotion, mounted } = useViewportState();
  const sectionRef = useRef<HTMLElement>(null);
  const lockupRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mounted || reducedMotion) return;
    const { gsap } = getGSAP();

    const ctx = gsap.context(() => {
      // Subtle layered parallax as user scrolls out of Hero into About
      if (lockupRef.current) {
        gsap.to(lockupRef.current, {
          y: -46,
          scale: 0.985,
          opacity: 0.18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (subRef.current) {
        gsap.to(subRef.current, {
          y: -24,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "65% top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [mounted, reducedMotion]);

  const handleScrollExplore = () => {
    const about = document.querySelector("#about");
    if (about) {
      about.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between px-6 pt-28 pb-10 md:px-16 md:pt-32 md:pb-14 lg:px-20"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-between">
        <div />

        {/* Center/Left Minimalist Editorial Lockup — leaves center portrait completely clear */}
        <div
          ref={lockupRef}
          className="my-auto max-w-[85vw] will-change-transform md:max-w-[36vw]"
        >
          <h1 className="font-editorial text-[clamp(3.6rem,8.4vw,8rem)] leading-[0.88] font-light tracking-[-0.03em] text-[#F5F5F5] uppercase">
            SHAURYA
            <br />
            <span className="italic text-[#D4D4D4]">KUNDAN.</span>
          </h1>

          <div
            ref={subRef}
            className="mt-6 border-l border-white/25 pl-4 will-change-transform md:mt-8 md:pl-5"
          >
            <p className="font-grotesk text-[11px] font-medium tracking-[0.28em] text-[#F5F5F5] uppercase md:text-xs">
              {SITE_META.role}
            </p>
            <p className="mt-1.5 font-mono-tech text-[10px] tracking-[0.22em] text-[#A3A3A3] uppercase md:text-[11px]">
              {SITE_META.tagline}
            </p>
          </div>
        </div>

        {/* Bottom Minimal Anchor */}
        <div className="flex items-end justify-between gap-4">
          <span className="font-mono-tech text-[11px] tracking-[0.26em] text-[#D4D4D4] uppercase">
            {SITE_META.location}
          </span>

          <Magnetic strength={0.28}>
            <button
              type="button"
              onClick={handleScrollExplore}
              data-cursor="SCROLL"
              className="group flex items-center gap-2.5 font-mono-tech text-[10px] tracking-[0.26em] text-[#D4D4D4] uppercase transition-colors hover:text-white md:text-[11px]"
            >
              <span>SCROLL TO EXPLORE</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1" />
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
