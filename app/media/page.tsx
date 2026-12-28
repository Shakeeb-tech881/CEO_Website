import type { Metadata } from "next";
import { PageHead, PhotoFigure } from "@/components/ui";
import { type Photo, photos, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Photos",
  description: "Photographs of Mohamed Rifkhan, Chairman of iDealz Lanka, at awards, showroom openings and phone launches, from 2013 to today.",
  alternates: { canonical: "/media" },
};

/** The photo's year: its own year field, or the last year named in its caption. */
const yearOf = (p: Photo) => p.year ?? p.caption.match(/(?:19|20)\d{2}(?!.*(?:19|20)\d{2})/)?.[0] ?? "Other";

export default function Media() {
  const byYear = new Map<string, Photo[]>();
  for (const p of Object.values(photos).reverse()) byYear.set(yearOf(p), [...(byYear.get(yearOf(p)) ?? []), p]);

  return (
    <>
      <PageHead title="Photos">A chronological overview of his awards, product launches and notable events, listed from newest to oldest. Follow him on {site.social.slice(0, 3).map((s, i) => <span key={s.name}>{i ? (i === 2 ? " and " : ", ") : ""}<a className="text-link" href={s.href}>{s.name}</a></span>)} for his latest videos and updates.</PageHead>
      {[...byYear].map(([year, list]) => (
        <section key={year} className="wrap mt-16 first-of-type:mt-0 md:mt-24" aria-labelledby={`p${year}`}>
          <h2 id={`p${year}`} className="display mb-8 border-t border-line pt-8 text-5xl text-accent md:text-6xl">{year}</h2>
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
            {list.map((p) => <PhotoFigure key={p.src} photo={p} frame={`aspect-3/2 ${p.height > p.width ? "object-[50%_72%]" : ""}`} />)}
          </div>
        </section>
      ))}
    </>
  );
}
