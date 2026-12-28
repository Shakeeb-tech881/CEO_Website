import type { Metadata } from "next";
import { PageHead, Pending } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact", description: "Contact the office of Mohamed Rifkhan, Chairman of iDealz Lanka, for business partnerships, media and event enquiries.", alternates: { canonical: "/contact" } };

export default function Contact() {
  const rows = [
    ["Email", site.email && <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a>],
    ["Based in", site.location],
    ...site.social.map((s) => [s.name, <a key={s.name} className="text-link" href={s.href}>{s.handle}</a>] as const),
  ] as const;
  return (
    <>
      <PageHead title="Contact" portrait>For business collaborations, media requests and event-related enquiries, please contact his office directly.</PageHead>
      <dl className="wrap">
        {rows.filter(([, value]) => value || site.draft).map(([label, value]) => (
          <div key={label} className="grid gap-2 border-t border-line py-7 md:grid-cols-[15rem_1fr] md:items-baseline">
            <dt className="text-soft">{label}</dt>
            <dd className="text-2xl font-medium">{value || <Pending>{label} to be supplied</Pending>}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
