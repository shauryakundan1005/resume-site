"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { SITE_META } from "@/lib/data";
import { getGSAP } from "@/lib/gsap";
import { useViewportState } from "@/hooks/useViewport";
import Magnetic from "@/components/Magnetic";

export default function Contact() {
  const { reducedMotion, mounted } = useViewportState();
  const sectionRef = useRef<HTMLElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const [copied, setCopied] = useState(false);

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
            duration: 0.95,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [mounted, reducedMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${SITE_META.email}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative pt-32 pb-12 md:pt-48 md:pb-16"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-16 lg:px-20">
        <div className="relative mb-16 pt-5 md:mb-20">
          <div
            ref={ruleRef}
            className="absolute inset-x-0 top-0 h-[1px] origin-left bg-white/15 will-change-transform"
          />
          <span className="font-mono-tech text-[11px] tracking-[0.28em] text-[#A3A3A3] uppercase">
            05 — CONTACT
          </span>
        </div>

        <h2 className="py-8 font-editorial text-[clamp(3rem,8.8vw,8.4rem)] leading-[0.88] font-light tracking-[-0.03em] text-[#F5F5F5] uppercase md:py-10">
          <span className="mask-clip block">
            <span
              ref={(el) => {
                linesRef.current[0] = el;
              }}
              className="block will-change-transform"
            >
              LET&apos;S CREATE
            </span>
          </span>
          <span className="mask-clip block">
            <span
              ref={(el) => {
                linesRef.current[1] = el;
              }}
              className="block italic text-[#C8C8C8] will-change-transform"
            >
              SOMETHING
            </span>
          </span>
          <span className="mask-clip block">
            <span
              ref={(el) => {
                linesRef.current[2] = el;
              }}
              className="block will-change-transform"
            >
              MEANINGFUL.
            </span>
          </span>
        </h2>

        <div className="mt-14 flex flex-col justify-between gap-8 border-t border-white/15 pt-10 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <Magnetic strength={0.14}>
              <a
                href={`mailto:${SITE_META.email}`}
                data-cursor="EMAIL"
                className="font-editorial text-2xl tracking-tight text-[#F5F5F5] underline decoration-white/25 underline-offset-8 transition-colors hover:text-white hover:decoration-white md:text-3xl"
              >
                {SITE_META.email}
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={handleCopyEmail}
              data-cursor="COPY"
              aria-label="Copy email address"
              className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.22em] text-[#D4D4D4] uppercase transition-colors hover:border-white hover:bg-white hover:text-[#050505]"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3" />
                  <span>COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>COPY</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-8 font-mono-tech text-xs tracking-[0.22em] text-[#D4D4D4] uppercase">
            <Magnetic strength={0.22}>
              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                EMAIL <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>
            <Magnetic strength={0.22}>
              <a
                href={SITE_META.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                GITHUB <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>
            <Magnetic strength={0.22}>
              <a
                href={SITE_META.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                LINKEDIN <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 font-mono-tech text-[10px] tracking-[0.24em] text-[#737373] uppercase sm:flex-row sm:items-center md:mt-20">
          <span>
            &copy; 2026 {SITE_META.name} — {SITE_META.location}
          </span>
          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={scrollToTop}
              data-cursor="TOP"
              className="inline-flex items-center gap-1.5 text-[#A3A3A3] transition-colors hover:text-white"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
