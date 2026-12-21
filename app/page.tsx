"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { getGSAP } from "@/lib/gsap";
import { useViewportState } from "@/hooks/useViewport";
import Navigation from "@/components/Navigation";
import CustomCursor from "@/components/CustomCursor";
import BackgroundAudio from "@/components/BackgroundAudio";
import ScrollVideo from "@/components/ScrollVideo";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Expertise from "@/components/Expertise";
import Contact from "@/components/Contact";

const Scene3D = dynamic(() => import("@/components/Scene3D"), {
  ssr: false,
  loading: () => null,
});

export default function HomePage() {
  const { isMobile, reducedMotion, mounted } = useViewportState();
  const mainRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef<number>(0);

  useEffect(() => {
    if (!mounted) return;

    const updateProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgressRef.current = Math.min(
        1,
        Math.max(0, window.scrollY / maxScroll)
      );
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    const { ScrollTrigger } = getGSAP();
    const trigger = ScrollTrigger.create({
      trigger: mainRef.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
      },
    });

    return () => {
      trigger.kill();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [mounted]);

  return (
    <main
      ref={mainRef}
      className="relative min-h-screen bg-[#050505] text-[#F5F5F5]"
    >
      {/* Full-webpage fixed scroll-scrubbed portrait canvas (60-120fps WebP frame sequence) */}
      <ScrollVideo
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
      />

      {/* Minimal atmospheric Three.js light dust depth */}
      {mounted ? (
        <Scene3D
          scrollProgressRef={scrollProgressRef}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />
      ) : null}

      <CustomCursor />
      <Navigation />
      <BackgroundAudio />

      {/* Minimalist Editorial Content Flowing Over the Living Portrait */}
      <div className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Expertise />
        <Contact />
      </div>
    </main>
  );
}
