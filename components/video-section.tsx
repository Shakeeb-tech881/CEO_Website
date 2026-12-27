import { site, videos as all } from "@/content/site";
import { PlayIcon, VideoCard } from "./video";

/** One large video, then a sideways row of short vertical ones. Edit the list in content/site.ts. */
export function VideoSection() {
  const videos = all.filter((v) => v.home);
  const main = videos.find((v) => v.shape === "wide");
  const rest = videos.filter((v) => v.shape === "tall");
  if (!videos.length && !site.draft) return null;

  if (videos.length && !main) {
    return <ul className="wrap grid max-w-3xl grid-cols-2 gap-4 md:gap-6">{rest.map((v) => <li key={v.youtube}><VideoCard video={v} /></li>)}</ul>;
  }
  return (
    <>
      <div className="wrap">{main ? <VideoCard video={main} /> : !videos.length && <EmptySlot shape="aspect-video" label="Main video: interview or message" />}</div>
      <ul className="press-rail reel-rail mt-5" tabIndex={0} aria-label="More videos, scrolls sideways">
        {videos.length
          ? rest.map((v) => <li key={v.youtube}><VideoCard video={v} /></li>)
          : ["Speech", "Award night", "Phone launch", "Showroom visit", "Behind the scenes"].map((label) => <li key={label}><EmptySlot shape="aspect-9/16" label={label} /></li>)}
      </ul>
    </>
  );
}

function EmptySlot({ shape, label }: { shape: string; label: string }) {
  return (
    <div className={`relative grid place-items-center rounded-2xl border border-dashed border-line bg-raised ${shape}`}>
      <PlayIcon />
      <p className="absolute inset-x-5 bottom-4 text-lg leading-tight font-semibold">{label}<span className="block text-base font-normal text-soft">Video to be supplied</span></p>
    </div>
  );
}
