"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCheck, Mic, Pause, Play } from "lucide-react";
import { useLanguage } from "@/components/landing/LanguageProvider";

/**
 * Drop your ~20s voice note into `/public/audio/founder-next-steps.mp3`
 * (`.m4a`, `.mp4`, `.ogg`, or `.wav` also work—just update the extension below).
 */
export const FOUNDER_VOICE_NOTE_SRC = "/audio/founder-next-steps.mp3";
const FALLBACK_DURATION_SEC = 20;
const PLAYBACK_RATES = [1, 1.5, 2] as const;

// Organic 34-bar speech-cadence waveform (normalized 0.2 -> 1.0)
const WAVEFORM_BARS = [
  0.26, 0.42, 0.68, 0.54, 0.86, 0.96, 0.72, 0.48, 0.34, 0.62,
  0.88, 1.0, 0.82, 0.64, 0.42, 0.28, 0.52, 0.78, 0.94, 0.86,
  0.66, 0.46, 0.74, 0.92, 0.98, 0.76, 0.58, 0.36, 0.64, 0.84,
  0.7, 0.52, 0.38, 0.24,
];

function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function FounderVoiceNote({
  src = FOUNDER_VOICE_NOTE_SRC,
}: {
  src?: string;
}) {
  const { language, isRTL } = useLanguage();

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const waveformRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [duration, setDuration] = useState<number>(FALLBACK_DURATION_SEC);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [rateIndex, setRateIndex] = useState<number>(0);
  const [isFallbackMode, setIsFallbackMode] = useState<boolean>(false);

  const playbackRate = PLAYBACK_RATES[rateIndex];
  const progress = duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;

  const stopRaf = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    lastFrameTimeRef.current = null;
  }, []);

  // Sync progress at 60fps for real audio OR smooth simulated preview before upload
  useEffect(() => {
    if (!isPlaying) {
      stopRaf();
      return;
    }

    const tick = (now: number) => {
      const audio = audioRef.current;

      if (!isFallbackMode && audio && !audio.error) {
        if (!isScrubbing) {
          setCurrentTime(audio.currentTime);
        }
        if (audio.ended) {
          setIsPlaying(false);
          setCurrentTime(0);
          return;
        }
      } else {
        // Fallback simulation when audio file has not been uploaded yet
        if (lastFrameTimeRef.current !== null && !isScrubbing) {
          const deltaSec = ((now - lastFrameTimeRef.current) / 1000) * playbackRate;
          setCurrentTime((prev) => {
            const next = prev + deltaSec;
            if (next >= duration) {
              setIsPlaying(false);
              return 0;
            }
            return next;
          });
        }
        lastFrameTimeRef.current = now;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    lastFrameTimeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(tick);

    return () => stopRaf();
  }, [isPlaying, isFallbackMode, isScrubbing, playbackRate, duration, stopRaf]);

  // Keep real audio element playbackRate synced
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  // Pause audio if component unmounts
  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      stopRaf();
      if (audio) {
        audio.pause();
      }
    };
  }, [stopRaf]);

  const togglePlay = async () => {
    const audio = audioRef.current;

    if (isPlaying) {
      if (audio && !isFallbackMode) {
        audio.pause();
      }
      setIsPlaying(false);
      return;
    }

    setHasPlayed(true);

    // Restart cleanly if at the end
    if (currentTime >= duration - 0.05) {
      setCurrentTime(0);
      if (audio && !isFallbackMode) {
        audio.currentTime = 0;
      }
    }

    if (audio && !isFallbackMode) {
      try {
        audio.playbackRate = playbackRate;
        await audio.play();
        setIsPlaying(true);
      } catch {
        // File not uploaded yet or unsupported — seamlessly run interactive preview
        setIsFallbackMode(true);
        setIsPlaying(true);
      }
    } else {
      setIsPlaying(true);
    }
  };

  const seekToRatio = useCallback(
    (ratio: number) => {
      const clamped = Math.min(1, Math.max(0, ratio));
      const targetTime = clamped * duration;
      setCurrentTime(targetTime);
      setHasPlayed(true);

      const audio = audioRef.current;
      if (audio && !isFallbackMode && Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = targetTime;
      }
    },
    [duration, isFallbackMode]
  );

  const getRatioFromClientX = (clientX: number) => {
    const rect = waveformRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return 0;
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsScrubbing(true);
    seekToRatio(getRatioFromClientX(e.clientX));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbing) return;
    seekToRatio(getRatioFromClientX(e.clientX));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbing) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsScrubbing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      seekToRatio(progress + 0.1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      seekToRatio(progress - 0.1);
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      void togglePlay();
    }
  };

  const cyclePlaybackRate = () => {
    setRateIndex((prev) => (prev + 1) % PLAYBACK_RATES.length);
  };

  const headerPrompt =
    language === "ar"
      ? "رسالة صوتية من سعد: شنو كيوقع بعد الدفع؟"
      : language === "fr"
      ? "Vocal de Saad : que se passe-t-il après paiement ?"
      : "Voice note from Saad: what happens after payment?";

  const roleTag =
    language === "ar"
      ? "المؤسس"
      : language === "fr"
      ? "Fondateur"
      : "Founder";

  const timestampLabel =
    language === "ar" ? "الآن" : language === "fr" ? "À l'instant" : "Just now";

  const displayTime =
    isPlaying || currentTime > 0 ? formatTime(currentTime) : formatTime(duration);

  const activeBarIndex = Math.floor(progress * WAVEFORM_BARS.length);

  return (
    <div className="w-full">
      {/* Hidden native audio element — automatically picks up the uploaded file */}
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
            setIsFallbackMode(false);
          }
        }}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
        }}
        onError={() => {
          setIsFallbackMode(true);
        }}
      />

      {/* Context Prompt Label */}
      <div className="flex items-center justify-between gap-2 mb-2 px-0.5">
        <div className="inline-flex items-center gap-1.5 min-w-0">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#25D366]" />
          </span>
          <span className="text-[11px] font-bold text-zinc-300 tracking-tight truncate">
            {headerPrompt}
          </span>
        </div>
        <span
          dir="ltr"
          className="text-[10px] font-mono font-bold text-[#25D366] bg-[#25D366]/10 border border-[#25D366]/25 px-1.5 py-0.5 rounded-md shrink-0"
        >
          {formatTime(duration)}
        </span>
      </div>

      {/* WhatsApp Incoming Dark-Mode Voice Bubble */}
      <div className="relative">
        {/* Authentic WhatsApp Bubble Corner Tail */}
        <svg
          aria-hidden="true"
          viewBox="0 0 10 14"
          className={`pointer-events-none absolute top-0 w-2.5 h-3.5 text-[#141E24] ${
            isRTL ? "-right-1.5 -scale-x-100" : "-left-1.5"
          }`}
          fill="currentColor"
        >
          <path d="M10 0H1.6C0.4 0 -0.1 1.4 0.8 2.2L10 11V0Z" />
        </svg>

        <div
          className={`relative rounded-2xl ${
            isRTL ? "rounded-tr-sm" : "rounded-tl-sm"
          } bg-gradient-to-br from-[#17232A] via-[#131C22] to-[#10181D] border transition-colors duration-300 px-3.5 py-3 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.07)] ${
            isPlaying
              ? "border-[#25D366]/45"
              : "border-white/[0.09] hover:border-[#25D366]/30"
          }`}
        >
          {/* Sender Header */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-[11.5px] font-extrabold text-[#25D366] tracking-tight truncate">
                Saad Kaabouche
              </span>
              <span className="text-[10px] font-semibold text-zinc-400">
                • {roleTag}
              </span>
            </div>

            {!hasPlayed && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#25D366]/15 text-[#25D366] text-[9.5px] font-extrabold uppercase tracking-wider shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                <span>
                  {language === "ar" ? "جديد" : language === "fr" ? "Nouveau" : "New"}
                </span>
              </span>
            )}
          </div>

          {/* Core WhatsApp Player Row (LTR for natural audio scrubbing) */}
          <div dir="ltr" className="flex items-center gap-3">
            {/* Play / Pause Button */}
            <div className="relative shrink-0">
              {!isPlaying && !hasPlayed && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-full bg-[#25D366]/30 animate-ping"
                  style={{ animationDuration: "2.2s" }}
                />
              )}
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => void togglePlay()}
                aria-label={isPlaying ? "Pause voice note" : "Play voice note"}
                className="relative w-10 h-10 rounded-full bg-[#25D366] hover:bg-[#2be06f] text-[#07150C] shadow-[0_0_20px_rgba(37,211,102,0.4)] flex items-center justify-center transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current stroke-[2.5]" />
                ) : (
                  <Play className="w-4 h-4 fill-current stroke-[2.5] translate-x-[1px]" />
                )}
              </motion.button>
            </div>

            {/* Interactive Waveform Scrubber + Meta */}
            <div className="flex-1 min-w-0">
              <div
                ref={waveformRef}
                role="slider"
                tabIndex={0}
                aria-label="Voice note progress"
                aria-valuemin={0}
                aria-valuemax={Math.round(duration)}
                aria-valuenow={Math.round(currentTime)}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onKeyDown={handleKeyDown}
                className="relative h-8 flex items-center gap-[2.5px] cursor-pointer select-none touch-none group/wave focus:outline-none"
              >
                {WAVEFORM_BARS.map((height, idx) => {
                  const barRatio = (idx + 0.5) / WAVEFORM_BARS.length;
                  const isPlayed = barRatio <= progress;
                  const isActiveBar = isPlaying && idx === activeBarIndex;
                  const barHeightPct = Math.round(height * 100);

                  return (
                    <span
                      key={idx}
                      className={`flex-1 rounded-full transition-all duration-150 ${
                        isPlayed
                          ? hasPlayed && !isPlaying && progress >= 0.99
                            ? "bg-[#53BDEB]"
                            : "bg-[#25D366]"
                          : "bg-white/22 group-hover/wave:bg-white/35"
                      }`}
                      style={{
                        height: `${isActiveBar ? Math.min(100, barHeightPct + 14) : barHeightPct}%`,
                        minHeight: "4px",
                      }}
                    />
                  );
                })}

                {/* Scrubbing Playhead Dot */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full shadow-[0_0_10px_rgba(37,211,102,0.85)] transition-transform duration-150 ${
                    hasPlayed && !isPlaying && progress === 0
                      ? "bg-[#53BDEB]"
                      : "bg-[#25D366]"
                  } ${isScrubbing ? "scale-125" : "group-hover/wave:scale-115"}`}
                  style={{ left: `${progress * 100}%` }}
                />
              </div>

              {/* Bottom Meta Row: Timer, Playback Speed, Timestamp & Blue Ticks */}
              <div className="flex items-center justify-between gap-2 mt-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10.5px] font-mono font-semibold text-zinc-300 tabular-nums">
                    {displayTime}
                  </span>
                  <button
                    type="button"
                    onClick={cyclePlaybackRate}
                    aria-label={`Playback speed ${playbackRate}x`}
                    className="px-1.5 py-[1px] rounded-full bg-white/[0.09] hover:bg-white/[0.16] border border-white/[0.08] text-[9.5px] font-mono font-bold text-zinc-200 transition-colors cursor-pointer"
                  >
                    {playbackRate}x
                  </button>
                </div>

                <div className="inline-flex items-center gap-1 text-[10px] text-zinc-400 font-medium">
                  <span>{timestampLabel}</span>
                  <CheckCheck
                    className={`w-3.5 h-3.5 ${
                      hasPlayed ? "text-[#53BDEB]" : "text-zinc-400"
                    } transition-colors`}
                  />
                </div>
              </div>
            </div>

            {/* Founder Circular Avatar with WhatsApp Mic Badge */}
            <div className="relative shrink-0">
              <div
                className={`relative w-12 h-12 rounded-full overflow-hidden transition-all duration-300 ${
                  isPlaying
                    ? "ring-2 ring-[#25D366] shadow-[0_0_18px_rgba(37,211,102,0.4)]"
                    : "ring-1 ring-white/20"
                }`}
              >
                <Image
                  src="/self-portrait-founder.webp"
                  alt="Saad Kaabouche"
                  fill
                  sizes="48px"
                  className="object-cover object-top"
                />
              </div>

              {/* Iconic WhatsApp Bottom-Left Mic Indicator */}
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 -left-1 w-5 h-5 rounded-full bg-[#131C22] ring-2 ring-[#131C22] flex items-center justify-center"
              >
                <Mic
                  className={`w-3.5 h-3.5 transition-colors ${
                    hasPlayed ? "text-[#53BDEB]" : "text-[#25D366]"
                  }`}
                />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
