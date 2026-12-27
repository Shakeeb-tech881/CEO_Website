import type { Metadata } from "next";
import { Anek_Latin } from "next/font/google";
import { Header } from "@/components/header";
import { nav, site } from "@/content/site";
import "./globals.css";

// One family, using its condensed width for headlines. It has a Tamil sibling.
const anek = Anek_Latin({ variable: "--font-anek", subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.calling} and ${site.role} of iDealz Lanka`, template: `%s | ${site.shortName}` },
  description: site.intro,
  applicationName: `${site.name} official website`,
  authors: [{ name: `Office of ${site.name}` }],
  keywords: ["Mohamed Rifkhan", "Rifkhan", "iDealz Lanka", "iDealz Chairman", "Sri Lankan entrepreneur", "iDealz Prime", "R17"],
  robots: site.draft ? { index: false, follow: false } : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: { type: "profile", siteName: site.name, locale: "en_LK", firstName: "Mohamed", lastName: "Rifkhan" },
  twitter: { card: "summary_large_image" },
};

const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}document.documentElement.dataset.theme=t||"light"})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${anek.variable} antialiased`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a href="#main" className="fixed top-2 left-2 z-60 -translate-y-20 rounded-lg bg-ink px-4 py-2 text-paper focus:translate-y-0">Skip to content</a>
        <Header />
        <main id="main" className="not-has-[.flush]:pb-28">{children}</main>
        <footer className="night py-14">
          <div className="wrap flex flex-col justify-between gap-8 md:flex-row">
            <div>
              <p className="text-xl font-bold">{site.name}</p>
              <p className="text-soft">{site.calling}. {site.role}, {site.company}</p>
              {site.draft && <p className="mt-4 text-accent">Draft for review. Not yet approved for publication.</p>}
            </div>
            <div className="text-base"><p className="font-semibold">Follow him</p>{site.social.map((s) => <a key={s.name} href={s.href} className="block py-1.5 hover:text-accent">{s.name}</a>)}</div>
            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 text-base">
              {nav.map((n) => <a key={n.href} href={n.href} className="py-2 hover:text-accent">{n.label}</a>)}
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
