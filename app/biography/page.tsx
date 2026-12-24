import type { Metadata } from "next";
import { PageHead, PhotoFigure, Source } from "@/components/ui";
import { biography, photos, timeline } from "@/content/site";

export const metadata: Metadata = { title: "Biography", description: "The life and career of Ahamed Rizvi Mohamed Rifkhan, founder of iDealz Lanka." };

export default function Biography() {
  return (
    <>
      <PageHead title="Biography" portrait>{biography[0]}</PageHead>
      <section className="wrap grid gap-12 md:grid-cols-[6fr_5fr] md:gap-20">
        <div className="max-w-[62ch] space-y-6 text-xl">{biography.slice(1).map((p) => <p key={p}>{p}</p>)}</div>
        <PhotoFigure photo={photos.y2016} sizes="(min-width: 768px) 40vw, 90vw" />
      </section>
      <section className="wrap mt-28 md:mt-40">
        <h2 className="section-title">From one website to today</h2>
        <ol className="rail relative mt-14 pl-8 md:pl-14">
          {timeline.map((t) => (
            <li key={t.title} className="grid gap-x-10 gap-y-2 pb-16 last:pb-2 md:grid-cols-[12rem_1fr]">
              <p className="year display text-5xl leading-none text-accent md:text-7xl">{t.year}</p>
              <div className="md:pt-2">
                <h3 className="text-2xl md:text-3xl">{t.title}</h3>
                <p className="mt-2 max-w-[52ch] text-soft">{t.text}</p>
                <Source href={t.source} label={t.title} />
                {t.photo && <PhotoFigure photo={t.photo} className="mt-6 max-w-xl" frame="aspect-3/2" sizes="(min-width: 768px) 36rem, 85vw" />}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
