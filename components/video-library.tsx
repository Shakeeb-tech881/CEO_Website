"use client";

import { useState } from "react";
import { videos } from "@/content/site";
import { VideoCard } from "./video";

const groups = ["All", ...new Set(videos.map((v) => v.group))] as const;

/** Every video, with buttons to narrow the list by subject. */
export function VideoLibrary() {
  const [group, setGroup] = useState<(typeof groups)[number]>("All");
  const shown = videos.filter((v) => group === "All" || v.group === group);

  return (
    <div className="wrap">
      <div role="group" aria-label="Filter videos" className="mb-6 flex flex-wrap gap-2">
        {groups.map((g) => (
          <button key={g} type="button" aria-pressed={g === group} onClick={() => setGroup(g)} className="min-h-11 cursor-pointer rounded-full border border-line px-5 font-semibold aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper">
            {g}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{shown.length} videos shown</p>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {shown.map((v) => <li key={v.youtube} className={v.shape === "wide" ? "col-span-full" : ""}><VideoCard video={v} /></li>)}
      </ul>
    </div>
  );
}
