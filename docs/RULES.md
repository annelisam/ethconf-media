# Rules for the ETHConf media landing page mockup (read first)

Compiled Dec 15, 2026 from the parent's steering notes plus the brand-guide-ethconf skill.

## Facts
- Name: write "ETHConf" with no year. Year only in date lines.
- Dates/venue: **June 14–15, 2027**, Javits Center, 429 11th Ave, New York, NY 10001 (New York City). Two-day conference. Ignore anything saying June 14–16 or three days.
- Tagline: "World's largest institutional Ethereum event".
- Speakers: **150+** (approved by Annelisa Dec 9; ethconf.com home still shows 100+ — see site-raw/MISMATCHES.md). The 2027 lineup is NOT announced: say "2027 speaker lineup to be announced". Past speakers come from ethconf.com/speakers only.
- Public numbers come only from ethconf.com (home stat strip: 2,500+ attendees, 800+ companies, 150+ speakers, 53% C-suite attendees, 90% C-suite speakers, 60+ countries, 130+ sessions). NEVER use /workspace/bot-coach/data/hq-latest.md or any HQ/internal number.
- The 2026 report is not public: use no report numbers/charts.
- Press contact: **media@ethglobal.com** (not hello@). Media application URL on the real site: https://ethconf.com/apply/media.
- Anything partner/prospect related is NOT a confirmed partner: list NO partners/media partners/sponsors, no partner logos. (The 2026 logos on ethconf.com/sponsor are last year's sponsors; no 2027 sponsors announced.)
- Don't invent any facts; mark anything unverified as "TBC".

## Coverage section
- No verified list of past articles exists. The coverage wall uses clearly labeled placeholders: **no headlines, dates, URLs or quotes**.
- An "As covered by" style outlet-name list is allowed (outlet level only) for ETHConf 2026 coverage: Bankless, Boys Club, Cointelegraph (the 2026 media partner), Milk Road, The Block, The Defiant, WallStreetBets, Coinage, The Information. Plain text names; no logos unless Annelisa supplies them.
- NEVER feature or mention CoinDesk, Blockworks, Messari or chain-first outlets, even if you find their coverage. (consensus.coindesk.com/press is used only as an internal structural reference; do not name or link it anywhere in the site, README or comments.)
- Nothing goes public until Annelisa approves it.
- Source: /workspace/ethconf-media/coverage/past-coverage-status.md (copied to assets/quotes/).

## Copy rules
- Never mention bots/AI agents.
- Never use "Whether it's…" or "from ___ to ___" constructions.
- Brand voice: authoritative, institutional-grade, polished, measured; no hype, no crypto slang, no excessive emojis, no em dashes in email-style copy. Don't use "ETHConf 2027" or "ETHConf 2026" as a name. Attendees are "attendees", never "hackers". Never present attending companies as speakers.
- Never put ETHGlobal blue CTAs or hackathon orange (#ff7000).
- Media accreditation rules from ethconf.com/apply/media may be quoted as-is: active coverage; one pass per person (non-transferable); no paid promotion; embargoes respected; review typically takes 2–4 weeks, decision by email; accreditation is granted to outlets, primary journalist/creator applies and can then share ticket codes with colleagues.

## Styling
- Match ethconf.com. Ink/dark purple **#0f0321**. Brand fonts per brand guide: Borax Variable (display), Overpass Mono (labels), Instrument Sans (body). The LIVE site CSS actually loads Hanken Grotesk, Playfair Display, Overpass Mono (see styling.md). Recommended: follow the live site's CSS for fidelity, with the brand fonts as the intended spec; flag the choice to Annelisa.
- Yellow #f6d900, light #f5f3ef.

## Build/repo
- Repo annelisam/ethconf-media must be **private**, README "ETHConf media landing page mockup".
- Two pages: media landing page (coverage, press info) and a separate application form page. Form is a mockup (no real submit; point to media@ethglobal.com / ethconf.com/apply/media).
- Photos in photos/web/ are already compressed (≤2000px, JPEG q80) and safe to commit.
- Tools: logos in assets/logos/ethconf/ (official wordmark SVG/PNG).
