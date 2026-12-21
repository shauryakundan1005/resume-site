"use client";

import { useEffect, useRef, useState } from "react";
import { EXPERTISE } from "@/lib/data";
import { getGSAP } from "@/lib/gsap";
import { useViewportState } from "@/hooks/useViewport";

const GHOST_STREAM = [
  "JAVA",
  "TYPESCRIPT",
  "NEXT.JS",
  "NODE.JS",
  "MONGODB",
  "DOCKER",
  "SOCKET.IO",
  "PYTHON",
  "JWT & RBAC",
  "AI / ML",
];

export default function Expertise() {
  const { reducedMotion, mounted } = useViewportState();
  const sectionRef = useRef<HTMLElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const streamRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);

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

      if (stageRef.current) {
        gsap.fromTo(
          stageRef.current,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: stageRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      if (streamRef.current) {
        gsap.fromTo(
          streamRef.current,
          { xPercent: 0 },
          {
            xPercent: -10,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [mounted, reducedMotion]);

  const activeCategory = EXPERTISE[activeIdx];

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="relative overflow-hidden py-32 md:py-48"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-16 lg:px-20">
        {/* Top Section Index */}
        <div className="relative mb-16 flex items-baseline justify-between pt-5 md:mb-24">
          <div
            ref={ruleRef}
            className="absolute inset-x-0 top-0 h-[1px] origin-left bg-white/15 will-change-transform"
          />
          <span className="font-mono-tech text-[11px] tracking-[0.28em] text-[#A3A3A3] uppercase">
            04 — EXPERTISE
          </span>
          <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[#737373] uppercase">
            {activeCategory.index} / 0{EXPERTISE.length}
          </span>
        </div>

        {/* Interactive Typographic Exhibition: Selector + Oversized Editorial Display */}
        <div
          ref={stageRef}
          className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left 4 Columns: Sculptural Discipline Selector */}
          <div className="flex flex-col gap-3 lg:col-span-4 lg:border-r lg:border-white/10 lg:pr-10">
            <span className="mb-3 font-mono-tech text-[9px] tracking-[0.28em] text-[#666666] uppercase">
              SELECT DISCIPLINE
            </span>

            {EXPERTISE.map((cat, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={cat.index}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  data-cursor="SELECT"
                  className="group flex items-baseline justify-between py-2.5 text-left transition-all duration-300 focus:outline-none"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono-tech text-[10px] tracking-[0.24em] transition-colors ${
                        isSelected ? "text-[#F5F5F5]" : "text-[#555555]"
                      }`}
                    >
                      {cat.index}
                    </span>
                    <span
                      className={`font-editorial text-2xl tracking-tight uppercase transition-all duration-500 sm:text-3xl ${
                        isSelected
                          ? "translate-x-2 italic text-[#FFFFFF]"
                          : "text-white/30 group-hover:translate-x-1 group-hover:text-white/65"
                      }`}
                    >
                      {cat.title}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`h-[1px] bg-[#F5F5F5] transition-all duration-500 ${
                      isSelected ? "w-8 opacity-100" : "w-0 opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right 8 Columns: Refined Typographic Skill Index */}
          <div
            key={activeCategory.index}
            className="flex flex-col justify-between lg:col-span-8 lg:pl-6"
          >
            <div className="flex items-center gap-3 font-mono-tech text-[10px] tracking-[0.26em] text-[#8A8A8A] uppercase">
              <span className="text-[#F5F5F5]">{activeCategory.subtitle}</span>
              <span className="h-[1px] w-6 bg-white/25" />
              <span>{activeCategory.skills.length} CAPABILITIES</span>
            </div>

            {/* Clean 2-Column Editorial Index in Space Grotesk */}
            <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-1 sm:grid-cols-2 md:mt-10">
              {activeCategory.skills.map((skill, sIdx) => (
                <div
                  key={skill}
                  className="group flex items-baseline justify-between border-b border-white/12 py-4 transition-colors duration-300 hover:border-white/40"
                >
                  <span className="font-grotesk text-lg font-light tracking-[0.015em] text-[#EAEAEA] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-white md:text-xl">
                    {skill}
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#5E5E5E] transition-colors group-hover:text-[#A3A3A3]">
                    {String(sIdx + 1).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>

            {/* Architectural Practice Note */}
            <div className="mt-10 max-w-2xl pt-4 md:mt-12">
              <p className="font-grotesk text-sm leading-[1.85] font-light text-[#B8B8B8] md:text-[15px]">
                {activeCategory.statement}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Whisper-quiet outline ghost typography stream for kinetic depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none mt-24 overflow-hidden border-y border-white/[0.07] py-6 select-none md:mt-32 md:py-8"
      >
        <div ref={streamRef} className="will-change-transform">
          <div className="animate-marquee-left flex w-max items-center whitespace-nowrap">
            {[...GHOST_STREAM, ...GHOST_STREAM, ...GHOST_STREAM].map(
              (item, idx) => (
                <span
                  key={`ghost-${idx}`}
                  className="mx-7 font-editorial text-4xl font-normal tracking-tight text-transparent uppercase md:mx-12 md:text-6xl"
                  style={{
                    WebkitTextStroke: "1px rgba(255,255,255,0.16)",
                  }}
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
