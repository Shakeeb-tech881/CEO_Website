import type { Metadata } from "next";
import { PageHead, PhotoFigure } from "@/components/ui";
import { VideoLibrary } from "@/components/video-library";
import { photos, site } from "@/content/site";

export const metadata: Metadata = { title: "Videos & photos", description: "Videos and photographs of Mohamed Rifkhan at awards, launches and events." };

export default function Media() {
  return (
    <>
      <PageHead title="Videos & photos">Interviews, awards and launches, from 2015 to today.</PageHead>
      <section><h2 className="wrap section-title mb-8">Videos</h2><VideoLibrary />
        <p className="wrap mt-6 text-xl">See more on {site.social.slice(0, 3).map((s, i) => <span key={s.name}>{i ? (i === 2 ? " and " : ", ") : ""}<a className="text-link" href={s.href}>{s.name}</a></span>)}.</p>
      </section>
      <section className="wrap mt-24 md:mt-32">
        <h2 className="section-title mb-8">Photos</h2>
        <div className="gap-6 space-y-10 md:columns-2 *:break-inside-avoid">
          {Object.values(photos).reverse().map((p) => <PhotoFigure key={p.src} photo={p} />)}
        </div>
      </section>
    </>
  );
}
