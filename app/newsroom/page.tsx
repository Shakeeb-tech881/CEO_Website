import type { Metadata } from "next";
import { CopyButton } from "@/components/copy-button";
import { PageHead, Pending, PressList } from "@/components/ui";
import { biography, press } from "@/content/site";

export const metadata: Metadata = { title: "Newsroom", description: "News coverage of Mohamed Rifkhan and iDealz Lanka from Daily FT, Hiru News, Newswire and Lanka Business News, with a short biography for journalists.", alternates: { canonical: "/newsroom" } };

export default function Newsroom() {
  return (
    <>
      <PageHead title="Newsroom">Published coverage, and a short biography for journalists and event organisers.</PageHead>
      <section className="wrap"><h2 className="section-title">Coverage</h2><PressList items={press} /></section>
      <section className="wrap mt-24 md:mt-32">
        <div className="grid gap-10 rounded-2xl bg-raised p-7 md:grid-cols-[2fr_3fr] md:p-14">
          <div>
            <h2 className="section-title">For the media</h2>
            <p className="mt-5"><Pending>Official photos to be supplied</Pending></p>
          </div>
          <div>
            <p className="text-xl">{biography[0]} {biography[2]}</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <CopyButton text={`${biography[0]} ${biography[2]}`} />
              <a href="/biography.txt" download="mohamed-rifkhan-biography.txt" className="text-link py-2">Download the full biography</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
