import type { Metadata } from "next";
import { PageHead, PhotoFigure } from "@/components/ui";
import { photos, site } from "@/content/site";

export const metadata: Metadata = { title: "Photos", description: "Photographs of Mohamed Rifkhan at awards, launches and events." };

export default function Media() {
  return (
    <>
      <PageHead title="Photos">Awards, launches and events, from 2015 to today. For his videos, follow him on {site.social.slice(0, 3).map((s, i) => <span key={s.name}>{i ? (i === 2 ? " and " : ", ") : ""}<a className="text-link" href={s.href}>{s.name}</a></span>)}.</PageHead>
      <section className="wrap">
        <div className="gap-6 space-y-10 md:columns-2 *:break-inside-avoid">
          {Object.values(photos).reverse().map((p) => <PhotoFigure key={p.src} photo={p} />)}
        </div>
      </section>
    </>
  );
}
