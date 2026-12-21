"use client";

import { useEffect, useRef } from "react";
import { getGSAP } from "@/lib/gsap";
import { useViewportState } from "@/hooks/useViewport";

export default function About() {
  const { reducedMotion, mounted } = useViewportState();
  const sectionRef = useRef<HTMLElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const copyRef = useRef<HTMLDivElement>(null);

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
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      const validLines = linesRef.current.filter(Boolean);
      if (validLines.length > 0) {
        gsap.fromTo(
          validLines,
          { yPercent: 108, opacity: 0, rotateX: 4, transformPerspective: 1000 },
          {
            yPercent: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.05,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      if (copyRef.current) {
        gsap.fromTo(
          copyRef.current,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: "power2.out",
            scrollTrigger: {
              trigger: copyRef.current,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Subtle foreground parallax separation against the oversized headline
        gsap.to(copyRef.current, {
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [mounted, reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 md:py-48"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-16 lg:px-20">
        <div className="relative mb-14 pt-5 md:mb-20">
          <div
            ref={ruleRef}
            className="absolute inset-x-0 top-0 h-[1px] origin-left bg-white/15 will-change-transform"
          />
          <span className="font-mono-tech text-[11px] tracking-[0.28em] text-[#A3A3A3] uppercase">
            01 — ABOUT
          </span>
        </div>

        <h2 className="max-w-5xl font-editorial text-[clamp(2.6rem,6.4vw,6.4rem)] leading-[0.94] font-light tracking-[-0.025em] text-[#F5F5F5] uppercase">
          <span className="mask-clip block">
            <span
              ref={(el) => {
                linesRef.current[0] = el;
              }}
              className="block will-change-transform"
            >
              NOT JUST WRITING CODE.
            </span>
          </span>
          <span className="mask-clip block">
            <span
              ref={(el) => {
                linesRef.current[1] = el;
              }}
              className="block italic text-[#C8C8C8] will-change-transform"
            >
              CREATING EXPERIENCES.
            </span>
          </span>
        </h2>

        <div
          ref={copyRef}
          className="mt-16 max-w-2xl will-change-transform md:ml-auto md:mt-24"
        >
          <p className="font-grotesk text-justify text-sm leading-[1.85] font-light tracking-[0.015em] text-[#D8D8D8] sm:text-base md:text-[1.06rem]">
            I&apos;m Shaurya, a Computer Science and Engineering undergraduate
            specializing in AI and Machine Learning. I focus on full-stack
            software development, backend engineering, and designing efficient
            application architectures. My work involves developing end-to-end
            applications, implementing scalable APIs, and working with modern
            development technologies while strengthening my foundations in
            computer science and problem-solving.
          </p>
        </div>
      </div>
    </section>
  );
}
