"use client";
import { useEffect, useRef } from "react";

interface VideoBackgroundProps {
  isPlaying: boolean;
}

export default function VideoBackground({ isPlaying }: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.muted = false;
        videoRef.current.play().catch(() => {
          if (videoRef.current) videoRef.current.muted = true;
          videoRef.current?.play();
        });
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying]);

  return (
    <div className="fixed inset-0 w-screen h-screen z-0 overflow-hidden pointer-events-none bg-brand-dark">
      <video
        ref={videoRef}
        src="/background.mp4"
        loop
        muted
        playsInline
        className="w-full h-full object-cover object-center scale-[1.02]"
      />
      {/* Vinyet Gelap Berlapis (Cinematic Overlay) */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-transparent to-brand-dark opacity-80" />
    </div>
  );
}