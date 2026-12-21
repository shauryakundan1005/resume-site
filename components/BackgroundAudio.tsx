"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const START_TIME_SECONDS = 13;
const DEFAULT_VOLUME = 0.5;

export default function BackgroundAudio() {
  const asideRef = useRef<HTMLElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userMutedRef = useRef<boolean>(false);
  const volumeRef = useRef<number>(DEFAULT_VOLUME);

  const [volume, setVolume] = useState<number>(DEFAULT_VOLUME);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);

  useEffect(() => {
    const audio = new Audio("/audio/bg-audio.mp3");
    audio.preload = "auto";
    audio.volume = volumeRef.current;
    audioRef.current = audio;

    const ensureStartOffset = () => {
      if (
        Number.isFinite(audio.duration) &&
        audio.duration > START_TIME_SECONDS &&
        audio.currentTime < START_TIME_SECONDS
      ) {
        audio.currentTime = START_TIME_SECONDS;
      }
    };

    const startPlaybackOnLoad = async () => {
      if (userMutedRef.current || volumeRef.current === 0) return;
      ensureStartOffset();
      audio.volume = volumeRef.current;
      audio.muted = false;

      try {
        await audio.play();
        setIsPlaying(true);
        setIsMuted(false);
      } catch {
        // Browser blocked unmuted autoplay on initial load:
        // start muted playback immediately so audio is running and ready to unmute on scroll/interaction
        try {
          audio.muted = true;
          await audio.play();
          setIsPlaying(true);
          setIsMuted(true);
        } catch {
          setIsPlaying(false);
          setIsMuted(true);
        }
      }
    };

    const handleLoadedMetadata = () => {
      ensureStartOffset();
      if (!userMutedRef.current && audio.paused) {
        startPlaybackOnLoad();
      }
    };

    const handleEnded = () => {
      if (userMutedRef.current) return;
      audio.currentTime = START_TIME_SECONDS;
      audio.play().catch(() => {});
    };

    const onFirstGesture = (e: Event) => {
      if (userMutedRef.current || volumeRef.current === 0 || (!audio.paused && !audio.muted)) {
        return;
      }
      if (asideRef.current && e.target instanceof Node && asideRef.current.contains(e.target)) {
        return;
      }

      ensureStartOffset();
      audio.volume = volumeRef.current;
      audio.muted = false;

      audio
        .play()
        .then(() => {
          if (!audio.paused && !audio.muted) {
            setIsPlaying(true);
            setIsMuted(false);
          }
        })
        .catch(() => {
          // If browser rejected unmuted play on non-activation event (e.g. scroll), keep muted playback alive
          audio.muted = true;
          audio.play().catch(() => {});
          setIsMuted(true);
        });
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    startPlaybackOnLoad();
    window.addEventListener("pointerdown", onFirstGesture, { passive: true });
    window.addEventListener("keydown", onFirstGesture, { passive: true });
    window.addEventListener("touchstart", onFirstGesture, { passive: true });
    window.addEventListener("wheel", onFirstGesture, { passive: true });
    window.addEventListener("scroll", onFirstGesture, { passive: true });

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
      window.removeEventListener("pointerdown", onFirstGesture);
      window.removeEventListener("keydown", onFirstGesture);
      window.removeEventListener("touchstart", onFirstGesture);
      window.removeEventListener("wheel", onFirstGesture);
      window.removeEventListener("scroll", onFirstGesture);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleMute = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    const currentlyMuted = audio.muted || audio.paused || isMuted;

    if (currentlyMuted) {
      userMutedRef.current = false;
      const targetVol = volumeRef.current > 0 ? volumeRef.current : DEFAULT_VOLUME;
      if (volumeRef.current === 0) {
        volumeRef.current = targetVol;
        setVolume(targetVol);
      }

      if (
        Number.isFinite(audio.duration) &&
        audio.duration > START_TIME_SECONDS &&
        audio.currentTime < START_TIME_SECONDS
      ) {
        audio.currentTime = START_TIME_SECONDS;
      }

      audio.volume = targetVol;
      audio.muted = false;
      try {
        await audio.play();
        setIsPlaying(true);
        setIsMuted(false);
      } catch {
        setIsMuted(true);
      }
    } else {
      userMutedRef.current = true;
      audio.muted = true;
      audio.pause();
      setIsPlaying(false);
      setIsMuted(true);
    }
  };

  const handleVolumeChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVol = Number(e.target.value);
    volumeRef.current = nextVol;
    setVolume(nextVol);

    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = nextVol;

    if (nextVol === 0) {
      userMutedRef.current = true;
      audio.muted = true;
      audio.pause();
      setIsPlaying(false);
      setIsMuted(true);
      return;
    }

    userMutedRef.current = false;
    audio.muted = false;
    if (audio.paused) {
      if (
        Number.isFinite(audio.duration) &&
        audio.duration > START_TIME_SECONDS &&
        audio.currentTime < START_TIME_SECONDS
      ) {
        audio.currentTime = START_TIME_SECONDS;
      }
      try {
        await audio.play();
        setIsPlaying(true);
        setIsMuted(false);
      } catch {
        setIsMuted(true);
      }
    } else {
      setIsPlaying(true);
      setIsMuted(false);
    }
  };

  const effectiveMuted = isMuted || volume === 0;

  return (
    <aside
      ref={asideRef}
      aria-label="Background audio controls"
      className="group fixed top-1/2 right-3 z-40 flex -translate-y-1/2 flex-col items-center gap-3 border border-white/15 bg-[#050505]/75 px-2 py-3 backdrop-blur-sm transition-colors duration-300 hover:border-white/45 md:right-5"
    >
      <button
        type="button"
        onClick={toggleMute}
        aria-label={effectiveMuted ? "Unmute background audio" : "Mute background audio"}
        aria-pressed={!effectiveMuted}
        data-cursor={effectiveMuted ? "SOUND" : "MUTE"}
        className="flex flex-col items-center gap-2 focus:outline-none"
      >
        {effectiveMuted ? (
          <VolumeX className="h-3.5 w-3.5 text-[#8A8A8A] transition-colors hover:text-white" />
        ) : (
          <Volume2 className="h-3.5 w-3.5 text-[#F5F5F5]" />
        )}

        {/* Minimalist 3-bar audio level indicator */}
        <span className="flex h-2.5 items-end gap-[2px]" aria-hidden="true">
          <span
            className={`w-[1.5px] bg-[#F5F5F5] transition-all duration-300 ${
              !effectiveMuted && isPlaying ? "h-2.5 animate-pulse" : "h-1 opacity-40"
            }`}
          />
          <span
            className={`w-[1.5px] bg-[#F5F5F5] transition-all duration-300 ${
              !effectiveMuted && isPlaying
                ? "h-1.5 animate-pulse [animation-delay:150ms]"
                : "h-1 opacity-40"
            }`}
          />
          <span
            className={`w-[1.5px] bg-[#F5F5F5] transition-all duration-300 ${
              !effectiveMuted && isPlaying
                ? "h-2 animate-pulse [animation-delay:300ms]"
                : "h-1 opacity-40"
            }`}
          />
        </span>
      </button>

      {/* Monochrome vertical volume slider */}
      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={effectiveMuted ? 0 : volume}
        onChange={handleVolumeChange}
        aria-label="Background audio volume"
        className="h-16 w-3 cursor-pointer appearance-none bg-transparent accent-[#F5F5F5]"
        style={{
          writingMode: "vertical-lr",
          direction: "rtl",
        }}
      />

      <span className="font-mono-tech text-[8px] tracking-[0.16em] text-[#A3A3A3]">
        {effectiveMuted ? "0%" : `${Math.round(volume * 100)}%`}
      </span>
    </aside>
  );
}
