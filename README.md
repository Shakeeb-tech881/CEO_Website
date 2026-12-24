# Official website of Ahamed Rizvi Mohamed Rifkhan

    npm install
    npm run dev      # preview at http://localhost:3000
    npm run build    # production build

- **Edit text, awards, timeline, press and contact details:** `content/site.ts`. The iDealz Lanka page text is in `app/idealz/page.tsx`.
- **Add videos:** add a line to the `videos` list in `content/site.ts` with its YouTube code. `home: true` also shows it on the home page. Instagram reels do not play on other websites, so post them to YouTube first.
- **Add awards:** add to the `awards` list in `content/site.ts`, newest first. `home: true` also shows it on the home page. Award night clips are in `public/videos/`, each with a `.jpg` still of the same name.
- **Photos:** files are in `public/photos/`, captions and credits in `content/site.ts`. Confirm permission before launch.
- **Deploy on Vercel:** import this GitHub repo at vercel.com/new. Vercel detects Next.js, so no settings are needed. Every push to `main` redeploys the site.
- **Live:** the site is approved and `draft` is `false` in `content/site.ts`, so search engines can index it. Setting it back to `true` hides the site from search and shows "to be supplied" notes for review.
- **Custom domain:** after connecting a domain in Vercel, add the environment variable `NEXT_PUBLIC_SITE_URL` (for example `https://rifkhan.com`) and redeploy. Without it, links shared on social media and the sitemap use the Vercel address.
