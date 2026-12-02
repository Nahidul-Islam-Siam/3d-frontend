import { useState, useRef } from 'react';
import { useAutoPauseOnScroll } from '@/lib/hooks/useAutoPauseOnScroll';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import docVideo from '@/assets/experience-story/experience-story-2.mp4';
import { usePublicVideoSlot } from '@/lib/hooks/usePublicCms';

export interface DocumentaryVideoSectionProps {
  id?: string;
  className?: string;
}

export default function DocumentaryVideoSection({ 
  id = "documentary-video", 
  className = "" 
}: DocumentaryVideoSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  // Auto pause when scrolling past; unmuted by default when visible (never auto-restarts after ending)
  useAutoPauseOnScroll(videoRef, setIsPlaying, setIsMuted, { autoResumeMuted: true });

  const liveVideo = usePublicVideoSlot({
    pagePaths: ['/experience-the-story', '/experience-story', '/about'],
    slotMatchers: ['documentary', 'story-2', 'second'],
    slotIndex: 1,
    fallbackUrl: docVideo,
  });

  const toggleMute = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      if (video.ended) video.currentTime = 0;
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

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

  return (
    <section 
      id={id}
      className={`relative w-full bg-[#FAF4E6] flex items-center justify-center overflow-hidden select-none ${className} py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8`}
    >
      {/* ─── Inset Rounded Video Card (Exact Figma Image 4 Layout) ─── */}
      <div className="relative w-full max-w-[1240px] xl:max-w-[1300px] mx-auto">
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] lg:aspect-[16/8.5] rounded-[24px] sm:rounded-[36px] overflow-hidden shadow-2xl bg-black flex items-center justify-center group">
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
            className="w-full h-full object-cover cursor-pointer"
            onClick={togglePlay}
          />

          {/* Top-Right Pill Controls (Play/Pause + Sound On/Tap for Sound) */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 flex items-center gap-2.5 pointer-events-auto">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              className="flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-black/70 hover:bg-black/90 border border-white/30 text-white text-xs font-sans font-semibold tracking-wide uppercase transition-all backdrop-blur-md shadow-xl cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-white" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#970BCC] fill-current" />
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute video sound" : "Mute video sound"}
              className={`flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-sans font-semibold tracking-wide uppercase transition-all backdrop-blur-md shadow-xl cursor-pointer ${
                isMuted
                  ? 'bg-gradient-to-r from-[#970BCC] to-[#7E09AB] text-white shadow-[0_0_20px_rgba(151, 11, 204,0.5)] hover:scale-105 animate-pulse'
                  : 'bg-black/70 hover:bg-black/90 text-white border border-white/30'
              }`}
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-white" />
                  <span>Tap for Sound</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#970BCC]" />
                  <span>Sound On</span>
                </>
              )}
            </button>
          </div>

          {/* Ambient Subtle Vignette */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_60%,rgba(0,0,0,0.3)_100%)]" />
        </div>
      </div>
    </section>
  );
}
