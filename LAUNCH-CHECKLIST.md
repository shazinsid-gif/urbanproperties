# Urban Properties website: launch checklist

Everything below is something only you can supply or decide. The site is otherwise ready.
Search any page for `[` to find the placeholders still waiting for real content.

## 1. Must do before launch

### Content
- [ ] **Client stories** (`index.html`, "Client stories" section): replace the three sample stories with real ones, with each client's written permission. Change names and identifying details. Don't publish the samples as real.
- [ ] **Sample listings** (`listings.js`): delete the 9 entries marked `sample: true` and add your real homes. The yellow warning bar on the Properties page disappears when no samples are left.
- [ ] **Prados bedrooms**: confirm the bedroom count for the 4,041 sq ft plan (`listings.js`, currently "On request").
- [ ] **Prados wording**: the listings say "a project we represent". Change it to "our own project" if Urban Properties is the developer.
- [ ] **Founder name**: `index.html` (founder's note) and `about.html` (team).
- [ ] **Team** (`about.html`): names, roles, bios, "Ask me about" lines, and a 4:5 portrait for each person (put the photos in `images/team/`).
- [ ] **Firm details**: team size and fee structure (`about.html`), office hours (`about.html`), founding year (the site says 2004; confirm it).
- [ ] **RERA numbers**: your agent registration number (footer of every page) and the Project Prados RERA number (`prados.html`, enquiry section).
- [ ] **Story claims**: the About page says most of your work comes from repeat clients and referrals. Keep it only if true.
- [ ] **Landmark projects** (`projects.html`): the page says you check title, approvals and the developer's record before taking on a project, and lists four criteria. Confirm these match how you work. To add a project, copy the commented `<article class="project">` block and make a page for it (copy `prados.html` as a starting point).
- [ ] **Email address**: the homepage shows `hello@urbanproperties.in`. Create that mailbox, or change it to the address you want shown.

### Privacy policy (`privacy.html`)
- [ ] Fill in: effective date, legal entity name, grievance officer name, privacy email, how long you keep data, response time. (Netlify is already named as the host and form processor.)
- [ ] Check the "How we protect it" section describes what you actually do.
- [ ] Have it reviewed by a lawyer familiar with the Digital Personal Data Protection Act 2023 and its 2025 Rules.

## 2. Publishing with GitHub and Netlify

How it works: the site's files live in a GitHub repository. Netlify watches that repository and republishes the site automatically, usually within a minute, every time you save a change to GitHub.

### Step 1: Put the site on GitHub
- **A note on Google Drive:** this folder is inside Google Drive. Git and Drive syncing can clash and corrupt the repository's history. The safest setup is to keep the GitHub copy in a normal folder outside Drive, for example `~/Sites/urbanproperties`.
- Create a free account at github.com if you don't have one. In your GitHub email settings, turn on **"Keep my email address private"** so your personal email isn't published with your changes.
- Easiest route: install **GitHub Desktop** (desktop.github.com), choose *File → New repository*, then copy the website files into it and click **Publish repository**. Keep it **Private**.
- Don't upload the hidden `.claude` folder. It's only for previewing on this computer.

### Step 2: Connect Netlify
1. Sign up at netlify.com using **"Sign up with GitHub"**.
2. Choose *Add new site → Import an existing project → GitHub*, and pick the repository.
3. Leave the build command **empty** and the publish directory as **`.`**. `netlify.toml` already sets this.
4. Click **Deploy**. You get a free test address like `urban-properties.netlify.app`. Check every page there first.

### Step 3: Turn on form notifications
1. In Netlify: *Site configuration → Forms*, and enable form detection if it's off. Then redeploy once.
2. You'll see three forms: **call-back** (homepage), **prados-enquiry** (Prados page) and **project-interest** (Landmark projects page, for early access to new launches).
3. *Forms → Form notifications → Add notification → Email*, and enter the address that should receive enquiries.
4. Send a test enquiry from each form on the test address and confirm the email arrives.
   - Spam protection is built in: a hidden "honeypot" field catches most bots.
   - Netlify's free plan includes a monthly allowance of form submissions. Check the current limit at netlify.com/pricing. If you go over it, the form shows an error with a link to send the enquiry on WhatsApp instead.

### Step 4: Move your domain
1. Netlify: *Domain management → Add a domain* and enter `urbanproperties.in`.
2. Netlify shows the DNS records to set. Update them where your domain is registered (currently pointing to Firebase). Netlify issues the HTTPS certificate automatically.
3. Once the new site is live on your domain, you can switch off the old Firebase Hosting site.

What `netlify.toml` already does:
- The old Project Prados address (`/ZalaProject.html`) permanently redirects to `/prados.html`.
- Mistyped addresses show `404.html`.
- This checklist and other internal files return "not found" instead of being readable.
- Photos are cached for 30 days, and basic security headers are set.

## 3. After launch

- [ ] **Google Search Console**: add the site, submit `https://www.urbanproperties.in/sitemap.xml`, and request indexing of the homepage.
- [ ] **Google Business Profile**: make sure the address, phone and website match the site exactly (Infantry Court, 130 Infantry Road, Bengaluru 560001).
- [ ] **Link previews**: paste the homepage link into WhatsApp and LinkedIn to check the preview image and text.
- [ ] **Analytics (optional)**: if you add Google Analytics or ad tracking, update section 2 of the privacy policy and add a cookie consent banner.
- [ ] **Keep listings fresh**: mark homes "Under offer" or "Let agreed" in `listings.js` as they go, and remove sold ones within a week. With GitHub, you can edit `listings.js` directly on github.com (pencil icon) and Netlify republishes it automatically.

## What was done to prepare

- Photos copied from the old site into `images/`, converted from print (CMYK) to web colour, and saved as WebP: 32 MB down to about 2.2 MB in total.
- Every page has a canonical address, sharing tags for WhatsApp, LinkedIn and Facebook, and a favicon.
- The homepage includes structured data (schema.org `RealEstateAgent`) so Google can show your address, phone and social profiles.
- `robots.txt`, `sitemap.xml` and a helpful `404.html` added.
- Enquiry forms send to Netlify Forms on the live site, and fall back to WhatsApp when previewed locally or if sending fails.
