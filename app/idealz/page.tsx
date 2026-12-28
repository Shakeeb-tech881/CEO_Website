import type { Metadata } from "next";
import { Logo } from "@/components/logo";
import { PageHead, PhotoFigure } from "@/components/ui";
import { photos } from "@/content/site";


export const metadata: Metadata = { title: "iDealz Lanka", description: "iDealz Lanka, the Colombo retailer of smartphones, laptops and accessories founded in 2012 by Mohamed Rifkhan, and its iDealz Prime and Marino Mall showrooms.", alternates: { canonical: "/idealz" } };

export default function Idealz() {
  return (
    <>
      <PageHead title="iDealz Lanka">A Colombo-based technology retailer specialising in smartphones, laptops and accessories, established and led by its founder and Chairman, Mohamed Rifkhan.</PageHead>
      <section className="wrap grid gap-10 md:grid-cols-2 md:gap-20">
        <div><Logo className="mb-10 h-20" /><h2 className="section-title">Online first, then on the high street</h2></div>
        <div className="max-w-[58ch] space-y-6 text-xl">
          <p>iDealz Lanka began by selling mobile phones online, attracting customers through search engines and social media, with orders delivered to customers across Sri Lanka.</p>
          <p>The business later expanded into physical retail, with three showrooms established across Colombo. These outlets offer smartphones, laptops and accessories from leading brands such as Apple and Samsung, alongside in-store warranty support and after-sales services.</p>
        </div>
      </section>
      <section className="wrap mt-24 md:mt-32">
        <h2 className="section-title">Showrooms</h2>
        <h3 className="mt-12 text-4xl">iDealz Prime</h3>
        <p className="mt-3 max-w-[52ch] text-xl text-soft">Galle Road, Colombo 4. Opened on 17 July 2024, and host of the iPhone 17 launch in 2025 and the Galaxy S26 event in 2026.</p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {[photos.primeCake, photos.primeEntrance].map((p) => <PhotoFigure key={p.src} photo={p} frame="aspect-3/2" sizes="(min-width: 768px) 45vw, 90vw" />)}
        </div>
        <h3 className="mt-20 border-t border-line pt-12 text-4xl">Marino Mall</h3>
        <p className="mt-3 text-xl text-soft">Ground floor, Colombo 03. Opened on 19 September 2018.</p>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {[photos.marinoStore, photos.marinoSign, photos.marinoCake].map((p) => <PhotoFigure key={p.src} photo={p} frame="aspect-3/2" sizes="(min-width: 768px) 30vw, 90vw" />)}
        </div>
        <h3 className="mt-20 border-t border-line pt-12 text-4xl">Liberty Plaza</h3>
        <p className="mt-3 text-xl text-soft">Colombo 03. Opened in 2014.</p>
      </section>
    </>
  );
}
