# YRAL Trade website: how to edit, publish and set up search

## 1. What is in the folder
| File or folder | What it controls |
|---|---|
| `content/projects.json` | Every project card (title, location, capacity, text, photos, videos) |
| `content/founder.json` | Founder name, background, vision, mission, message |
| `index.html` | The main page text (headings, solutions, FAQ, footer, address) |
| `images/` and `images/projects/` | All pictures |
| `videos/` | Videos |
| `css/style.css`, `js/main.js` | Look and behaviour (you rarely need these) |
| `robots.txt`, `sitemap.xml`, `llms.txt`, `BingSiteAuth.xml` | Search engine files |

## 2. Edit a project (add, change, remove)
1. **Prepare photos.** Rename with clear lowercase names, for example `hp-petrol-pump-beawar-1.jpg`. Shrink them first: run `python tools/optimize_images.py my_photos ready_photos` (needs `pip install pillow`) or use squoosh.app. Aim for under 200 KB each, WebP format.
2. **Upload photos** to `images/projects/` on GitHub (Add file > Upload files > Commit).
3. **Open `content/projects.json`** on GitHub and click the pencil icon.
4. **Copy the block named `TEMPLATE`**, paste it after the last project (put a comma between blocks), then:
   - remove the line `"hidden": true,`
   - change `id` (unique, lowercase), `category`, `title`, `location`, `capacityKw` (a number, for the capacity filter), `capacityLabel` (text shown), `status`, `description`
   - set each photo `src` to the path you uploaded, with a short `alt` text describing the picture (this helps Google Images)
5. **Remove a project:** delete its block, or add `"hidden": true,` to hide it for now.
6. Click **Commit changes**. The live site updates in 1 to 2 minutes.

Tips: a petrol pump with no capacity known? Use `"capacityKw": null`. Location names create the Location filter automatically, so spell them the same way each time. Images can also be full `https://` links.
If the site shows "Projects could not be loaded", a comma or quote is wrong. Paste the file into jsonlint.com to find it.

## 3. Add founder details
Open `content/founder.json`, type between the quotes, commit. Empty fields stay hidden. To change the photo, upload a new file named `founder-portrait.webp` into `images/` (replace the old one).

## 4. Change any text on the page
Open `index.html` on GitHub, press `.` or use the pencil icon, use Ctrl+F to find the sentence, edit it, commit. Only change the words, not the `<tags>` around them. To remove a block, delete from its opening tag (for example `<section id="faq">`) to its closing `</section>`. To replace the logo, upload a new file with the same name `yral-trade-logo.webp` and `yral-trade-logo.png`.
You can also send me the file and tell me what to change.

## 5. Hosting on GitHub Pages, HTTPS and the domain
1. Create a GitHub repository and upload **everything** in this folder (keep the folder structure; `.nojekyll` must be included).
2. Settings > Pages > deploy from branch `main`, folder `/ (root)`.
3. Custom domain: enter `yraltrade.com`, then at your domain registrar add the DNS records GitHub shows (four A records and a `www` CNAME).
4. When GitHub finishes the certificate, tick **Enforce HTTPS**. The page also carries an upgrade-insecure-requests rule.
5. Choose one address (`https://yraltrade.com/`) and redirect `www` to it. All canonical tags already use this address.

## 6. Google Search Console (best setup)
1. Go to search.google.com/search-console > Add property > **Domain** > `yraltrade.com`. Add the TXT record it gives you at your registrar. This covers http, https and www together.
2. Sitemaps > submit `https://yraltrade.com/sitemap.xml`.
3. URL Inspection > paste the home page address > Request indexing.
4. Check Pages (indexing), Core Web Vitals and Performance after 1 to 2 weeks. Watch which searches bring clicks.
5. Add `trade.yral@gmail.com` and your team as users under Settings > Users and permissions.
6. If you prefer the HTML-tag method, paste the code into the commented `google-site-verification` line in `index.html`.

## 7. Bing Webmaster Tools
1. bing.com/webmasters > **Import from Google Search Console** (fastest, copies the site and sitemap), or add the site and paste the code into the commented `msvalidate.01` line in `index.html`, or put the code in `BingSiteAuth.xml`.
2. Submit the same sitemap. Optional: set up IndexNow in Bing for faster updates.

## 8. Do these outside the website (they matter most for "Ajmer" searches)
- Create and verify a **Google Business Profile** for the Agra Gate office, with the same name, address and phone as the website. Add project photos.
- List the same name, address and phone on other directories (Justdial, IndiaMART) so they all match.
- After adding real projects, ask clients for Google reviews. Do not add testimonials to the site until you have approved ones.

## 9. Search terms already built into the page
Commercial solar installation Rajasthan, solar EPC company Rajasthan, virtual net metering Rajasthan, group net metering Rajasthan, solar hybrid system installation, industrial solar solutions, commercial rooftop solar, ground mounted solar power plant, solar solutions Ajmer. They appear in the title, description, headings, FAQ, image alt text and structured data. As you add projects, write specific titles such as "HP petrol pump solar installation, Beawar".

## 10. After every edit
Check the site on a phone, then test speed at pagespeed.web.dev. Update the `<lastmod>` date in `sitemap.xml` when you make big changes.
