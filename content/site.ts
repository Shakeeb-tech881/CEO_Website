/**
 * All editable content lives here.
 * Every dated fact links to the article that reports it.
 * Set `draft` to false only after Mr. Rifkhan approves the text:
 * it hides the "to be supplied" notes and lets search engines index the site.
 */
export const site = {
  draft: false,
  /** The live address. Set NEXT_PUBLIC_SITE_URL in Vercel once a custom domain is connected; until then Vercel's own address is used. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  name: "Ahamed Rizvi Mohamed Rifkhan",
  shortName: "Mohamed Rifkhan",
  role: "Chairman, CEO & Managing Director",
  company: "iDealz Lanka (Pvt) Ltd",
  intro:
    "Founder of iDealz Lanka, the mobile phone retailer he started online in 2012 and grew into showrooms across Colombo.",
  portrait: "/portrait.webp",
  email: "rifkhan84@gmail.com",
  address: "No. 86, Galle Road, Colombo 04",
  social: [
    { name: "Instagram", handle: "@rifkhan.17", href: "https://www.instagram.com/rifkhan.17/" },
    { name: "YouTube", handle: "@Rifkhan.17", href: "https://www.youtube.com/@Rifkhan.17" },
    { name: "TikTok", handle: "@rifkhan_1", href: "https://www.tiktok.com/@rifkhan_1" },
    { name: "LinkedIn", handle: "rifkhan17", href: "https://www.linkedin.com/in/rifkhan17/" },
  ],
};

export const nav = [
  { href: "/biography", label: "Biography" },
  { href: "/recognition", label: "Awards" },
  { href: "/media", label: "Videos & photos" },
  { href: "/newsroom", label: "Press" },
  { href: "/idealz", label: "Company" },
  { href: "/contact", label: "Contact" },
];

export type Video = {
  title: string;
  /** Small line above the title, such as "Podcast" or "Launch". */
  label: string;
  /** The code after "v=", "youtu.be/" or "shorts/" in the YouTube link. */
  youtube: string;
  /** "tall" for Shorts and reels, "wide" for normal videos. */
  shape: "wide" | "tall";
  /** Filter button it appears under on the Videos page. */
  group: "Story" | "Podcasts" | "Launches" | "Family" | "Life" | "Cars";
  /** Also show it on the home page. */
  home?: boolean;
  /** Picks a different still image from YouTube when the usual one does not suit. */
  still?: "maxresdefault" | "maxres1";
};

/**
 * ADD VIDEOS HERE. The first "wide" video becomes the large one. Example:
 * { group: "Podcasts", label: "Podcast", title: "Building a business", youtube: "abc123XYZ00", shape: "wide" },
 */
export const videos: Video[] = [
  { group: "Launches", label: "iPhone Duo", title: "The masterpiece arrived", youtube: "UsKG5lseATQ", shape: "wide", still: "maxres1", home: true },
  { group: "Story", label: "AI-made film, 5 minutes", title: "One in a million", youtube: "Qq9Qx5Xd-3Y", shape: "tall", still: "maxresdefault", home: true },
  { group: "Podcasts", label: "Podcast", title: "Most people realise this too late in life", youtube: "e2eHaTMm3CE", shape: "tall", home: true },
  { group: "Podcasts", label: "Podcast, in Sinhala", title: "Sometimes you have to let people go", youtube: "60xUHhnpwBQ", shape: "tall", home: true },
  { group: "Launches", label: "HELLO18 launch", title: "Sri Lanka witnessed something extraordinary", youtube: "QCEWkedFx5c", shape: "tall", home: true },
  { group: "Story", label: "His journey", title: "Rome wasn’t built in a day", youtube: "4NUUL-H0g2I", shape: "tall", home: true },
  { group: "Cars", label: "Rolls-Royce Ghost", title: "Some moments carry the weight of years of dua", youtube: "bgcIAwjKPu0", shape: "tall" },
  { group: "Launches", label: "First look", title: "iPhone Duo", youtube: "OaDXewZujxs", shape: "tall", home: true },
  { group: "Life", label: "Discipline", title: "The strongest version of yourself", youtube: "kP15yuxOq60", shape: "tall" },
  { group: "Family", label: "Most watched", title: "Love is in the little things", youtube: "JmK6nVJ3z48", shape: "tall" },
  { group: "Launches", label: "HELLO18 launch", title: "One launch, countless unforgettable moments", youtube: "81Ezf88zICg", shape: "tall", home: true },
  { group: "Cars", label: "Rolls-Royce Ghost", title: "Not every dream comes in colour", youtube: "_jF0oOl4yj0", shape: "tall" },
  { group: "Story", label: "Gratitude", title: "Alhamdulillah", youtube: "KFl1zUAbESs", shape: "tall" },
  { group: "Story", label: "R17", title: "No introduction needed", youtube: "f5138evTOkA", shape: "tall" },
  { group: "Family", label: "Fatherhood", title: "The greatest blessing Allah trusted me with", youtube: "Twa3spWVHPM", shape: "tall" },
  { group: "Family", label: "Fatherhood", title: "A father doesn’t always say he loves you", youtube: "0IszxxupVBs", shape: "tall" },
  { group: "Family", label: "His mother", title: "A gift for her", youtube: "odowbZbtiKI", shape: "tall" },
  { group: "Life", label: "Travel", title: "Words of wisdom", youtube: "eQkh0SXGLNI", shape: "tall" },
  { group: "Life", label: "Grindelwald, Switzerland", title: "Addicted to tea", youtube: "NkL7OtQUpq0", shape: "tall" },
  { group: "Life", label: "Music", title: "Music heals", youtube: "arJssaAW9vo", shape: "tall" },
  { group: "Life", label: "Tamil", title: "Kannadi Poove", youtube: "-vyVPVbTPT4", shape: "tall" },
  { group: "Cars", label: "Ferrari 488 Spider", title: "One last dance", youtube: "LEnK20Sp4_0", shape: "tall" },
  { group: "Cars", label: "Ferrari 488 Spider", title: "Behind the wheel", youtube: "MrQLYJt-uZ8", shape: "tall" },
  { group: "Cars", label: "Ferrari 488 Spider", title: "Sunday sunlight", youtube: "rtEcE9xpfJc", shape: "tall" },
  { group: "Cars", label: "Ferrari", title: "“You’re a very good person”", youtube: "lwDRLqdp01w", shape: "tall" },
  { group: "Cars", label: "Ferrari 488 Spider", title: "On the road in Colombo", youtube: "MyfXAcHeznM", shape: "tall" },
  { group: "Cars", label: "Ferrari 488 Spider", title: "A quick pass", youtube: "DWEEXWfl11o", shape: "tall" },
  { group: "Cars", label: "Ferrari", title: "After dark", youtube: "IcidkgpzOPg", shape: "tall" },
  { group: "Cars", label: "Ferrari", title: "City lights", youtube: "0mMV6frjhqQ", shape: "wide" },
];

export type Photo = { src: string; width: number; height: number; alt: string; caption: string; credit: string };

/** Press photos. Confirm permission with each publisher before launch. */
export const photos = {
  oppoTrip: { src: "/photos/oppo-singapore.jpg", width: 768, height: 512, alt: "Mohamed Rifkhan on stage holding an oversized OPPO boarding pass to Singapore", caption: "OPPO partner event", credit: "Office of Mohamed Rifkhan" },
  samsungChallenge: { src: "/photos/samsung-challenge-trophy.jpg", width: 768, height: 511, alt: "Mohamed Rifkhan receiving a phone-shaped trophy at a Samsung event", caption: "Samsung 60 40 20 Challenge", credit: "Office of Mohamed Rifkhan" },
  y2015: { src: "/photos/2015-award-plaque.jpg", width: 1600, height: 1067, alt: "Mohamed Rifkhan seated beside his Huawei-Singer award plaque and a giant car key", caption: "With the Huawei-Singer award and the grand prize key, May 2015", credit: "Office of Mohamed Rifkhan" },
  y2016: { src: "/photos/2016-colombo.jpg", width: 770, height: 514, alt: "Mohamed Rifkhan at an outdoor table with a laptop", caption: "Pictured in 2016", credit: "Daily FT" },
  award2016: { src: "/photos/2016-huawei-award.jpg", width: 1600, height: 1067, alt: "Mohamed Rifkhan on stage holding the Huawei-Singer Best Retail Partner plaque", caption: "Huawei Achiever’s Night, Waters Edge, June 2016", credit: "Office of Mohamed Rifkhan" },
  htc: { src: "/photos/htc-priority-reseller.jpg", width: 1280, height: 853, alt: "Mohamed Rifkhan and a partner holding the framed HTC Priority Reseller plaque", caption: "HTC Priority Reseller plaque, iDealz showroom", credit: "Office of Mohamed Rifkhan" },
  award2017: { src: "/photos/2017-jkoa-overall-winner.jpg", width: 1600, height: 1067, alt: "Mohamed Rifkhan holding a star trophy and a certificate reading Overall Winner for the year 2017", caption: "Samsung and JKOA Dealer Meeting 2017", credit: "Office of Mohamed Rifkhan" },
  oppo2018: { src: "/photos/2018-oppo-best-retail.jpg", width: 1600, height: 1067, alt: "Mohamed Rifkhan and two others holding a framed OPPO certificate", caption: "With the OPPO certificate, June 2018", credit: "Office of Mohamed Rifkhan" },
  jkoa2018: { src: "/photos/2018-jkoa-winner.jpg", width: 1600, height: 1067, alt: "Mohamed Rifkhan receiving a framed Samsung award in front of a screen reading Winner", caption: "Samsung and JKOA Awards Night, July 2018", credit: "Office of Mohamed Rifkhan" },
  samsung2018: { src: "/photos/2018-samsung-best-partner.jpg", width: 1600, height: 1070, alt: "Mohamed Rifkhan in a dinner jacket holding two star-shaped Samsung trophies", caption: "Samsung Best Partner Awards Night, August 2018", credit: "Office of Mohamed Rifkhan" },
  lg2018: { src: "/photos/2018-lg-abans.jpg", width: 1600, height: 1067, alt: "Mohamed Rifkhan holding three trophies and several certificates at the LG Abans event", caption: "LG Abans Partners Get-Together, September 2018", credit: "Office of Mohamed Rifkhan" },
  desha2018: { src: "/photos/2018-desha-keerthi.jpg", width: 1600, height: 1067, alt: "Mohamed Rifkhan receiving a trophy and a red certificate", caption: "Council of Justice (of) Peace conference, Colombo, November 2018", credit: "Office of Mohamed Rifkhan" },
  y2018: { src: "/photos/2018-portrait.jpg", width: 700, height: 400, alt: "Mohamed Rifkhan in a light jacket, outdoors", caption: "Pictured in 2018, when Marino Mall opened", credit: "Daily FT" },
  marinoSign: { src: "/photos/2018-marino-mall-sign.jpg", width: 1600, height: 1066, alt: "An iDealz flag flying outside the entrance to Marino Mall", caption: "Outside Marino Mall on opening day, 19 September 2018", credit: "Office of Mohamed Rifkhan" },
  marinoStore: { src: "/photos/2018-marino-mall-store.jpg", width: 1600, height: 1066, alt: "Mohamed Rifkhan pointing up at the iDealz sign above his new store", caption: "Opening the iDealz store at Marino Mall, 19 September 2018", credit: "Office of Mohamed Rifkhan" },
  marinoCake: { src: "/photos/2018-marino-mall-cake.jpg", width: 1400, height: 933, alt: "A grand opening cake with the iDealz logo and the date 19 September 2018", caption: "The opening day cake", credit: "Office of Mohamed Rifkhan" },
  y2019: { src: "/photos/2019-bwio.jpg", width: 700, height: 400, alt: "Three award recipients holding trophies and certificates", caption: "BWIO awards, Taj Samudra, 2019", credit: "Daily FT" },
  kalam2019: { src: "/photos/2019-abdul-kalam-award.jpg", width: 1600, height: 1066, alt: "Mohamed Rifkhan, wearing a medal, receiving a framed award from guests in ceremonial robes", caption: "Abdul Kalam Memorial Excellence Award ceremony, Colombo, March 2019", credit: "Office of Mohamed Rifkhan" },
  y2022: { src: "/photos/2022-saps.jpg", width: 670, height: 380, alt: "Mohamed Rifkhan receiving a trophy on stage in Dhaka", caption: "South Asian Business Excellence Awards, Dhaka, 2022", credit: "Hiru News" },
  y2023: { src: "/photos/2023-asia-awards-wide.jpg", width: 1200, height: 800, alt: "Mohamed Rifkhan at a table holding two gold Asia Awards trophies", caption: "With his Asia Awards trophies, 2023", credit: "Office of Mohamed Rifkhan" },
  y2025: { src: "/photos/2025-iphone17.jpg", width: 1199, height: 1600, alt: "Three people holding phones outside the iDealz Prime showroom", caption: "iPhone 17 launch at iDealz Prime, 2025", credit: "Newswire" },
  y2026: { src: "/photos/2026-galaxy-s26.jpg", width: 1600, height: 1018, alt: "Five people holding new phones at the Galaxy S26 launch", caption: "Galaxy S26 launch, Colombo, 2026", credit: "Newswire" },
} satisfies Record<string, Photo>;

/** His award wall, shown at the top of the Awards page. */
export const awardWall: Photo = { src: "/photos/award-wall-2019.jpg", width: 835, height: 1255, alt: "Mohamed Rifkhan in a dinner jacket beside a wall of framed awards, with trophies on the floor", caption: "With his award wall at iDealz, New Year 2019", credit: "Office of Mohamed Rifkhan" };

const src = {
  hiru21: "https://hirunews.lk/en/business/278645/deshabandu-title-awarded-to-ahamed-rizvi-mohamed-rifkhan",
  hiru22: "https://www.hirunews.lk/en/business/316513/idealz-lanka-chairman-awarded-at-south-asian-business-excellence-awards-2022",
  ft15: "https://www.ft.lk/article/436663/Ahmed-Rifkhan-of-iDealz-Lanka",
  ft16: "https://www.ft.lk/it-telecom-tech/idealz-triumphs-in-sales-excellence-for-2nd-consecutive-year-at-huawei-sri-lanka-dealer-awards/50-552542",
  ft18: "https://www.ft.lk/Lifestyle/iDealz-opens-at-Marino-Mall/8-663616",
  ft19: "https://www.ft.lk/IT-Telecom-Tech/iDealz-CEO-Rifkhan-recognised-as-Sri-Lankan-Young-Businessmen-of-the-Year-at-BWIO-Awards/50-681139",
  nw25: "https://www.newswire.lk/2025/10/25/idealz-lanka-officially-launches-the-revolutionary-iphone-17-series-in-sri-lanka/",
  nw26: "https://www.newswire.lk/business/samsung-galaxy-s26-series-unveiled-at-exclusive-salam-s26-iftar-event-in-colombo-by-idealz/",
  dm18: "https://www.dailymirror.lk/print/press_releases/Samsung-felicitates-valued-partners-at-its-Best-Partner-Awards-Night/335-154666",
  lbn26: "https://www.lankabusinessnews.com/idealz-ushers-in-a-new-chapter-of-iphone-experiences-with-hello18-launch-in-colombo/",
};

export const biography = [
  "Ahamed Rizvi Mohamed Rifkhan is a Sri Lankan businessman and the founder of iDealz Lanka (Pvt) Ltd, a retailer of mobile phones and accessories based in Colombo.",
  "He attended Hameed Al Husseinie College in Colombo and completed a Higher National Diploma in Computer Science at the British College of Applied Studies. In 2008 he moved to the United Kingdom, where he studied computer software engineering at Middlesex University.",
  "He returned to Sri Lanka in 2012 and began selling mobile phones from home. The business ran online, without a shop, and he worked on search and digital marketing alongside it.",
  "Showrooms followed. By 2018 the company had opened four outlets, including one at Marino Mall in Colombo 3. It has since hosted Sri Lankan launch events for Apple and Samsung phones.",
];

export const timeline = [
  { year: "2008", title: "Moves to the United Kingdom", text: "Studies computer software engineering at Middlesex University.", source: src.hiru21 },
  { year: "2012", title: "Starts selling phones online", text: "Returns to Sri Lanka and begins as a home-based reseller, with no physical shop.", source: src.ft18 },
  { year: "2015", title: "First Huawei-Singer award", text: "Named top performer at the inaugural Huawei-Singer Retail Partner Awards, and wins a car as the grand prize.", source: src.ft15 },
  { year: "2016", title: "Top performer again", text: "Recognised for a second consecutive year at Huawei Achiever’s Night.", source: src.ft16 },
  { year: "2018", title: "Marino Mall opens", text: "iDealz Lanka opens a store on the ground floor of the Colombo 3 mall on 19 September, bringing it to four outlets.", source: src.ft18 },
  { year: "2019", title: "Young Businessman of the Year", text: "Reported as a recipient at the Business World International Organisation awards in Colombo.", source: src.ft19 },
  { year: "2022", title: "Honoured in Dhaka", text: "Receives Best Retailer (Mobile Phone) at the South Asian Business Excellence Awards.", source: src.hiru22 },
  { year: "2025", title: "iPhone 17 launch", text: "Hosts the launch on 24 October at the iDealz Prime showroom.", source: src.nw25 },
  { year: "2026", title: "Galaxy S26 and HELLO18", text: "Leads the Galaxy S26 event in March and the iPhone 18 launch at The Kingsbury in October.", source: src.lbn26 },
  { year: "2026", title: "Youngest Rolls-Royce owner", text: "Takes delivery of a Rolls-Royce Ghost Extended in December, becoming the youngest Rolls-Royce owner in Sri Lanka.", source: "https://www.youtube.com/watch?v=4PFsDmUyaeE" },
];

export type Award = {
  /** One year, or the award period such as "2016–2017". */
  year: string;
  name: string;
  body: string;
  /** Ceremony date with its year, when known. */
  date?: string;
  detail: string;
  photo?: Photo;
  /** Small extra pictures: file name in public/photos without ".jpg", then a description. */
  more?: [file: string, alt: string][];
  clips?: { file: string; title: string }[];
  source?: string;
  sourceLabel?: string;
  /** Also show it on the home page. */
  home?: boolean;
};

/** Newest first. Names and dates are copied from the certificates, trophies and press reports. */
export const awards: Award[] = [
  { year: "2023", home: true, photo: photos.y2023, name: "Asia’s Mobile Icon of the Year", body: "Asia Awards", detail: "Announced by the awarding body on 1 December 2023.", source: "https://www.asiaawards.org/news/ahamed-rizvi-mohamed-rifkhan-has-bagged-asia's-mobile-icon-of-the-year-award" },
  { year: "2022", home: true, photo: photos.y2022, name: "Best Retailer (Mobile Phone)", body: "South Asian Business Excellence Awards", date: "22 September 2022", detail: "Presented in Dhaka, Bangladesh, in the retail category.", source: src.hiru22 },
  { year: "2019", home: true, photo: photos.y2019, name: "Sri Lankan Young Businessman of the Year", body: "Business World International Organisation", detail: "Presented at the Taj Samudra, Colombo, and reported in July 2019.", source: src.ft19 },
  { year: "2019", photo: photos.kalam2019, name: "Dr. APJ Abdul Kalam Memorial Excellence Award", body: "Lanka Achievers Foundation", date: "1 March 2019", detail: "A Business Excellence Award for his business performance in 2018. Presented at The Light House Auditorium, Colombo 7, under the patronage of the Speaker of Parliament, Karu Jayasuriya.", more: [["2019-abdul-kalam-certificate", "The award certificate"], ["2019-abdul-kalam-gown", "Holding the certificate after the ceremony"]] },
  { year: "2018", photo: photos.desha2018, name: "Desha Keerthi", body: "Council of Justice (of) Peace", date: "3 November 2018", detail: "Given for service in the field of peace and justice, at the council’s annual conference in Colombo." },
  { year: "2018", photo: photos.lg2018, name: "Best Sellout, Certificate of Excellence", body: "LG Abans Partners Get-Together", date: "20 September 2018", detail: "Received with three trophies and an award of a tour to Canada.", more: [["2018-lg-abans-stage", "Receiving a trophy on stage"], ["2018-lg-abans-hall", "The presentation seen from the audience"]] },
  { year: "2018", photo: photos.samsung2018, name: "Best Partner and 150 Million Club", body: "Samsung Sri Lanka", date: "24 August 2018", detail: "Two trophies from the Samsung Best Partner Awards Night, for the first half of 2018.", source: src.dm18, sourceLabel: "About the event" },
  { year: "2018", home: true, photo: photos.jkoa2018, name: "Outstanding Mobile Retailer, Winner", body: "Samsung and John Keells Office Automation", date: "13 July 2018", detail: "Awarded to iDealz Lanka for the first half of 2018, at the annual awards ceremony.", more: [["2018-jkoa-group", "Laughing with guests on stage, holding the award"], ["2018-jkoa-backdrop", "With a guest at the Samsung and JKOA backdrop"], ["2018-jkoa-arrival", "Posing with a guest at the backdrop"], ["2018-jkoa-guests", "With a guest in the ballroom"]] },
  { year: "2018", photo: photos.oppo2018, name: "Best Retail Partner in Sri Lanka", body: "OPPO Sri Lanka", date: "June 2018", detail: "Awarded to iDealz for May 2018." },
  { year: "2016–2017", photo: photos.award2017, name: "Overall Winner for the Year 2017", body: "Samsung and John Keells Office Automation", detail: "Awarded to iDealz Lanka at the 2017 dealer meeting for its contribution to Samsung’s mobile business." },
  { year: "2016–2017", photo: photos.htc, name: "Priority Reseller", body: "HTC", detail: "Certifies iDealz Lanka (Pvt) Ltd as a Priority Reseller of HTC mobile phones." },
  { year: "2015–2016", home: true, photo: photos.award2016, name: "Best Retail Partner of the Year 2015/2016", body: "Huawei and Singer", date: "24 June 2016", detail: "First place for a second year running, presented at Huawei Achiever’s Night at Waters Edge.", source: src.ft16, more: [["2016-huawei-poster", "Beside his first place poster at the event"]] },
  { year: "2014–2015", photo: photos.y2015, name: "Retail Partner of the Year 2014", body: "Huawei and Singer", date: "20 May 2015", detail: "First place at the inaugural awards, held at Waters Edge. He also won the grand prize, a Suzuki Alto car.", source: src.ft15, more: [["2015-award-stage", "Raising the plaque on stage"], ["2015-grand-prize-key", "Receiving the giant car key"], ["2015-standee", "First place poster at the venue"], ["2015-top-three", "Huawei and Singer notice of the top three dealers"], ["2015-newspaper", "Newspaper notice of the top ten Huawei dealers, 2014/15"]], clips: [{ file: "2015-best-retail-partner", title: "Receiving the award, May 2015" }, { file: "2015-grand-prize", title: "Winning the grand prize, May 2015" }] },
  { year: "2013–2014", photo: photos.oppoTrip, name: "Singapore trip award", body: "OPPO Sri Lanka", detail: "Presented to him on stage as a boarding pass from Colombo to Singapore." },
  { year: "2013–2014", photo: photos.samsungChallenge, name: "60 40 20 Challenge trophy", body: "Samsung", detail: "Received on stage with a certificate and a gift.", more: [["samsung-challenge-award", "Holding the trophy with the presenters"], ["samsung-challenge-prize", "Accepting an envelope"], ["samsung-challenge-stage", "With the presenters at the Samsung screen"]] },
];

export const press = [
  { date: "26 October 2026", outlet: "Lanka Business News", title: "iDealz holds the HELLO18 iPhone launch in Colombo", href: src.lbn26 },
  { date: "17 March 2026", outlet: "Newswire", title: "Samsung Galaxy S26 series unveiled at Salam S26 iftar event", href: src.nw26 },
  { date: "25 October 2025", outlet: "Newswire", title: "iDealz Lanka launches the iPhone 17 series", href: src.nw25 },
  { date: "28 September 2022", outlet: "Hiru News", title: "Chairman recognised at South Asian Business Excellence Awards", href: src.hiru22 },
  { date: "3 July 2019", outlet: "Daily FT", title: "Rifkhan named at the BWIO awards", href: src.ft19 },
  { date: "28 September 2018", outlet: "Daily FT", title: "iDealz opens at Marino Mall", href: src.ft18 },
  { date: "4 July 2016", outlet: "Daily FT", title: "Second consecutive Huawei dealer award", href: src.ft16 },
  { date: "24 June 2015", outlet: "Daily FT", title: "Huawei-Singer Best Retail Partner award", href: src.ft15 },
];

/** Home page story. Wrap words in ** to highlight them. */
export const story = [
  "In 2008 he left Colombo to study software in the UK.",
  "In 2012 he came home and started selling phones online.",
  "**He had no shop.**",
  "Customers found him through search and social media.",
  "By 2018 he had opened **four showrooms.**",
];

export const companyFacts = [
  ["Started", "2012, online"],
  ["Founder", "Mohamed Rifkhan"],
  ["Based in", "Colombo, Sri Lanka"],
  ["Sells", "Smartphones and accessories"],
  ["Showrooms include", "iDealz Prime and Marino Mall"],
];
