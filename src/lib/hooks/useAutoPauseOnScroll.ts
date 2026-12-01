import React, { useEffect, useRef } from 'react';

interface AutoPauseOptions {
  threshold?: number;
  autoResumeMuted?: boolean;
  defaultUnmuted?: boolean;
}

/**
 * Automatically pauses video when scrolled out of view and resumes playback when visible.
 * Defaults to unmuted audio with automatic browser-autoplay-policy fallback and first-gesture unmute.
 */
export function useAutoPauseOnScroll(
  videoRef: React.RefObject<HTMLVideoElement | null>,
  setIsPlaying?: React.Dispatch<React.SetStateAction<boolean>>,
  setIsMuted?: React.Dispatch<React.SetStateAction<boolean>>,
  options: AutoPauseOptions = {}
) {
  const { threshold = 0.2, autoResumeMuted = false, defaultUnmuted = true } = options;
  const userMutedRef = useRef<boolean>(!defaultUnmuted);
  const policyBlockedRef = useRef<boolean>(false);
  const isVisibleRef = useRef<boolean>(false);
  const internalMuteChangeRef = useRef<boolean>(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const setVideoMutedSafely = (muted: boolean) => {
      internalMuteChangeRef.current = true;
      video.muted = muted;
      if (setIsMuted) setIsMuted(muted);
      queueMicrotask(() => {
        internalMuteChangeRef.current = false;
      });
    };

    const handleVolumeChange = () => {
      if (internalMuteChangeRef.current) return;
      userMutedRef.current = video.muted;
      if (!video.muted) {
        policyBlockedRef.current = false;
      }
      if (setIsMuted) setIsMuted(video.muted);
    };

    const tryPlayWithDesiredSound = () => {
      if (video.ended) return;
      const wantMuted = userMutedRef.current;
      setVideoMutedSafely(wantMuted);

      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            policyBlockedRef.current = false;
            if (setIsPlaying) setIsPlaying(true);
          })
          .catch(() => {
            // Browser blocked unmuted autoplay before user gesture: fall back to muted play
            if (!wantMuted) {
              policyBlockedRef.current = true;
              setVideoMutedSafely(true);
              video
                .play()
                .then(() => {
                  if (setIsPlaying) setIsPlaying(true);
                })
                .catch(() => {
                  if (setIsPlaying) setIsPlaying(false);
                });
            } else if (setIsPlaying) {
              setIsPlaying(false);
            }
          });
      }
    };

    const handleFirstGesture = () => {
      if (policyBlockedRef.current && !userMutedRef.current && isVisibleRef.current) {
        policyBlockedRef.current = false;
        setVideoMutedSafely(false);
        if (video.paused) {
          video.play().then(() => {
            if (setIsPlaying) setIsPlaying(true);
          }).catch(() => {});
        }
      }
    };

    video.addEventListener('volumechange', handleVolumeChange);
    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
          if (!entry.isIntersecting) {
            // Scrolled out of view into another section: pause & mute immediately
            video.pause();
            setVideoMutedSafely(true);
            if (setIsPlaying) setIsPlaying(false);
          } else if (autoResumeMuted) {
            tryPlayWithDesiredSound();
          }
        });
      },
      { threshold }
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener('volumechange', handleVolumeChange);
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, [videoRef, setIsPlaying, setIsMuted, threshold, autoResumeMuted, defaultUnmuted]);
}

export default useAutoPauseOnScroll;
