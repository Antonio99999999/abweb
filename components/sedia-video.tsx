"use client";

import { useEffect, useRef, useState } from "react";

export function SediaVideo({
  mp4,
  webm,
  poster,
  caption,
  title,
  className = "",
}: {
  mp4: string;
  webm: string;
  poster: string;
  caption: string;
  title?: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  // Se l'utente mette in pausa, lo scroll non deve far ripartire il video da solo.
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const node = videoRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPaused.current) node.play().catch(() => {});
        } else node.pause();
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const node = videoRef.current;
    if (!node) return;
    if (node.paused) {
      userPaused.current = false;
      node.play().catch(() => {});
    } else {
      userPaused.current = true;
      node.pause();
    }
  }

  return (
    <figure className={`sedia-video-frame ${className}`}>
      <div className="sedia-video-wrap">
        <video
          ref={videoRef}
          className="sedia-video"
          muted
          playsInline
          loop
          preload="none"
          poster={poster}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src={webm} type="video/webm" />
          <source src={mp4} type="video/mp4" />
        </video>
        {/* UI: Video toggle — pausa/riproduci sempre disponibile (WCAG 2.2.2) */}
        <button
          type="button"
          className={`sedia-video-toggle${playing ? " is-playing" : ""}`}
          onClick={toggle}
          aria-label={playing ? `Metti in pausa il video${title ? `: ${title}` : ""}` : `Riproduci il video${title ? `: ${title}` : ""}`}
        >
          <span aria-hidden className="sedia-video-icon" />
        </button>
        <figcaption className="sedia-video-caption">
          {title && <strong className="sedia-video-caption-title">{title}</strong>}
          {caption}
        </figcaption>
      </div>
    </figure>
  );
}
