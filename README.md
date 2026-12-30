# L'amour Voyages + L'amour Europe

Open `index.html` in Chrome, Edge, Firefox or Safari. No server is needed. An internet connection is, because the photographs load from Pexels.

To go live, upload `index.html`, `voyages`, `europe` and `assets` to your web host.

## Before you go live
- **Enquiry forms.** Open `assets/config.js`. With `endpoint` empty, "Send query" opens the visitor's email app with the query filled in. Paste a form address (Formspree, for example) to receive queries directly and show the thank-you page.
- **Logo.** Only a 160 x 60 px logo exists on the current sites. Replace `assets/kite.png` with a larger one when you have it.

## Changing content
Unzip `source.zip`, then run `npm install` and `npm run build`. The new site appears in `dist`.
- `src/data/content.json`: page text, tours, cities, countries
- `src/data/site.mjs`: photos (Pexels ids), offices, reviews, globe pins
- `src/css/site.css`: colours and type for both sides, at the top of the file

## What was corrected from the old sites
- Left out: betting and casino links, spam blog posts, "lorem ipsum" text, sample reviews.
- Austria link for Vienna and Czech Republic link for Prague (they pointed to France and Austria).
- Facts: capital of Switzerland is Bern (was Zurich); Sweden is a kingdom (was republic); the Brazil tours are in South America (was North America).
- Magical Orlando, days 4 and 5: Las Vegas lines pasted in by mistake were removed. Day 4 now uses the Animal Kingdom day from Paradise Florida.
- Hollywood Vacations: titles of days 5 and 6 (they repeated day 4).
- Enchanting East America: San Francisco, Las Vegas and Los Angeles hotels removed from the hotel list.
- Spelling slips and wrong day numbers.

## Please check with your team
- East American Space Adventure (10 days) and Student: the old site shows the 7-day Kennedy Space Center itinerary for both, so Niagara Falls and New York have no day plan.
- Enchanting East America is sold as 10 days, but the itinerary stops at day 7.
- "Child policy" repeats the cancellation text.
- UK office postcode is shown as HA3 8DP.

Globe imagery: NASA Visible Earth (Blue Marble, Black Marble).
