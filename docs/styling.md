# ETHConf styling tokens (from live ethconf.com HTML+CSS, fetched Dec 15, 2026)

Raw CSS saved in css/ (3qjraict4pbqi.css = Tailwind v4 build with all utilities and theme vars, 04ulttbi-jmc9.css + 1iljw48ityt_h.css = next/font @font-face rules). Site HTML copies in site-raw/. Site stack: Next.js + Tailwind v4 + shadcn-style components; Radix navigation menu. Screenshots (if captured): screenshots/.

## 1. Brand colors (CSS variables on the site)
| Token | Hex | Use |
|---|---|---|
| --ethconf-purple | **#0f0321** | "ink"; page/hero/header backgrounds (dark near-black purple) |
| --ethconf-yellow | **#f6d900** | primary accent, CTA buttons, eyebrow labels, hover/focus ring |
| --ethconf-light | **#f5f3ef** | warm off-white; light sections, text on dark footer |
Other literal hexes used on the page: #000 (black sections, about/venue), #09090b (tickets section), #202020 (footer bg), #313030, #141412, #FAFAF7 (light card section), #E4E9E1, #C9C7C0, #a8a49f (muted text on dark), #77736e (input underline), #666/#555 (muted body on light), #1a1a1a text on light, #08083f / #0b0a60 / #1a1970 / #696EFF (blues on light sections; don't use as CTA), #8A6D1F, #5F715E. Tailwind shadcn defaults: --background #fff, --foreground #0a0a0a, --border #e5e5e5, --radius .625rem.
Hero overlays: radial-gradient(circle at top, rgba(123,67,255,.28), transparent 55%) + cyan glow rgba(20,235,255,.18) at bottom; 80px grid lines rgba(255,255,255,.14) at opacity .3.
Email palette (brand guide, optional accents): yellow #F6D900, cyan #14EBFF, purple #B794F6, blue #2D5BFF, green #7DE38E, pink #FF6B9D. Never ETHGlobal blue CTAs or #ff7000.

## 2. Fonts
**What the live CSS actually loads (next/font, self-hosted woff2 from /_next/static/immutable/media/…; originals are Google Fonts, all OFL/free):**
- **Hanken Grotesk** (var 100–900) — `.font-hanken`; hero H1 and most body/nav (Tailwind default for body: Geist)
- **Playfair Display** (var 400–900) — `.font-playfair`; serif section H2s (text-3xl/4xl/5xl, font-semibold)
- **Overpass Mono** (300–700) — `.font-overpass-mono`; small uppercase labels/buttons (11px, tracking .08em)
- Geist / Geist Mono / Plus Jakarta Sans are also bundled (Geist = body default; Geist Mono, Jakarta little used). Archivo is referenced inline for one light section.
**Brand-guide fonts (Figma/Notion; per parent instruction):** Borax Variable, Overpass Mono, Instrument Sans. Borax is not on the live site CSS (UNVERIFIED how it is licensed; Fontshare publishes it free); Instrument Sans is on Google Fonts. Recommendation: build with CSS variables so fonts can be switched; default to the live site's Hanken Grotesk / Playfair Display / Overpass Mono for fidelity, and flag Borax/Instrument Sans to Annelisa as the brand-guide spec. Load via Google Fonts (`next/font/google`: Hanken_Grotesk, Playfair_Display, Overpass_Mono, Instrument_Sans). Woff2 not saved locally (loadable from Google Fonts).

## 3. Type scale (Tailwind v4 defaults)
xs .75rem/1.33 · sm .875rem/1.43 · base 1rem/1.5 · lg 1.125rem/1.56 · xl 1.25rem · 2xl 1.5rem · 3xl 1.875rem · 4xl 2.25rem · 5xl 3rem · 6xl 3.75rem · 7xl 4.5rem · 8xl 6rem. Weights 300–900.
Home H1: Hanken, clamp(2.6rem, 6vw, 3.7rem), medium, leading-none, tracking -0.02em, UPPERCASE "World's largest institutional Ethereum event", white on ink.
Eyebrow: Hanken xs–base, bold, uppercase, tracking .08em, yellow (e.g. "Founders, builders, and leaders").
Inner page H1 (e.g. /apply/media): text-4xl→6xl semibold, white; subtitle text-base/lg medium white/70.
Section H2: Playfair Display semibold 3xl–5xl, leading-tight.
Footer links: Hanken xl–2xl, tracking -0.025em, #f5f3ef; footer column headings: sm uppercase #a8a49f.

## 4. Spacing / layout
Container max-w-6xl (72rem) with px-6 (lg:px-8) for hero/nav; main content on inner pages max-w-4xl; footer max-w-[1440px] px-6/10/16. Section padding py-10–14 (md) up to py-24/28 on dark sections. Gaps 1.5rem–3rem. Radius: .625rem base, buttons fully rounded (pill). Hero sections have ~100lvh min-height with the grid overlay.

## 5. Buttons
- **Primary (yellow pill):** `rounded-full bg-#f6d900 text-black font-bold/semibold`, h-12 (full-width form) or h-14 px-8 text-lg (hero CTA); hover translate-y-px + shadow 0 12px 30px rgba(245,196,0,.35). Nav "ATTEND" pill: h-9, text-[11px]–sm, font-bold tracking-wider.
- **Secondary (ghost pill):** `rounded-full border border-white/20 bg-white/5 text-white font-semibold uppercase`, hover border-white/30 bg-white/10.
- **Footer subscribe:** rounded-md bg-#f5f3ef text-#202020, Overpass Mono 11px semibold uppercase tracking .08em, hover bg yellow.
- Focus: 2px outline offset yellow. Inputs on footer: bottom-border only (#77736e), transparent, text #f5f3ef.

## 6. Nav
Transparent over the hero, absolute (fixed on mobile): logo left (h-10 mobile, md:h-16 auto width), right-aligned items "Why Attend, Themes, Attendees, Speakers, Sponsors, Talks" in text-lg font-semibold white, hover bg-white/10 + text yellow, then yellow "ATTEND" pill (→/tickets). Mobile: hamburger "Toggle menu". Max width 6xl, px-6 py-4. A top bar shows "June 14–15, 2027 · Javits Center, NYC" in mobile menu.
For the media site: keep logo + items such as "Media", "Apply", "Press kit" and a yellow "APPLY" pill; link back to ethconf.com.

## 7. Footer
bg #202020, text #f5f3ef, Hanken. Centered logo (h-14/md:h-16), then grid (lg: 1.35fr .6fr .6fr 1fr): newsletter block ("Stay Updated", email underline input + SUBSCRIBE button), columns Event (About, Speakers, Venue), Explore (Why Attend, Themes, Attendees, Talks, Tickets, Sponsor), More (Contact, Privacy), social links (X, LinkedIn, YouTube, Instagram). Contact email shown (replace with media@ethglobal.com for the media site). "© 2026 ETHGlobal. All rights reserved."

## 8. Layout feel / sections of the live home
Dark, institutional, polished: black/ink sections with a gridded purple hero, yellow accents, a scrolling stat marquee ("2,500+ ATTENDEES … 130+ SESSIONS"), photo carousel/gallery, "Who's in the Room" category cards, themes in 3 groups, speaker section on light (#f5f3ef) background with a faint grid, tickets on #09090b, venue full-bleed photo (Javits), FAQ on light. Inner pages (e.g. /apply/media): ink hero header with grid, white (slate-900 text) form area in a max-w-4xl container, dark footer.

## 9. Logo files
- Live-site logo: https://ethconf.com/_next/static/immutable/media/ethconf.2auwrun2qp-ba.svg (white wordmark, viewBox 795×291) -> assets/logos/ethconf-logo-live-site.svg (identical to assets/logos/ethconf/ethconf-logo.svg from the handoff).
- assets/logos/ethconf/: ethconf-logo.svg (white), ethconf-logo.png (3180×1164 transparent, white), ethconf-logo-ink.svg (#0f0321 for light backgrounds).
- Favicons: https://ethconf.com/icons/favicon.svg, favicon-96.png, touch-icon-180.png (saved in assets/logos/).
- No icon-only/stacked lockup exists. Do not use logos/report-orgs (past-speaker orgs, not partners).

## 10. Application form fields (VERIFIED from the live form, captured Dec 15, 2026; full detail in apply-media-form-fields.md, screenshots/apply-media-form-01..04.png)
Intro: rules box + required checkbox "Yes, I am the primary applicant" + "Continue to Application".
1. "How are you covering ETHConf?" two cards: Traditional Media (staff/freelance journalist for an established outlet) / New Media (independent creator, podcaster, video host, newsletter writer).
2. Outlet Details: Outlet Name, Website.
3. Applicant Information: Email (locked, from account), First Name, Last Name, Title / Role, Current City (city search), X (Twitter) with @ prefix, LinkedIn.
4. Coverage Details (textareas): Recent coverage links* (3-5 pieces, one URL per line), What do you plan to cover at the event?*, Audience reach, Previous crypto / Ethereum event coverage, Equipment or special access needs.
5. Consent checkbox (ETHGlobal code of conduct, Terms, Privacy) + "Submit Application" button.
The mockup must use blank/dummy values (do NOT use the prefilled name/email seen in the screenshots) and have submission disabled.
