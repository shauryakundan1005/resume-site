"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/lib/data";
import { getGSAP } from "@/lib/gsap";
import { useViewportState } from "@/hooks/useViewport";
import Magnetic from "@/components/Magnetic";

const DISPLAY_TITLES: Record<string, string> = {
  "space-line": "SPACE LINE",
  sapp: "SAPP",
  devonboard: "DEVONBOARD",
};

function MonochromeProjectPlate({
  project,
  isActive,
}: {
  project: ProjectItem;
  isActive: boolean;
}) {
  const theme = project.visualTheme;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#070707]">
      {/* Rich monochrome chiaroscuro studio lighting */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-700 ${
          isActive ? "opacity-100" : "opacity-50"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 35%, rgba(255,255,255,0.22) 0%, rgba(55,55,55,0.25) 42%, rgba(6,6,6,0.98) 88%)",
        }}
      />

      {/* Subtle architectural editorial frame & preview composition */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-5 md:p-6">
        <div className="flex items-center justify-between font-mono-tech text-[9px] tracking-[0.26em] text-[#B0B0B0] uppercase">
          <span>{project.number}</span>
          <span>{project.year}</span>
        </div>

        {/* Centerpiece visual preview per project */}
        <div className="my-auto flex items-center justify-center">
          {theme === "taksh" ? (
            <div className="relative flex w-full max-w-[260px] flex-col items-center">
              <svg viewBox="0 0 240 130" className="w-full" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="takshFacet" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.38)" />
                    <stop offset="50%" stopColor="rgba(255,255,255,0.06)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0.24)" />
                  </linearGradient>
                </defs>
                <circle cx="120" cy="65" r="54" stroke="rgba(255,255,255,0.16)" strokeWidth="0.7" />
                <polygon
                  points="120,12 162,65 120,118 78,65"
                  fill="url(#takshFacet)"
                  stroke="rgba(255,255,255,0.75)"
                  strokeWidth="0.9"
                />
                <polygon
                  points="120,28 146,65 120,102 94,65"
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth="0.7"
                />
                <line x1="48" y1="65" x2="192" y2="65" stroke="rgba(255,255,255,0.18)" strokeWidth="0.6" />
              </svg>
              <span className="mt-1 font-mono-tech text-[8px] tracking-[0.34em] text-white/55 uppercase">
                FINE JEWELLERY FLAGSHIP
              </span>
            </div>
          ) : null}

          {theme === "dob" ? (
            <div className="w-full max-w-[290px] border border-white/20 bg-black/50 p-3 shadow-inner">
              <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-1.5">
                <span className="font-mono-tech text-[7px] tracking-[0.24em] text-white/60">
                  STUDIO // SYSTEM
                </span>
                <div className="flex gap-1">
                  <span className="h-1 w-1 rounded-full bg-white/40" />
                  <span className="h-1 w-1 rounded-full bg-white/40" />
                </div>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <div className="col-span-5 flex h-20 flex-col justify-between border border-white/20 bg-white/[0.04] p-2">
                  <span className="font-editorial text-xs italic text-white/85">DOB.</span>
                  <span className="font-mono-tech text-[7px] text-white/45">01—04</span>
                </div>
                <div className="col-span-7 flex flex-col gap-2">
                  <div className="h-9 border border-white/15 bg-white/[0.02] p-1.5">
                    <div className="h-1 w-10 bg-white/45" />
                    <div className="mt-1.5 h-1 w-16 bg-white/20" />
                  </div>
                  <div className="h-9 border border-white/30 bg-white/[0.08] p-1.5">
                    <div className="h-1 w-12 bg-white/65" />
                    <div className="mt-1.5 h-1 w-8 bg-white/30" />
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {theme === "chat" ? (
            <div className="w-full max-w-[290px] border border-white/20 bg-black/65 p-3">
              <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-1.5 font-mono-tech text-[7px] tracking-[0.24em] text-white/65">
                <span>SPACE LINE // WS:80</span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
                  <span>SYNC</span>
                </span>
              </div>
              <div className="grid grid-cols-12 gap-2">
                {/* Left spatial room rail */}
                <div className="col-span-4 space-y-1.5 border-r border-white/10 pr-2">
                  <div className="border border-white/25 bg-white/[0.08] px-1.5 py-1 font-mono-tech text-[6.5px] tracking-[0.18em] text-white/85">
                    #ORBIT
                  </div>
                  <div className="border border-white/10 px-1.5 py-1 font-mono-tech text-[6.5px] tracking-[0.18em] text-white/40">
                    #RELAY
                  </div>
                  <div className="border border-white/10 px-1.5 py-1 font-mono-tech text-[6.5px] tracking-[0.18em] text-white/40">
                    #CORE
                  </div>
                </div>
                {/* Right encrypted message stream */}
                <div className="col-span-8 space-y-1.5">
                  <div className="w-5/6 border border-white/15 bg-white/[0.04] px-2 py-1">
                    <div className="h-1 w-14 bg-white/45" />
                    <div className="mt-1 h-1 w-9 bg-white/20" />
                  </div>
                  <div className="ml-auto w-5/6 border border-white/35 bg-white/[0.12] px-2 py-1">
                    <div className="ml-auto h-1 w-16 bg-white/80" />
                    <div className="mt-1 ml-auto h-1 w-8 bg-white/35" />
                  </div>
                  <div className="flex items-center justify-between pt-0.5 font-mono-tech text-[6px] tracking-[0.2em] text-white/45">
                    <span>JWT VERIFIED</span>
                    <span>READ ✓✓</span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {theme === "videosurf" ? (
            <div className="w-full max-w-[290px] border border-white/20 bg-black/60 p-2.5">
              <div className="relative flex h-20 items-center justify-center border border-white/15 bg-gradient-to-br from-white/[0.09] via-transparent to-white/[0.03]">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/60 bg-black/60">
                  <div className="ml-0.5 h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-white/90" />
                </div>
                <span className="absolute right-2 bottom-1.5 font-mono-tech text-[7px] tracking-[0.2em] text-white/50">
                  SAPP // STREAM
                </span>
              </div>
              <div className="mt-2.5 flex items-center gap-2">
                <div className="h-[2px] flex-1 bg-white/15">
                  <div className="h-full w-3/5 bg-white/80" />
                </div>
                <span className="font-mono-tech text-[7px] text-white/50">04:18</span>
              </div>
            </div>
          ) : null}
        </div>

        <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-2.5">
          <span className="font-editorial text-lg leading-none tracking-tight text-white/95 uppercase italic md:text-xl">
            {DISPLAY_TITLES[project.id] ?? project.title}
          </span>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              data-cursor="OPEN"
              aria-label={`Open live site for ${project.title}`}
              className="inline-flex items-center gap-1 border-b border-white/30 pb-0.5 font-mono-tech text-[9px] tracking-[0.22em] text-white/85 uppercase transition-colors hover:border-white hover:text-white"
            >
              <span>LIVE</span>
              <ArrowUpRight className="h-2.5 w-2.5" />
            </a>
          ) : (
            <span className="font-mono-tech text-[8px] tracking-[0.22em] text-[#8E8E8E] uppercase">
              {project.category.split("/")[0].trim()}
            </span>
          )}
        </div>
      </div>

      {/* Subtle silver inner frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
      />
    </div>
  );
}

export default function Projects() {
  const { isMobile, reducedMotion, mounted } = useViewportState();

  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const scrollTriggerRef = useRef<{ start: number; end: number } | null>(null);

  const arcValueRef = useRef<number>(0);
  const targetArcRef = useRef<number>(0);
  const parallaxRef = useRef<{ x: number; y: number; tx: number; ty: number }>({
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
  });

  const [activeIndex, setActiveIndex] = useState<number>(0);

  const applyArcTransforms = useCallback(() => {
    const current = arcValueRef.current;
    const radius = isMobile ? 330 : 660;
    const angleStep = isMobile ? 0.64 : 0.56;

    cardsRef.current.forEach((card, idx) => {
      if (!card) return;
      const d = idx - current;
      const absD = Math.abs(d);
      const theta = d * angleStep;

      // Upward-curving 3D amphitheatre arc: active center card sits lowest, side cards sweep upward & recede
      const x = Math.sin(theta) * radius * (isMobile ? 0.92 : 1.02);
      const z = (Math.cos(theta) - 1) * radius * 1.15;
      const y = -(1 - Math.cos(theta)) * (isMobile ? 140 : 235) + (isMobile ? 16 : 28);
      const rotateY = -theta * (180 / Math.PI) * 0.85;
      const rotateZ = -theta * (180 / Math.PI) * 0.14;
      const scale = Math.max(0.62, 1 - absD * 0.2);
      const opacity = Math.max(0, 1 - absD * 0.48);
      const brightness = Math.max(0.38, 1 - absD * 0.34);

      card.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(
        2
      )}px, ${z.toFixed(2)}px) rotateY(${rotateY.toFixed(
        2
      )}deg) rotateZ(${rotateZ.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      card.style.opacity = opacity.toFixed(3);
      card.style.filter = `brightness(${brightness.toFixed(3)})`;
      card.style.zIndex = String(Math.round(50 - absD * 10));
      card.style.pointerEvents = opacity < 0.08 ? "none" : "auto";
    });

    if (stageRef.current && !isMobile && !reducedMotion) {
      const p = parallaxRef.current;
      p.x += (p.tx - p.x) * 0.08;
      p.y += (p.ty - p.y) * 0.08;
      stageRef.current.style.transform = `rotateY(${(p.x * 4.5).toFixed(
        2
      )}deg) rotateX(${(-p.y * 3).toFixed(2)}deg)`;
    }
  }, [isMobile, reducedMotion]);

  useEffect(() => {
    if (!mounted) return;
    applyArcTransforms();

    const { gsap, ScrollTrigger } = getGSAP();
    const maxIdx = PROJECTS.length - 1;

    const onTick = () => {
      const diff = targetArcRef.current - arcValueRef.current;
      if (Math.abs(diff) > 0.0005) {
        arcValueRef.current += diff * (reducedMotion ? 1 : 0.14);
      } else {
        arcValueRef.current = targetArcRef.current;
      }

      const nearest = Math.min(
        maxIdx,
        Math.max(0, Math.round(arcValueRef.current))
      );
      setActiveIndex((prev) => (prev !== nearest ? nearest : prev));

      applyArcTransforms();
    };

    gsap.ticker.add(onTick);

    if (reducedMotion) {
      return () => {
        gsap.ticker.remove(onTick);
      };
    }

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top",
        end: isMobile ? "+=140%" : "+=190%",
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefresh: (self) => {
          scrollTriggerRef.current = { start: self.start, end: self.end };
        },
        onUpdate: (self) => {
          scrollTriggerRef.current = { start: self.start, end: self.end };
          targetArcRef.current = self.progress * maxIdx;
        },
      });
      scrollTriggerRef.current = { start: st.start, end: st.end };
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(onTick);
    };
  }, [mounted, isMobile, reducedMotion, applyArcTransforms]);

  const navigateToProject = (index: number) => {
    const clamped = Math.min(PROJECTS.length - 1, Math.max(0, index));
    const maxIdx = PROJECTS.length - 1;
    const st = scrollTriggerRef.current;

    if (st && st.end > st.start && !reducedMotion) {
      const targetScroll = st.start + (clamped / maxIdx) * (st.end - st.start);
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    } else {
      const { gsap } = getGSAP();
      gsap.to(targetArcRef, {
        current: clamped,
        duration: reducedMotion ? 0 : 0.85,
        ease: "power3.out",
      });
    }
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    parallaxRef.current.tx = (e.clientX - rect.left) / rect.width - 0.5;
    parallaxRef.current.ty = (e.clientY - rect.top) / rect.height - 0.5;
  };

  const handleStageMouseLeave = () => {
    parallaxRef.current.tx = 0;
    parallaxRef.current.ty = 0;
  };

  const activeProject = PROJECTS[activeIndex];

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-label="Selected Work 3D Exhibition"
      className="relative w-full py-12 md:py-24"
    >
      <div
        ref={pinRef}
        className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden pt-24 pb-12 md:pt-28 md:pb-14"
      >
        <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-between px-6 md:px-16 lg:px-20">
        {/* Top Section Index */}
        <div className="flex items-baseline justify-between border-t border-white/15 pt-4">
          <span className="font-mono-tech text-[11px] tracking-[0.28em] text-[#A3A3A3] uppercase">
            03 — SELECTED WORK
          </span>
          <span className="font-mono-tech text-[11px] tracking-[0.26em] text-[#F5F5F5] uppercase">
            {activeProject.number} / 0{PROJECTS.length}
          </span>
        </div>

        {/* Active Project Description & Editorial Header ABOVE the 3D Arc Carousel */}
        <div
          key={activeProject.id}
          className="mx-auto mt-5 flex w-full max-w-4xl flex-col items-center text-center md:mt-6"
        >
          <div className="flex flex-wrap items-center justify-center gap-3 font-mono-tech text-[10px] tracking-[0.26em] text-[#8A8A8A] uppercase">
            <span className="text-[#F5F5F5]">{activeProject.number}</span>
            <span className="h-[1px] w-4 bg-white/25" />
            <span>{activeProject.category}</span>
            <span className="h-[1px] w-4 bg-white/25" />
            <span>{activeProject.year}</span>
          </div>

          <h3 className="mt-2.5 font-editorial text-3xl leading-[0.95] font-normal tracking-[-0.02em] text-[#F5F5F5] uppercase sm:text-4xl md:text-5xl">
            {DISPLAY_TITLES[activeProject.id] ?? activeProject.title}
          </h3>

          <p className="mt-3 max-w-2xl font-grotesk text-sm leading-relaxed text-[#D4D4D4] md:text-[15px]">
            {activeProject.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8A8A8A] uppercase">
              {activeProject.stack.join(" · ")}
            </span>

            <span className="hidden h-3 w-[1px] bg-white/20 sm:inline-block" />

            <div className="flex items-center gap-5">
              {activeProject.liveUrl ? (
                <Magnetic strength={0.22}>
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="OPEN"
                    className="inline-flex items-center gap-1 border-b border-white/35 pb-0.5 font-mono-tech text-[10px] tracking-[0.22em] text-[#F5F5F5] uppercase transition-colors hover:border-white hover:text-white"
                  >
                    <span>LIVE</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </Magnetic>
              ) : null}

              <Magnetic strength={0.22}>
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="CODE"
                  className="inline-flex items-center gap-1 border-b border-white/20 pb-0.5 font-mono-tech text-[10px] tracking-[0.22em] text-[#A3A3A3] uppercase transition-colors hover:border-white hover:text-white"
                >
                  <span>GITHUB</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        {/* Upward-Curving 3D Circular Arc Stage */}
        <div
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          className="relative my-auto flex h-[300px] w-full items-center justify-center sm:h-[330px] md:h-[370px]"
          style={{ perspective: "1450px" }}
        >
          <div
            ref={stageRef}
            className="relative flex h-full w-full items-center justify-center will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            {PROJECTS.map((project, idx) => {
              const isActive = idx === activeIndex;
              const handleCardActivate = () => {
                if (isActive && project.liveUrl) {
                  window.open(project.liveUrl, "_blank", "noopener,noreferrer");
                } else {
                  navigateToProject(idx);
                }
              };

              return (
                <div
                  key={project.id}
                  ref={(el) => {
                    cardsRef.current[idx] = el;
                  }}
                  role="button"
                  tabIndex={0}
                  onClick={handleCardActivate}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleCardActivate();
                    }
                  }}
                  aria-label={
                    isActive
                      ? `Open live project ${project.number}: ${project.title}`
                      : `Focus project ${project.number}: ${project.title}`
                  }
                  aria-current={isActive ? "true" : undefined}
                  data-cursor={isActive ? "OPEN" : "FOCUS"}
                  className={`absolute h-[205px] w-[265px] cursor-pointer overflow-hidden border text-left transition-[border-color,box-shadow] duration-500 focus:outline-none sm:h-[230px] sm:w-[330px] md:h-[265px] md:w-[410px] ${
                    isActive
                      ? "border-white/50 shadow-[0_28px_80px_rgba(0,0,0,0.92),0_0_36px_rgba(255,255,255,0.09)]"
                      : "border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.85)] hover:border-white/35"
                  }`}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <MonochromeProjectPlate
                    project={project}
                    isActive={isActive}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Minimal Centered Carousel Controls */}
        <div className="flex items-center justify-center gap-5 pt-2">
          <Magnetic strength={0.22}>
            <button
              type="button"
              onClick={() => navigateToProject(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              data-cursor="PREV"
              className="flex h-9 w-9 items-center justify-center border border-white/20 text-[#F5F5F5] transition-colors hover:border-white hover:bg-white hover:text-[#050505] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#F5F5F5]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
          </Magnetic>

          <div className="flex items-center gap-3">
            {PROJECTS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => navigateToProject(idx)}
                aria-label={`Go to project ${p.number}`}
                className={`flex items-center gap-1.5 py-1 font-mono-tech text-[10px] tracking-[0.22em] transition-colors ${
                  idx === activeIndex
                    ? "text-[#F5F5F5]"
                    : "text-[#666666] hover:text-[#B5B5B5]"
                }`}
              >
                <span>{p.number}</span>
                {idx === activeIndex ? (
                  <span className="h-[1px] w-5 bg-[#F5F5F5]" />
                ) : null}
              </button>
            ))}
          </div>

          <Magnetic strength={0.22}>
            <button
              type="button"
              onClick={() => navigateToProject(activeIndex + 1)}
              disabled={activeIndex === PROJECTS.length - 1}
              aria-label="Next project"
              data-cursor="NEXT"
              className="flex h-9 w-9 items-center justify-center border border-white/20 text-[#F5F5F5] transition-colors hover:border-white hover:bg-white hover:text-[#050505] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#F5F5F5]"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </Magnetic>
        </div>
        </div>
      </div>
    </section>
  );
}
