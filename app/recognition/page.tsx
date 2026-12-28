import type { Metadata } from "next";
import Image from "next/image";
import { PageHead, PhotoFigure } from "@/components/ui";
import { awards, awardWall, type Award } from "@/content/site";

export const metadata: Metadata = { title: "Awards", description: "Every award received by Mohamed Rifkhan and iDealz Lanka, from Samsung, Huawei and OPPO partner awards to Asia's Mobile Icon of the Year 2023, with photos.", alternates: { canonical: "/recognition" } };

const years = [...new Set(awards.map((a) => a.year))];
const anchor = (year: string) => `y${year.replace("–", "-")}`;

export default function Recognition() {
  return (
    <>
      <PageHead title="Awards">Awards and recognitions received by him and the company under his leadership, listed in reverse chronological order.</PageHead>

      <section className="wrap grid gap-12 md:grid-cols-[5fr_7fr] md:gap-20">
        <PhotoFigure photo={awardWall} frame="aspect-4/5 object-bottom" sizes="(min-width: 768px) 40vw, 90vw" />
        <div>
          <h2 className="section-title">At a glance</h2>
          <ul className="mt-8 border-t border-line">
            {years.map((year) => (
              <li key={year} className="grid grid-cols-[4.5rem_1fr] gap-4 border-b border-line py-3 md:grid-cols-[6rem_1fr]">
                <a href={`#${anchor(year)}`} className="text-xl font-bold text-accent hover:underline">{year.replace("–", "–\u200b")}</a>
                <ul className="space-y-1">
                  {awards.filter((a) => a.year === year).map((a) => (
                    <li key={a.name}><span className="font-semibold">{a.name}</span> <span className="block text-base text-soft">{a.body}</span></li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {years.map((year) => {
        const list = awards.filter((a) => a.year === year);
        return (
          <section key={year} id={anchor(year)} className="wrap mt-20 scroll-mt-28 border-t border-line pt-10 md:mt-28">
            <h2 className="section-title mb-8 text-accent md:mb-10">{year}</h2>
            <ol className={list.length > 1 ? "grid gap-x-10 gap-y-16 md:grid-cols-2" : ""}>
              {list.map((a) => <AwardItem key={a.name} award={a} wide={list.length === 1} />)}
            </ol>
          </section>
        );
      })}
    </>
  );
}

function AwardItem({ award: a, wide }: { award: Award; wide: boolean }) {
  return (
    <li className={wide ? "grid gap-8 md:grid-cols-2 md:gap-16" : ""}>
      {a.photo && <PhotoFigure photo={a.photo} frame="aspect-3/2" />}
      <div className={wide ? "" : "mt-5"}>
        <h3 className={wide ? "text-3xl md:text-5xl" : "text-3xl"}>{a.name}</h3>
        <p className="mt-3 text-xl font-semibold">{a.body}</p>
        <p className="mt-2 max-w-[46ch] text-soft">{a.date && <span className="font-semibold text-ink">{a.date}. </span>}{a.detail}</p>
        {a.source && <a href={a.source} className="text-link mt-1 inline-block py-1 text-base" aria-label={`${a.sourceLabel ?? "Source"}: ${a.name}`}>{a.sourceLabel ?? "Source"}</a>}
        {a.more && (
          <ul className="mt-5 grid grid-cols-4 gap-2" aria-label={`More photos: ${a.name}`}>
            {a.more.map(([file, alt]) => (
              <li key={file}>
                <a href={`/photos/${file}.jpg`} className="block overflow-hidden rounded-lg">
                  <Image src={`/photos/${file}.jpg`} alt={alt} width={400} height={400} sizes="(min-width: 768px) 10rem, 22vw" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-105" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
      {a.clips && (
        <ul className="grid gap-6 md:col-span-2 md:grid-cols-2" aria-label="Award night videos">
          {a.clips.map((c) => (
            <li key={c.file}>
              <video controls playsInline preload="none" poster={`/videos/${c.file}.jpg`} src={`/videos/${c.file}.mp4`} aria-label={c.title} className="aspect-video w-full rounded-2xl bg-black" />
              <p className="mt-3 text-base text-soft">{c.title}</p>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
