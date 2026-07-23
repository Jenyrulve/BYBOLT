"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type VideoSource = {
  src: string;
  type: string;
};

type BackgroundVideoProps = {
  alt: string;
  className?: string;
  poster: string;
  posterPosition?: string;
  priority?: boolean;
  sources: VideoSource[];
};

export function BackgroundVideo({
  alt,
  className = "",
  poster,
  posterPosition = "50% 50%",
  priority = false,
  sources,
}: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean };
      }
    ).connection;

    if (connection?.saveData && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.hidden = true;
    }
  }, []);

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <Image
        alt={alt}
        className="object-cover"
        fill
        priority={priority}
        sizes="100vw"
        src={poster}
        style={{ objectPosition: posterPosition }}
      />
      {sources.length > 0 && !videoFailed ? (
        <video
          aria-hidden="true"
          autoPlay
          className="home-background-video absolute inset-0 size-full object-cover"
          loop
          muted
          onError={() => setVideoFailed(true)}
          playsInline
          poster={poster}
          preload="metadata"
          ref={videoRef}
          style={{ objectPosition: posterPosition }}
        >
          {sources.map((source) => (
            <source key={source.src} src={source.src} type={source.type} />
          ))}
        </video>
      ) : null}
    </div>
  );
}
