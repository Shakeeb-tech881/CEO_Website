import type { Metadata } from "next";
import { Logo } from "@/components/logo";
import { PageHead, Pending, PhotoFigure } from "@/components/ui";
import { photos } from "@/content/site";


export const metadata: Metadata = { title: "iDealz Lanka", description: "How iDealz Lanka grew from an online phone seller into a Colombo showroom business." };

export default function Idealz() {
  return (
    <>
      <PageHead title="iDealz Lanka">A Colombo retailer of smartphones, laptops and accessories, founded by Mohamed Rifkhan and chaired by him.</PageHead>
      <section className="wrap grid gap-10 md:grid-cols-2 md:gap-20">
        <div><Logo className="mb-10 h-20" /><h2 className="section-title">Online first, then on the high street</h2></div>
        <div className="max-w-[58ch] space-y-6 text-xl">
          <p>iDealz Lanka sold its first phones online. Customers found it through search and social media, and orders were delivered across the island.</p>
          <p>The showrooms came later, and he has opened three in Colombo. They sell smartphones, laptops and accessories from brands including Apple and Samsung, and provide store warranty and after-sales service.</p>
        </div>
      </section>
      <section className="wrap mt-24 md:mt-32">
        <h2 className="section-title">Showrooms</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
          <PhotoFigure photo={photos.y2025} frame="aspect-4/5 object-top" />
          <div className="flex flex-col justify-center gap-10">
            <div>
              <h3 className="text-4xl">iDealz Prime</h3>
              <p className="mt-3 max-w-[44ch] text-xl text-soft">Galle Road, Colombo. Host of the iPhone 17 launch in 2025 and the Galaxy S26 event in 2026.</p>
            </div>
            <div className="border-t border-line pt-10">
              <h3 className="text-4xl">Marino Mall</h3>
              <p className="mt-3 text-xl text-soft">Ground floor, Colombo 3. Opened on 19 September 2018.</p>
            </div>
          </div>
        </div>
        <h3 className="mt-20 mb-8 text-3xl md:text-4xl">Marino Mall opening day</h3>
        <div className="grid gap-8 md:grid-cols-3">
          {[photos.marinoStore, photos.marinoSign, photos.marinoCake].map((p) => <PhotoFigure key={p.src} photo={p} frame="aspect-3/2" sizes="(min-width: 768px) 30vw, 90vw" />)}
        </div>
        <p className="mt-10"><Pending>Full list of current showrooms to be supplied</Pending></p>
      </section>
    </>
  );
}
