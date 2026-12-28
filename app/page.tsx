import Image from "next/image";
import { Glass } from "@/components/glass";
import { Logo } from "@/components/logo";
import { PhotoFigure, PressRail } from "@/components/ui";
import { VideoSection } from "@/components/video-section";
import type { Metadata } from "next";
import { awards, companyFacts, education, photos, press, site, story } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const person = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  jobTitle: site.role,
  description: site.intro,
  nationality: { "@type": "Country", name: "Sri Lanka" },
  url: site.url,
  image: `${site.url}${site.portrait}`,
  email: `mailto:${site.email}`,
  sameAs: site.social.map((s) => s.href),
  alumniOf: education.map(([place]) => ({ "@type": "EducationalOrganization", name: place.split(",")[0] })),
  award: awards.map((a) => `${a.name}, ${a.body} (${a.year})`),
  worksFor: {
    "@type": "Organization",
    name: site.company,
    alternateName: "iDealz",
    url: "https://idealz.lk",
    foundingDate: "2012",
    founder: { "@id": `${site.url}/#person` },
    address: { "@type": "PostalAddress", addressLocality: "Colombo", addressCountry: "LK" },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: `${site.name} official website`, inLanguage: "en", about: { "@id": person["@id"] } },
    { "@type": "ProfilePage", url: site.url, isPartOf: { "@id": `${site.url}/#website` }, mainEntity: person },
  ],
};

export default function Home() {
  const latest = press[0];
  const [lead, ...others] = awards.filter((a) => a.home);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <section className="night relative overflow-hidden md:flex md:min-h-svh md:items-center">
        <Image src={site.portrait} alt={`Portrait of ${site.name}`} width={2000} height={2000} preload sizes="(min-width: 768px) 68vw, 100vw" className="hero-photo aspect-square w-full object-cover object-[50%_10%] pt-12 md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[66%] md:pt-0" />
        <div className="wrap relative -mt-20 pb-12 md:mt-0 md:pt-24 md:pb-10">
          <h1 className="hero-name"><span className="block">Mohamed</span> <span className="block">Rifkhan</span></h1>
          <p className="mt-6 text-xl font-semibold text-accent md:max-w-[22ch] xl:max-w-none">{site.calling} · {site.role}, iDealz Lanka</p>
          <p className="mt-4 max-w-[36ch] text-xl text-soft">He began his entrepreneurial journey in 2012 by selling mobile phones online, without a physical storefront, and went on to build iDealz Lanka into an established retail brand with three showrooms across Colombo.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="/biography" className="button">Read his story</a>
            <a href="/recognition" className="button bg-white/12! text-white! hover:bg-white/22!">See his awards</a>
          </div>
        </div>
        <div className="wrap pb-10 md:absolute md:right-[max(2rem,(100vw-78rem)/2)] md:bottom-8 md:mx-0 md:w-80 md:pb-0">
          <Glass className="rounded-2xl">
            <a href={latest.href} className="block p-5"><span className="block text-base text-white/80">Latest, {latest.date}</span><span className="mt-1 block font-semibold leading-snug">{latest.title}</span></a>
          </Glass>
        </div>
      </section>

      <section className="wrap grid items-center gap-14 py-24 md:grid-cols-2 md:gap-20 md:py-36">
        <div className="story space-y-6 md:space-y-8">
          <h2 className="sr-only">His story</h2>
          {story.map((line) => (
            <p key={line}>{line.split("**").map((part, i) => (i % 2 ? <mark key={part}>{part}</mark> : part))}</p>
          ))}
        </div>
        <PhotoFigure photo={photos.marinoStore} frame="aspect-4/3 object-[30%_50%]" />
      </section>

      <section className="night py-20 md:py-28">
        <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="section-title">Listen to him</h2>
          <p className="text-lg text-soft">More on {site.social.slice(0, 3).map((s, i) => <span key={s.name}>{i ? (i === 2 ? " and " : ", ") : ""}<a className="text-link" href={s.href}>{s.name}</a></span>)}</p>
        </div>
        <VideoSection />
      </section>

      <section className="wrap py-24 md:py-36">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-14">
          <h2 className="section-title">Awards</h2>
          <a href="/recognition" className="text-link py-2 font-semibold">All {awards.length} awards</a>
        </div>
        <div className="grid gap-12 md:grid-cols-[6fr_5fr] md:gap-16">
          <div>
            {lead.photo && <PhotoFigure photo={lead.photo} frame="aspect-3/2" />}
            <h3 className="mt-6 text-3xl md:text-4xl">{lead.name}</h3>
            <p className="mt-2 text-xl text-soft">{lead.body}, {lead.year}</p>
          </div>
          <ul className="flex flex-col justify-between gap-8">
            {others.map((a) => (
              <li key={a.year + a.name} className="grid grid-cols-[8.5rem_1fr] items-center gap-6 md:grid-cols-[11rem_1fr]">
                {a.photo ? <Image src={a.photo.src} alt={a.photo.alt} width={a.photo.width} height={a.photo.height} sizes="12rem" className="aspect-4/3 rounded-xl object-cover" /> : <span className="display grid aspect-4/3 place-items-center rounded-xl bg-raised text-4xl text-accent">{a.year}</span>}
                <div><h3 className="text-xl md:text-2xl">{a.name}</h3><p className="mt-1 text-base text-soft">{a.body}, {a.year}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-raised py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-2 md:items-center md:gap-20">
          <div>
            <h2 className="section-title">The company he built</h2>
            <p className="mt-6 max-w-[44ch] text-xl text-soft">Founded as an online venture, iDealz Lanka has since grown into an established technology retailer, offering smartphones, laptops and accessories through its showrooms in Colombo. He is the founder and chairman of the company.</p>
            <a href="/idealz" className="button mt-8">About the company</a>
          </div>
          <div>
            <Logo className="mb-6 h-14" />
            <dl>
              {companyFacts.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-6 border-t border-line py-4">
                  <dt className="text-soft">{label}</dt>
                  <dd className="text-right font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="section-title">In the press</h2>
          <a href="/newsroom" className="text-link py-2 font-semibold">All coverage</a>
        </div>
        <PressRail items={press} />
      </section>

      <section className="flush night border-b border-line py-20 md:py-28">
        <div className="wrap flex flex-wrap items-center justify-between gap-10">
          <h2 className="section-title max-w-[18ch]">Partnerships and enquiries</h2>
          <a href="/contact" className="button">Get in touch</a>
        </div>
      </section>
    </>
  );
}
