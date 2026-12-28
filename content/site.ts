/**
 * All editable content lives here.
 * Every dated fact links to the article that reports it.
 * Set `draft` to false only after Mr. Rifkhan approves the text:
 * it hides the "to be supplied" notes and lets search engines index the site.
 */
export const site = {
  draft: false,
  /** The live address, used for the sitemap, search engines and link previews. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.rifkhan17.com",
  name: "Mohamed Rifkhan",
  shortName: "Mohamed Rifkhan",
  role: "Chairman",
  /** Shown before the role, so the site still fits when he starts other ventures. */
  calling: "Entrepreneur",
  company: "iDealz Lanka (Pvt) Ltd",
  intro:
    "Entrepreneur and founder of iDealz Lanka, a leading technology retail brand he established online in 2012 and has since expanded into three showrooms across Colombo, Sri Lanka.",
  portrait: "/portrait.webp",
  /** Business email only. Keep personal details off the site. */
  email: "office@rifkhan17.com",
  location: "Colombo, Sri Lanka",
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
  { href: "/media", label: "Photos" },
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
/** The best podcasts, shown on the home page. Everything else lives on his social media. */
export const videos: Video[] = [
  { group: "Podcasts", label: "Podcast", title: "Most people realise this too late in life", youtube: "e2eHaTMm3CE", shape: "tall", home: true },
  { group: "Podcasts", label: "Podcast, in Sinhala", title: "Sometimes you have to let people go", youtube: "60xUHhnpwBQ", shape: "tall", home: true },
];

export type Photo = {
  /** Only needed when the caption has no year in it. */
  year?: string;
  src: string; width: number; height: number; alt: string; caption: string; credit: string };

/** Oldest first. The Photos page shows them newest first, grouped by year. */
export const photos = {
  oppoTrip: { year: "2013–2014", src: "/photos/oppo-singapore.jpg", width: 768, height: 512, alt: "Mohamed Rifkhan on stage holding an oversized OPPO boarding pass to Singapore", caption: "OPPO partner event", credit: "Office of Mohamed Rifkhan" },
  samsungChallenge: { year: "2013–2014", src: "/photos/samsung-challenge-trophy.jpg", width: 768, height: 511, alt: "Mohamed Rifkhan receiving a phone-shaped trophy at a Samsung event", caption: "Samsung 60 40 20 Challenge", credit: "Office of Mohamed Rifkhan" },
  y2015: { src: "/photos/2015-award-plaque.jpg", width: 1600, height: 1067, alt: "Mohamed Rifkhan seated beside his Huawei-Singer award plaque and a giant car key", caption: "With the Huawei-Singer award and the grand prize key, May 2015", credit: "Office of Mohamed Rifkhan" },
  y2016: { src: "/photos/2016-colombo.jpg", width: 770, height: 514, alt: "Mohamed Rifkhan at an outdoor table with a laptop", caption: "Pictured in 2016", credit: "Daily FT" },
  award2016: { src: "/photos/2016-huawei-award.jpg", width: 1600, height: 1067, alt: "Mohamed Rifkhan on stage holding the Huawei-Singer Best Retail Partner plaque", caption: "Huawei Achiever’s Night, Waters Edge, June 2016", credit: "Office of Mohamed Rifkhan" },
  htc: { year: "2016–2017", src: "/photos/htc-priority-reseller.jpg", width: 1280, height: 853, alt: "Mohamed Rifkhan and a partner holding the framed HTC Priority Reseller plaque", caption: "HTC Priority Reseller plaque, iDealz showroom", credit: "Office of Mohamed Rifkhan" },
  award2017: { src: "/photos/2017-jkoa-overall-winner.jpg", width: 1600, height: 1067, alt: "Mohamed Rifkhan holding a star trophy and a certificate reading Overall Winner for the year 2017", caption: "Samsung and JKOA Dealer Meeting 2017", credit: "Office of Mohamed Rifkhan" },
  oppo2018: { src: "/photos/2018-oppo-best-retail.jpg", width: 1600, height: 1067, alt: "Mohamed Rifkhan and two others holding a framed OPPO certificate", caption: "With the OPPO certificate, June 2018", credit: "Office of Mohamed Rifkhan" },
  jkoa2018: { src: "/photos/2018-jkoa-winner.jpg", width: 1600, height: 1067, alt: "Mohamed Rifkhan receiving a framed Samsung award in front of a screen reading Winner", caption: "Samsung and JKOA Awards Night, July 2018", credit: "Office of Mohamed Rifkhan" },
  samsung2018: { src: "/photos/2018-samsung-best-partner.jpg", width: 1600, height: 1070, alt: "Mohamed Rifkhan in a dinner jacket holding two star-shaped Samsung trophies", caption: "Samsung Best Partner Awards Night, August 2018", credit: "Office of Mohamed Rifkhan" },
  marinoSign: { src: "/photos/2018-marino-mall-sign.jpg", width: 1600, height: 1066, alt: "An iDealz flag flying outside the entrance to Marino Mall", caption: "Outside Marino Mall on opening day, 19 September 2018", credit: "Office of Mohamed Rifkhan" },
  marinoStore: { src: "/photos/2018-marino-mall-store.jpg", width: 1600, height: 1066, alt: "Mohamed Rifkhan pointing up at the iDealz sign above his new store", caption: "Opening the iDealz store at Marino Mall, 19 September 2018", credit: "Office of Mohamed Rifkhan" },
  marinoCake: { src: "/photos/2018-marino-mall-cake.jpg", width: 1400, height: 933, alt: "A grand opening cake with the iDealz logo and the date 19 September 2018", caption: "The opening day cake", credit: "Office of Mohamed Rifkhan" },
  lg2018: { src: "/photos/2018-lg-abans.jpg", width: 1600, height: 1067, alt: "Mohamed Rifkhan holding three trophies and several certificates at the LG Abans event", caption: "LG Abans Partners Get-Together, September 2018", credit: "Office of Mohamed Rifkhan" },
  desha2018: { src: "/photos/2018-desha-keerthi.jpg", width: 1600, height: 1067, alt: "Mohamed Rifkhan receiving a trophy and a red certificate", caption: "Council of Justice (of) Peace conference, Colombo, November 2018", credit: "Office of Mohamed Rifkhan" },
  kalam2019: { src: "/photos/2019-abdul-kalam-award.jpg", width: 1600, height: 1066, alt: "Mohamed Rifkhan, wearing a medal, receiving a framed award from guests in ceremonial robes", caption: "Abdul Kalam Memorial Excellence Award ceremony, Colombo, March 2019", credit: "Office of Mohamed Rifkhan" },
  y2019: { src: "/photos/2019-bwio.jpg", width: 700, height: 400, alt: "Three award recipients holding trophies and certificates", caption: "BWIO awards, Taj Samudra, 2019", credit: "Daily FT" },
  y2022: { src: "/photos/2022-saps.jpg", width: 670, height: 380, alt: "Mohamed Rifkhan receiving a trophy on stage in Dhaka", caption: "South Asian Business Excellence Awards, Dhaka, 2022", credit: "Hiru News" },
  y2023: { src: "/photos/2023-asia-awards-wide.jpg", width: 1200, height: 800, alt: "Mohamed Rifkhan at a table holding two gold Asia Awards trophies", caption: "With his Asia Awards trophies, 2023", credit: "Office of Mohamed Rifkhan" },
  primeEntrance: { src: "/photos/2024-idealz-prime-entrance.jpg", width: 679, height: 394, alt: "The entrance to iDealz Prime decorated with a blue and white balloon arch and a red carpet", caption: "The entrance to iDealz Prime on opening day, 17 July 2024", credit: "iDealz Lanka" },
  primeCake: { src: "/photos/2024-idealz-prime-cake.jpg", width: 2000, height: 1188, alt: "Mohamed Rifkhan cutting an iDealz Prime cake as his staff applaud", caption: "Cutting the cake at the grand opening of iDealz Prime, 17 July 2024", credit: "iDealz Lanka" },
  y2025: { src: "/photos/2025-iphone17.jpg", width: 1199, height: 1600, alt: "Three people holding phones outside the iDealz Prime showroom", caption: "iPhone 17 launch at iDealz Prime, 2025", credit: "Newswire" },
  y2026: { src: "/photos/2026-galaxy-s26.jpg", width: 1600, height: 1018, alt: "Five people holding new phones at the Galaxy S26 launch", caption: "Galaxy S26 launch, Colombo, 2026", credit: "Newswire" },
  hello18: { src: "/photos/2026-hello18-launch.jpg", width: 1302, height: 912, alt: "A large group of guests on stage in front of a screen reading iDealz hello18", caption: "HELLO18, the iDealz launch of the iPhone 18 series, The Kingsbury, Colombo, October 2026", credit: "EventZ Photography" },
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
  "Mohamed Rifkhan is a Sri Lankan entrepreneur and the founder and Chairman of iDealz Lanka (Pvt) Ltd, a technology retail company he established in 2012, specialising in smartphones, laptops and consumer electronics, with showrooms in Colombo.",
  "His academic background laid the foundation for his career in technology before he ventured into business. After completing his schooling at Hameed Al Husseinie College in Colombo, he pursued a Higher National Diploma in Computer Science at the British College of Applied Studies. In 2008, he moved to the United Kingdom to further his education in Computer Software Engineering at Middlesex University.",
  "In 2012, he returned to Sri Lanka and began selling mobile phones from his home, without a physical shop or storefront. Drawing on the digital marketing and online search skills he had acquired during his studies, he attracted customers through online platforms. This digital-first business model laid the foundation for what would become iDealz Lanka.",
  "What began as a single online store has since grown into a retail presence with three iDealz showrooms across Colombo, including iDealz Prime and a branch at Marino Mall. The company has earned recognition as a leading retail partner for brands such as Samsung, Huawei and OPPO, while also hosting local launch events for the latest Apple and Samsung devices. Continuing his journey as an entrepreneur, he has expanded into new ventures, with iDealz Lanka marking the beginning of his business journey.",
];

/** The short biography on the Press page, for journalists to copy. */
export const pressBio =
  "Mohamed Rifkhan is a Sri Lankan entrepreneur and the founder and Chairman of iDealz Lanka (Pvt) Ltd, a Colombo-based technology retailer specialising in smartphones, laptops and consumer electronics. Founded in 2012, the business began as a home-based online venture after he returned to Sri Lanka and started selling mobile phones without a physical shop or storefront. Drawing on the online search and digital marketing skills he had developed during his studies, he built his initial customer base through digital platforms. This online-first approach laid the groundwork for the growth of iDealz Lanka into an established technology retail brand.";

/** Shown as a list on the Biography page. */
export const education = [
  ["Middlesex University, United Kingdom", "Computer software engineering, from 2008"],
  ["British College of Applied Studies, Colombo", "Higher National Diploma in Computer Science"],
  ["Hameed Al Husseinie College, Colombo", "School"],
];

export const timeline = [
  { year: "2008", title: "Moves to the United Kingdom", text: "Studies computer software engineering at Middlesex University.", source: src.hiru21 },
  { year: "2012", title: "Starts selling phones online", text: "Returns to Sri Lanka and launches an online mobile phone business, starting out as a home-based reseller without a physical storefront.", source: src.ft18 },
  { year: "2014", title: "Liberty Plaza showroom opens", text: "iDealz Lanka opens a showroom at Liberty Plaza in Colombo 03." },
  { year: "2015", title: "First Huawei-Singer award", text: "Named top performer at the inaugural Huawei-Singer Retail Partner Awards, and wins a car as the grand prize.", source: src.ft15 },
  { year: "2016", title: "Top performer again", text: "Recognised for a second consecutive year at Huawei Achiever’s Night.", source: src.ft16 },
  { year: "2018", title: "Marino Mall opens", text: "iDealz Lanka expands its retail presence with the opening of a ground-floor store at Marino Mall in Colombo 03 on 19 September.", source: src.ft18 },
  { year: "2019", title: "Young Businessman of the Year", text: "Reported as a recipient at the Business World International Organisation awards in Colombo.", source: src.ft19 },
  { year: "2022", title: "Honoured in Dhaka", text: "Receives Best Retailer (Mobile Phone) at the South Asian Business Excellence Awards.", source: src.hiru22 },
  { year: "2025", title: "iPhone 17 launch", text: "Hosts the launch on 24 October at the iDealz Prime showroom.", source: src.nw25 },
  { year: "2026", title: "Galaxy S26 and HELLO18", text: "Leads the Galaxy S26 event in March and the iPhone 18 launch at The Kingsbury in October.", source: src.lbn26 },
  { year: "2026", title: "Youngest Rolls-Royce owner", text: "Makes headlines as Sri Lanka’s youngest Rolls-Royce owner after taking delivery of a Rolls-Royce Ghost Extended in December.", source: "https://www.youtube.com/watch?v=4PFsDmUyaeE" },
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
  { year: "2014–2015", photo: photos.y2015, name: "Retail Partner of the Year 2014", body: "Huawei and Singer", date: "20 May 2015", detail: "First place at the inaugural awards, held at Waters Edge. He also won the grand prize, a Suzuki Alto car.", source: src.ft15, more: [["2015-award-stage", "Raising the plaque on stage"], ["2015-grand-prize-key", "Receiving the giant car key"], ["2015-standee", "First place poster at the venue"], ["2015-top-three", "Huawei and Singer notice of the top three dealers"], ["2015-newspaper", "Newspaper notice of the top ten Huawei dealers, 2014/15"]] },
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
  "In 2008, he left Colombo, Sri Lanka, to pursue his studies in software development in the United Kingdom.",
  "In 2012, he returned to Sri Lanka and embarked on his entrepreneurial journey by selling mobile phones online.",
  "**He had no physical storefront.**",
  "He built his customer base through online search and social media platforms.",
  "He later expanded the business by establishing **three physical showrooms** across Colombo.",
];

export const companyFacts = [
  ["Started", "2012, online"],
  ["Founder", "Mohamed Rifkhan"],
  ["Based in", "Colombo, Sri Lanka"],
  ["Sells", "Smartphones, laptops and accessories"],
  ["Showrooms opened", "iDealz Liberty Plaza, iDealz Marino Mall and iDealz Prime Colombo 4"],
];
