"use client";

import { useEffect, useRef, useState } from "react";
import { EDUCATION, EXPERIENCE } from "@/lib/data";
import { getGSAP } from "@/lib/gsap";
import { useViewportState } from "@/hooks/useViewport";

const ENGINEERING_PILLARS = [
  {
    code: "01",
    label: "MERN ARCHITECTURE",
    detail:
      "Built modular Node.js & Express.js RESTful APIs for course, document, and multimedia management.",
  },
  {
    code: "02",
    label: "JWT & RBAC",
    detail:
      "Implemented JWT authentication, Role-Based Access Control, and multi-stage content approval workflows.",
  },
  {
    code: "03",
    label: "MONGODB PIPELINES",
    detail:
      "Optimized backend query throughput with strategic database indexing and aggregation pipelines.",
  },
  {
    code: "04",
    label: "MEDIA DELIVERY",
    detail:
      "Delivered secure video streaming and rich-text authoring within an Agile Git engineering workflow.",
  },
];

export default function Experience() {
  const { reducedMotion, mounted } = useViewportState();
  const sectionRef = useRef<HTMLElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const watermarkRef = useRef<HTMLSpanElement>(null);
  const [activePillar, setActivePillar] = useState<string | null>(null);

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

      const validLines = linesRef.current.filter(Boolean);
      if (validLines.length > 0) {
        gsap.fromTo(
          validLines,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 76%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      if (watermarkRef.current) {
        gsap.to(watermarkRef.current, {
          y: -28,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      const blocks = gsap.utils.toArray<HTMLElement>(".exp-reveal");
      blocks.forEach((block) => {
        gsap.fromTo(
          block,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power2.out",
            scrollTrigger: {
              trigger: block,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [mounted, reducedMotion]);

  const primary = EXPERIENCE[0];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-32 md:py-48"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-16 lg:px-20">
        {/* Top Section Index */}
        <div className="relative mb-14 flex items-baseline justify-between pt-5 md:mb-20">
          <div
            ref={ruleRef}
            className="absolute inset-x-0 top-0 h-[1px] origin-left bg-white/15 will-change-transform"
          />
          <span className="font-mono-tech text-[11px] tracking-[0.28em] text-[#A3A3A3] uppercase">
            02 — EXPERIENCE
          </span>
          <span className="hidden font-mono-tech text-[10px] tracking-[0.24em] text-[#737373] uppercase sm:inline-block">
            PRACTICE &amp; CREDENTIALS
          </span>
        </div>

        {/* Asymmetric Editorial Header */}
        <div className="mb-20 flex flex-col justify-between gap-8 md:mb-28 lg:flex-row lg:items-end">
          <h2 className="max-w-4xl font-editorial text-[clamp(2.5rem,5.6vw,5.4rem)] leading-[0.92] font-normal tracking-[-0.025em] text-[#F5F5F5] uppercase">
            <span className="mask-clip block">
              <span
                ref={(el) => {
                  linesRef.current[0] = el;
                }}
                className="block will-change-transform"
              >
                ENGINEERING IN
              </span>
            </span>
            <span className="mask-clip block">
              <span
                ref={(el) => {
                  linesRef.current[1] = el;
                }}
                className="block italic text-[#C8C8C8] will-change-transform"
              >
                REAL PRODUCTION.
              </span>
            </span>
          </h2>

          <p className="max-w-xs font-mono-tech text-[10px] leading-relaxed tracking-[0.22em] text-[#8E8E8E] uppercase lg:text-right">
            DEFENCE SYSTEMS · FULL-STACK ARCHITECTURE · APPLIED COMPUTER SCIENCE
          </p>
        </div>

        {/* Open 12-Column Editorial Feature: DRDO Internship */}
        {primary ? (
          <article className="exp-reveal relative border-t border-white/20 pt-14 pb-20 md:pt-20 md:pb-28">
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
              {/* Left 5 Columns: Monumental Index, Organization & Role */}
              <div className="relative flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="flex items-center gap-3 font-mono-tech text-[10px] tracking-[0.26em] text-[#A3A3A3] uppercase">
                    <span className="text-[#F5F5F5]">{primary.period}</span>
                    <span className="h-[1px] w-4 bg-white/25" />
                    <span>{primary.location}</span>
                  </div>

                  <div className="relative mt-6">
                    <span
                      ref={watermarkRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-10 -left-3 select-none font-editorial text-[7.5rem] leading-none italic text-white/[0.06] will-change-transform md:text-[9.5rem]"
                    >
                      {primary.index}
                    </span>

                    <h3 className="relative font-editorial text-4xl leading-[0.95] font-normal tracking-[-0.02em] text-[#F5F5F5] uppercase sm:text-5xl">
                      {primary.organization}
                    </h3>

                    <p className="relative mt-3 font-editorial text-2xl italic text-[#C8C8C8]">
                      {primary.role}
                    </p>

                    {primary.division ? (
                      <p className="mt-2 font-mono-tech text-[10px] tracking-[0.24em] text-[#8A8A8A] uppercase">
                        {primary.division} · INTERNSHIP
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-10 border-t border-white/10 pt-5 lg:mt-16">
                  <span className="block font-mono-tech text-[9px] tracking-[0.26em] text-[#737373] uppercase">
                    CORE STACK
                  </span>
                  <p className="mt-2 font-mono-tech text-[11px] leading-relaxed tracking-[0.2em] text-[#D4D4D4] uppercase">
                    {primary.stack.join(" · ")}
                  </p>
                </div>
              </div>

              {/* Right 7 Columns: Summary + 2x2 Interactive Architectural Grid */}
              <div className="flex flex-col justify-between gap-10 lg:col-span-7">
                <p className="font-grotesk text-base leading-[1.75] font-light text-[#E5E5E5] md:text-lg">
                  {primary.summary}
                </p>

                <div className="grid grid-cols-1 border-t border-l border-white/15 sm:grid-cols-2">
                  {ENGINEERING_PILLARS.map((pillar) => {
                    const isDimmed =
                      activePillar !== null && activePillar !== pillar.code;
                    return (
                      <div
                        key={pillar.code}
                        onMouseEnter={() => setActivePillar(pillar.code)}
                        onMouseLeave={() => setActivePillar(null)}
                        className={`group border-r border-b border-white/15 bg-[#050505]/45 p-7 backdrop-blur-[2px] transition-all duration-500 hover:bg-white/[0.04] md:p-8 ${
                          isDimmed ? "opacity-45" : "opacity-100"
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.24em] text-[#8A8A8A] uppercase">
                          <span className="transition-colors group-hover:text-white">
                            {pillar.label}
                          </span>
                          <span className="text-[#666666] transition-colors group-hover:text-[#D4D4D4]">
                            {pillar.code}
                          </span>
                        </div>
                        <p className="mt-3.5 font-grotesk text-xs leading-relaxed text-[#BFBFBF] transition-colors group-hover:text-[#EAEAEA] md:text-[13px]">
                          {pillar.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </article>
        ) : null}

        {/* Open Horizontal Credential Band: Education */}
        <article className="exp-reveal mt-4 grid grid-cols-1 items-center gap-10 border-y border-white/15 py-12 md:mt-6 md:py-16 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="font-mono-tech text-[10px] tracking-[0.26em] text-[#8A8A8A] uppercase">
              {EDUCATION.index} / ACADEMIC RECORD
            </span>
            <p className="mt-2 font-mono-tech text-[11px] tracking-[0.2em] text-[#D4D4D4] uppercase">
              {EDUCATION.period}
            </p>
          </div>

          <div className="lg:col-span-6">
            <h3 className="font-editorial text-2xl font-normal tracking-tight text-[#F5F5F5] sm:text-3xl">
              {EDUCATION.institution}
            </h3>
            <p className="mt-1.5 font-editorial text-lg italic text-[#C4C4C4]">
              {EDUCATION.degree}
            </p>
            <p className="mt-3 font-mono-tech text-[10px] leading-relaxed tracking-[0.18em] text-[#808080] uppercase">
              {EDUCATION.coursework.join(" · ")}
            </p>
          </div>

          <div className="flex items-baseline gap-2 lg:col-span-3 lg:justify-end">
            <span className="font-editorial text-5xl leading-none font-normal text-[#F5F5F5] md:text-6xl">
              9.00
            </span>
            <div className="flex flex-col font-mono-tech text-[9px] tracking-[0.22em] text-[#8A8A8A] uppercase">
              <span>/ 10 CGPA</span>
              <span>{EDUCATION.graduation}</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
