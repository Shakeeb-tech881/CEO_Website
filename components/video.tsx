"use client";

import { useState } from "react";
import type { Video } from "@/content/site";

/** Shows a still image first and loads YouTube only when someone presses play. */
export function VideoCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const frame = `@container relative block w-full overflow-hidden rounded-2xl bg-raised ${video.shape === "tall" ? "aspect-9/16" : "aspect-video"}`;

  if (playing) {
    return (
      <iframe
        className={frame}
        src={`https://www.youtube-nocookie.com/embed/${video.youtube}?autoplay=1&rel=0`}
        title={video.title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${video.title}`} className={`${frame} group cursor-pointer text-left`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://i.ytimg.com/vi/${video.youtube}/${video.still ?? (video.shape === "tall" ? "oardefault" : "maxresdefault")}.jpg`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <span className="absolute inset-0 bg-linear-to-t from-black/90 to-transparent to-65%" />
      <PlayIcon className="absolute top-[36%] left-1/2 -translate-1/2 transition-transform group-hover:scale-110 @[13rem]:top-1/2" />
      <span className="absolute inset-x-3 bottom-3 text-base leading-tight font-semibold text-white @[13rem]:inset-x-5 @[13rem]:bottom-4 @[13rem]:text-lg"><span className="mb-1 block text-sm leading-tight @[13rem]:text-base font-normal text-white/85">{video.label}</span>{video.title}</span>
    </button>
  );
}

export function PlayIcon({ className = "" }: { className?: string }) {
  return (
    <span className={className}>
      <span className="glass grid size-16 place-items-center rounded-full @max-[13rem]:size-12 md:size-20">
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z" fill="currentColor" /></svg>
      </span>
    </span>
  );
}
