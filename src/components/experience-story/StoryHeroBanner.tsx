import { useState, useRef } from "react";
import { Volume2, VolumeX, Play, Pause } from "lucide-react";
import { useAutoPauseOnScroll } from "@/lib/hooks/useAutoPauseOnScroll";
import { motion } from "framer-motion";
import FigmaButton from "@/components/common/FigmaButton";
import storyVideo from "@/assets/experience-story/experience-story.mp4";
import { usePublicVideoSlot } from "@/lib/hooks/usePublicCms";

export interface StoryHeroBannerProps {
  id?: string;
  className?: string;
}

export default function StoryHeroBanner({
  id = "story-hero-banner",
  className = "",
}: StoryHeroBannerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto pause when scrolling past; unmuted by default when visible
  useAutoPauseOnScroll(videoRef, setIsPlaying, setIsMuted, { autoResumeMuted: true });

  const liveVideo = usePublicVideoSlot({
    pagePaths: ["/experience-the-story", "/experience-story", "/about"],
    slotMatchers: ["story", "hero"],
    fallbackUrl: storyVideo,
  });

  const togglePlay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      if (video.ended) video.currentTime = 0;
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!videoRef.current) return;
    const nextMuted = !videoRef.current.muted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && videoRef.current.paused) {
      if (videoRef.current.ended) videoRef.current.currentTime = 0;
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleExploreShow = () => {
    const nextSection =
      document.getElementById("movement-story") ||
      document.getElementById("documentary-video") ||
      document.getElementById("showdown-section");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id={id}
      className={`relative w-full bg-[#FAF4E6] border-b border-[#A009E4]/15 pt-[84px] sm:pt-[96px] lg:pt-[104px] pb-12 sm:pb-16 lg:pb-24 min-h-[calc(100vh-74px)] flex items-center justify-center overflow-hidden select-none ${className}`}
    >
      <div className="w-full max-w-[1440px] xl:max-w-[1640px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
          
          {/* ─── Left Column: Editorial Typography & Reusable Buttons ─── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left"
          >
            {/* Main Headline */}
            <h1 className="font-serif text-[42px] sm:text-[54px] md:text-[62px] lg:text-[68px] xl:text-[76px] font-bold text-[#141414] leading-[1.06] tracking-tight">
              Every Life Has A<br />
              Story.{" "}
              <span className="relative inline-block">
                Every Story
                <span className="absolute left-0 -bottom-0.5 sm:bottom-0.5 w-full h-[2.5px] sm:h-[3px] bg-[#A009E4] rounded-full" />
              </span><br />
              <span className="relative inline-block">
                Matters.
                <span className="absolute left-0 -bottom-0.5 sm:bottom-0.5 w-full h-[2.5px] sm:h-[3px] bg-[#A009E4] rounded-full" />
              </span>
            </h1>

            {/* Quote and Author */}
            <div className="mt-4 sm:mt-5 mb-6 sm:mb-7 space-y-0.5">
              <p className="font-serif italic text-lg sm:text-[22px] text-[#121010] font-medium leading-snug">
                “The best way out is always through.”
              </p>
              <p className="text-[15px] sm:text-[18px] leading-[22px] text-[#121010]/80 font-sans">
                Robert Frost
              </p>
            </div>

            {/* Action Buttons using Reusable FigmaButton (matching Navbar) */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
              <FigmaButton
                to="/how-we-serve"
                variant="primary"
                size="lg"
                ariaLabel="Find Your Pathway"
              >
                Find Your Pathway
              </FigmaButton>

              <FigmaButton
                onClick={handleExploreShow}
                variant="outline"
                size="lg"
                ariaLabel="Explore The Show"
              >
                Explore The Show
              </FigmaButton>
            </div>
          </motion.div>

          {/* ─── Right Column: Rounded Cinema Card ─── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-6 w-full flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[680px] xl:max-w-[760px] aspect-[4/3] sm:aspect-[1.14/1] rounded-[26px] sm:rounded-[34px] lg:rounded-[40px] overflow-hidden bg-[#E2D9C5] shadow-[0_16px_40px_rgba(0,0,0,0.07)] border border-[#2b2118]/10 group">
              <video
                ref={videoRef}
                src={liveVideo.videoUrl}
                poster={liveVideo.posterUrl}
                autoPlay
                muted={isMuted}
                playsInline
                preload="auto"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                onClick={togglePlay}
                className="w-full h-full object-cover cursor-pointer"
              />

              {/* Cinematic Vignette */}
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_65%,rgba(0,0,0,0.18)_100%)]" />

              {/* Top-Right Pill Controls */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-2 pointer-events-auto">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/65 hover:bg-black/85 border border-white/25 text-white text-xs font-sans font-semibold uppercase tracking-wide backdrop-blur-md shadow-lg transition-all cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-[#A009E4] fill-current" />
                      <span>Play</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-sans font-semibold uppercase tracking-wide backdrop-blur-md shadow-lg transition-all cursor-pointer ${
                    isMuted
                      ? "bg-[#A009E4] text-white animate-pulse hover:scale-105"
                      : "bg-black/65 hover:bg-black/85 text-white border border-white/25"
                  }`}
                  aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>Tap for Sound</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-[#A009E4]" />
                      <span>Sound On</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
