import Image from "next/image";
import type { ReactNode } from "react";
import { site, type Photo, type press } from "@/content/site";

/** Marks missing information while the site is a draft. Disappears at launch. */
export function Pending({ children }: { children: ReactNode }) {
  if (!site.draft) return null;
  return <span className="inline-block rounded-md border border-dashed border-accent px-2.5 py-0.5 text-base text-accent">{children}</span>;
}

export function PageHead({ title, children, portrait = false }: { title: string; children: ReactNode; portrait?: boolean }) {
  return (
    <div className={`night relative mb-20 overflow-hidden md:mb-28 ${portrait ? "md:min-h-[34rem]" : ""}`}>
      {portrait && (
        <Image src={site.portrait} alt="" width={2000} height={2000} sizes="(min-width: 768px) 60vw, 1px" className="hero-photo absolute top-0 right-0 hidden h-full w-[62%] object-cover object-[50%_22%] md:block" />
      )}
      <div className="wrap relative pt-36 pb-16 md:pt-48 md:pb-24">
        <h1 className="page-title">{title}</h1>
        <p className={`mt-6 text-xl text-soft md:text-2xl ${portrait ? "max-w-[34ch]" : "max-w-[50ch]"}`}>{children}</p>
      </div>
    </div>
  );
}

export function PhotoFigure({ photo, className = "", frame = "", sizes = "(min-width: 768px) 50vw, 90vw" }: { photo: Photo; className?: string; frame?: string; sizes?: string }) {
  return (
    <figure className={className}>
      <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={sizes} className={`w-full rounded-2xl object-cover ${frame}`} />
      <figcaption className="mt-3 text-base text-soft">{photo.caption}. Photo: {photo.credit}</figcaption>
    </figure>
  );
}

export function Source({ href, label }: { href: string; label: string }) {
  return <a href={href} className="text-link inline-block py-1 text-base" aria-label={`Source: ${label}`}>Source</a>;
}

export function PressList({ items }: { items: typeof press }) {
  return (
    <ul className="mt-8 border-t border-line">
      {items.map((p) => (
        <li key={p.href} className="border-b border-line">
          <a href={p.href} className="grid gap-1 py-6 hover:text-accent md:grid-cols-[15rem_1fr] md:items-baseline">
            <span className="text-base text-soft">{p.outlet}, {p.date}</span>
            <span className="text-xl font-medium">{p.title}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function PressRail({ items }: { items: typeof press }) {
  return (
    <ul className="press-rail" tabIndex={0} aria-label="Press coverage, scrolls sideways">
      {items.map((p) => (
        <li key={p.href}>
          <a href={p.href} className="flex h-full min-h-64 flex-col justify-between gap-8 rounded-2xl bg-raised p-7 transition-colors hover:bg-bronze hover:text-[#1a1512]">
            <span className="display text-2xl">{p.title}</span>
            <span><span className="block font-bold">{p.outlet}</span>{p.date}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
