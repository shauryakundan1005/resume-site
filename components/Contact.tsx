"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check } from "lucide-react";
import { RESUME_URL, SITE_META } from "@/lib/data";
import { getGSAP } from "@/lib/gsap";
import { useViewportState } from "@/hooks/useViewport";
import Magnetic from "@/components/Magnetic";

export default function Contact() {
  const { reducedMotion, mounted } = useViewportState();
  const sectionRef = useRef<HTMLElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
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

      if (centerRef.current) {
        gsap.fromTo(
          centerRef.current,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: centerRef.current,
              start: "top 80%",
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
      setTimeout(() => setCopied(false), 2200);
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
      className="relative flex min-h-[85vh] flex-col justify-between pt-32 pb-12 md:pt-44 md:pb-14"
    >
      {/* Subtle chiaroscuro studio aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[460px] -translate-y-1/2 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 46% 50% at 50% 50%, rgba(255,255,255,0.06) 0%, rgba(5,5,5,0) 75%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-between px-6 md:px-16 lg:px-20">
        {/* Top Index Header */}
        <div className="relative flex items-baseline justify-between pt-5">
          <div
            ref={ruleRef}
            className="absolute inset-x-0 top-0 h-[1px] origin-left bg-white/15 will-change-transform"
          />
          <span className="font-mono-tech text-[11px] tracking-[0.28em] text-[#A3A3A3] uppercase">
            05 — CONTACT
          </span>
          <span className="hidden font-mono-tech text-[10px] tracking-[0.24em] text-[#737373] uppercase sm:inline-block">
            DELHI NCR · INDIA
          </span>
        </div>

        {/* Centered Minimalist Closing Statement */}
        <div
          ref={centerRef}
          className="my-auto flex flex-col items-center py-16 text-center will-change-transform md:py-24"
        >
          <span className="font-mono-tech text-[10px] tracking-[0.3em] text-[#8A8A8A] uppercase">
            OPEN FOR ROLES &amp; COLLABORATIONS
          </span>

          <h2 className="mt-6 font-editorial text-5xl leading-[0.92] font-light tracking-[-0.025em] text-[#F5F5F5] uppercase sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            LET&apos;S CREATE
            <br />
            <span className="italic text-[#C8C8C8]">SOMETHING</span> MEANINGFUL.
          </h2>

          {/* Pure Typographic Email Action */}
          <div className="mt-12 flex flex-col items-center gap-3 md:mt-14">
            <Magnetic strength={0.14}>
              <a
                href={`mailto:${SITE_META.email}`}
                data-cursor="EMAIL"
                className="group relative font-editorial text-2xl tracking-tight text-[#F5F5F5] transition-colors hover:text-white sm:text-3xl md:text-4xl"
              >
                <span>{SITE_META.email}</span>
                <span className="block h-[1px] w-full origin-center scale-x-50 bg-white/30 transition-transform duration-500 group-hover:scale-x-100 group-hover:bg-white" />
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={handleCopyEmail}
              data-cursor="COPY"
              className="mt-1 inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.26em] text-[#737373] uppercase transition-colors hover:text-[#F5F5F5]"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[#F5F5F5]" />
                  <span className="text-[#F5F5F5]">COPIED TO CLIPBOARD</span>
                </>
              ) : (
                <span>CLICK TO COPY ADDRESS</span>
              )}
            </button>
          </div>

          {/* Quiet Editorial Channel Links */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 font-mono-tech text-[11px] tracking-[0.24em] text-[#A3A3A3] uppercase md:mt-14 md:gap-12">
            <Magnetic strength={0.22}>
              <a
                href={SITE_META.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="GITHUB"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <span>GITHUB</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>

            <span className="h-1 w-1 rounded-full bg-white/20" aria-hidden="true" />

            <Magnetic strength={0.22}>
              <a
                href={SITE_META.linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor="LINKEDIN"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <span>LINKEDIN</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>

            <span className="h-1 w-1 rounded-full bg-white/20" aria-hidden="true" />

            <Magnetic strength={0.22}>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                data-cursor="RESUME"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <span>RESUME</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Minimal Footer Colophon */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 font-mono-tech text-[10px] tracking-[0.24em] text-[#666666] uppercase sm:flex-row">
          <span>&copy; 2026 {SITE_META.name}</span>
          <span className="hidden md:inline-block">{SITE_META.location}</span>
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
