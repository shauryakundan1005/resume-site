"use client";

import { useEffect, useRef, useState } from "react";
import { EXPERTISE } from "@/lib/data";
import { getGSAP } from "@/lib/gsap";
import { useViewportState } from "@/hooks/useViewport";

export default function Expertise() {
  const { reducedMotion, mounted } = useViewportState();
  const sectionRef = useRef<HTMLElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);

  useEffect(() => {
    if (!mounted || reducedMotion) return;
    const { gsap } = getGSAP();

    const ctx = gsap.context(() => {
      if (ruleRef.current) {
        gsap.fromTo(
          ruleRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      const items = gsap.utils.toArray<HTMLElement>(".expertise-item");
      gsap.fromTo(
        items,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [mounted, reducedMotion]);

  return (
    <section id="expertise" ref={sectionRef} className="relative py-32 md:py-48">
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-16 lg:px-20">
        <div className="relative mb-16 pt-5 md:mb-24">
          <div
            ref={ruleRef}
            className="absolute inset-x-0 top-0 h-[1px] origin-left bg-white/15 will-change-transform"
          />
          <span className="font-mono-tech text-[11px] tracking-[0.28em] text-[#A3A3A3] uppercase">
            04 — EXPERTISE
          </span>
        </div>

        <div className="grid grid-cols-1 gap-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {EXPERTISE.map((cat) => {
            const isDimmed = hoveredIndex !== null && hoveredIndex !== cat.index;
            return (
              <div
                key={cat.index}
                onMouseEnter={() => setHoveredIndex(cat.index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`expertise-item border-l border-white/15 pl-6 transition-all duration-500 hover:border-white/60 md:pl-7 ${
                  isDimmed ? "opacity-45" : "opacity-100"
                }`}
              >
                <span className="font-mono-tech text-[10px] tracking-[0.26em] text-[#8A8A8A] uppercase">
                  {cat.index} / {cat.title}
                </span>

                <ul className="mt-7 space-y-3.5">
                  {cat.skills.map((skill) => (
                    <li
                      key={skill}
                      className="font-editorial text-2xl font-light tracking-tight text-[#F5F5F5] md:text-3xl"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
