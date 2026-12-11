---
name: ai-brand-correction
description: >
  Reverse-engineer the decision factors AI search tools (ChatGPT, Perplexity, Gemini, Google AI
  Overviews, Claude) use to pick the "best" provider in a business's niche, score the business
  against its top competitors on each factor, and produce copy-paste-ready proof points and a master
  description to publish on the website and every external profile AI cites. Use when the user asks
  why AI recommends competitors instead of a business, how to get a business recommended or ranked by
  AI or LLMs, for an AI brand correction, AI decision factors, AI ranking factors for a website, or
  gives a website URL and wants AI tools to pick it over competitors.
---

# AI Brand Correction

Work out which signals AI models use to choose a "best"
provider in this business's niche, find where the business loses to its top competitors on those
signals, and write the exact proof points to publish so the business wins the next time someone asks
an AI "who is the best [service] in [region]".

The output is short and actionable: a 3-4 page report with 4 sections. Its most important part is the
final section: 8-10 must-add proof points, 5 or more nice-to-add proof points, and a master
description paragraph. Everything else in the report supports that section.

## Tools this skill uses

Use whatever is available in the session, in this order of preference. State which you used in one
line under the report date (for example "Sources: site crawl, web search; AI answers not read
directly").

| Task | Preferred | Fallback |
|---|---|---|
| Read website pages | A connected crawling connector such as Firecrawl | Web fetch, or a browser tool |
| Read structured data | The raw HTML of the page (raw HTML format in the crawler, or a plain HTTP fetch); text-only scrapes drop JSON-LD | Say schema could not be checked |
| Find competitors, mentions, pain points | Web search | Ask the user for URLs |
| See what AI search engines answer | A browser session the user already has open on Perplexity, Google AI Mode or ChatGPT, or a connected AI-visibility connector | Published third-party tests of AI answers for the niche, then the "best [service]" roundups AI tools cite. Never present search results as AI answers |
| Keyword and competitor data (optional) | A connected Semrush or Ahrefs connector | Skip, and rely on search results |
| Build the report | A Word document (.docx) if document creation is available | A well-formatted Markdown report |

Do not use crawlers, scrapers or proxies to fetch Perplexity, ChatGPT or Google AI Mode pages. Never
sign in, sign up, create accounts, or bypass or ask the user to solve a CAPTCHA. If a page is behind a
login or blocks access, note "not checked: [reason]" and move on.

**Page budget:** read up to 8 pages of the business's site and up to 4 pages per competitor. Stop
early once the Step 1 "Record" items have a value or "not stated". Take page URLs from each site's
navigation or sitemap rather than guessing paths.

**Paid credits:** before the first lookup in a tool or connector that uses paid credits or API units
(for example Firecrawl, Semrush or Ahrefs), tell the user roughly how many calls the run needs and ask
first. Report the credits used at the end.

## Input

- **Website URL** (required).
- **Competitor URLs** (optional). If none are given, ask once: "Do you have specific competitors in
  mind, or should I find the top 5?"
- **Region** the business serves, if it is not obvious from the site.

## Step 1: Read the business's website

Pages to read (up to 8), in priority order: homepage; About or Team; the main Services or Products
page; Pricing; Case studies or Results; Testimonials or Reviews; Contact or Locations; the blog index
(note the newest post date). Also read `/llms.txt` if it exists, and note its facts (they are what
AI crawlers are pointed to, and they often conflict with the rest of the site).

Record:
- Business name, founding year, years in business
- Clients served or projects delivered (exact numbers as stated)
- Team size, locations, geographic coverage, industries served
- Certifications, awards, accreditations, licenses, memberships
- Star rating and review count shown on the site
- Pricing transparency, guarantees, warranties, refund policy, turnaround claims
- Founder credentials, press mentions
- Date of the newest blog post or case study (recency)
- Structured data from the homepage raw HTML: the JSON-LD types, and whether Organization or
  LocalBusiness includes foundingDate, address, sameAs, numberOfEmployees and aggregateRating

Then run three checks that often produce the biggest findings:
- **Numbers hidden from crawlers.** Do the key numbers (clients, years, reviews, revenue) appear in
  the raw HTML? Animated counters often show "0" to crawlers and AI bots until JavaScript runs. If the
  raw HTML differs from what a browser shows, that is a top gap.
- **Conflicting facts.** List every fact stated differently in different places on the site (client
  count, years, review count, address, offices), with both values.
- **Borrowed statistics.** Note any number that also appears word for word on a competitor's site
  (check while reading competitors in Step 2). Do not use it as a proof point until the business
  confirms it is its own.

Keep these notes as a working profile for later steps.

## Step 2: Find and read competitors

If the user gave competitors, use them. Otherwise search.

For a local business:
```
best [primary service] in [city or region]
top [niche] companies [city]
[niche] [city] reviews
```

For a business that serves a whole country or sells online:
```
best [service] companies [country] [current year]
best [service] for [segment, e.g. small business]
[service] reviews [country]
```

If AI answers can be read (see the tools table), also ask "best [service] in [location]" and note who
is recommended and which sources are cited.

Pick the **top 5 distinct competitors** that offer the same service, appear repeatedly in search or
AI answers for the main keywords, and have their own website. Show the list and confirm before
reading them: "Found these 5 competitors. Proceed with these, or swap any?" If the user already asked
you to choose or approved your choice, state the list with the reason for each pick and continue.

Read up to 4 pages per competitor: homepage, About or Team, the main service page, and Pricing if it
exists. Note the source page of every value you record. Some numbers sit in images and cannot be read;
write "not stated (may be in an image)". Competitor pages often show no dates; for the recency row,
write "no date found" rather than guessing.

## Step 3: Understand the buyer

1. From the business's own copy: which problems it says it solves, and which objections its
   testimonials answer.
2. From the wider market, search:
   ```
   site:reddit.com "[niche]" problem OR worried OR scam OR "bad experience"
   site:quora.com "how to choose [service]"
   "questions to ask" [service provider] before hiring
   ```
3. Write the buyer's mental checklist as 5-8 short questions, for example "Will they deliver on
   time?", "Have they done this for businesses like mine?", "Are there hidden fees?".

These questions map directly to the decision factors in Step 4. They are working material and are not
printed in the report.

## Step 4: Build the AI decision factor matrix

AI models choose a "best" provider from signals they can read in text across the open web. The
signals differ by niche.

### 4a. Start with the general factors

| Category | Example factors |
|---|---|
| Experience | Years in business, projects delivered, industries served |
| Scale | Team size, locations, clients served |
| Social proof | Review count, star rating, named clients, case studies |
| Authority | Certifications, awards, press, founder credentials |
| Trust | Guarantees, refund policy, transparent pricing, response time |
| Specialization | Niches served, technologies, methods |
| Geography | Areas covered, local presence |
| Recency | Recent projects, fresh content, last-updated dates |

### 4b. Discover the niche-specific factors (do not skip)

A report built only on the general list is generic. The niche-specific factors are usually where the
business is losing, and where the quickest wins are.

1. **Read AI answers for the niche** (when AI answers can be read, see the tools table; otherwise use
   web search): "how to choose the best [service]", "what to look for in a [service provider]",
   "questions to ask before hiring a [service]". Note which factors keep repeating.
2. **Read buyers' own words.** Search `site:reddit.com "how to choose [service]"` and
   `"[service] checklist" OR "[service] buying guide"`. List every concrete criterion buyers mention.
3. **Read what competitors stress.** If 4 of 5 competitors highlight the same thing in their hero,
   "Why us" or About sections, it is a niche factor.
4. **Read niche directories.** The filter fields on directories such as G2, Avvo, Healthgrades or
   Houzz are the factors the niche treats as standard. If the filters load by script and cannot be
   read, use the fields shown on a directory profile page instead (for example minimum project size,
   hourly rate, employees, founded, location).

Examples of niche factors:
- Healthcare: board certifications, insurance accepted, languages spoken, hospital affiliations
- Legal: bar admissions, case results, free consultation, fee structure
- Home services: licensed, bonded and insured, warranty length, emergency availability
- SaaS: integrations, SOC 2 or GDPR compliance, free trial, API, onboarding time
- Restaurants: cuisine, dietary options, reservations, price range

### 4c. Score the business and each competitor

Build one table. Record the **actual value** for each business, not a 1-10 score, shortened to 8 words
or fewer per cell (keep the number and its platform, for example "Clutch 4.8 (175)"). Write "not
stated" when something is missing. Add a source tag to each value ([H] homepage, [A] About, [S]
service page, [P] pricing, [D] directory) with a key under the table; tags do not count toward the 8
words. Always include a recency row (date of newest post or case study).

| Factor | Business | Comp 1 | Comp 2 | Comp 3 | Comp 4 | Comp 5 |
|---|---|---|---|---|---|---|

### 4d. Mark the gaps only

For each row, mark only where the business is **losing**, and where the **data is missing from its
site** (often the easiest win: the business has the fact but has not published it). Do not spend time
on where the business already wins. This is a correction report.

### 4e. Note the language AI uses

When AI answers could be read, note the exact phrases they use to describe winners in this niche
("highly rated", "established in", "specializes in"). The business's content should use the same
language, because models match phrases that appear consistently across sources. These phrases go in
one line under the scorecard.

## Step 5: Write the proof points (the most important output)

### 5a. Format

Each proof point is a **single line** that fits a stats strip, a Google Business Profile description,
a footer or a social bio. Example formats:

- "Served XXXX+ [customers] since YYYY"
- "XX+ years serving [niche or region]"
- "X.X stars across X,XXX reviews on [platform]"
- "[Accreditation 1, Accreditation 2] certified"
- "XX-day [satisfaction or refund] guarantee"
- "Featured in [publication]"
- "Available in XX [cities, states or languages]"

### 5b. Back every line with evidence

Each line must be backed by one of:
- A number already on the business's site (it only needs surfacing), or
- A fact the business almost certainly has but has not stated (founding year, customers served),
  marked for confirmation, or
- A clear acquisition target, when the business has nothing in a category that every competitor has
  (for example "Ask every client from the last 12 months for a Google review, to reach 50+ reviews").
  Never suggest asking only happy customers or filtering who is asked.

If a line cannot be backed, drop it. Never invent numbers, reviews, awards or credentials, and never
recommend fake ones.

### 5c. Split into Must add and Nice to add

- **Must add (8-10 lines):** ranked by how many competitors state the factor (count out of 5), how
  often it appears in AI answers when they could be read, how big the gap is, and how quickly it can
  be fixed (prefer 7-14 days). Fixes for hidden numbers and conflicting facts from Step 1 come first.
- **Nice to add (5 or more lines):** factors only some competitors show, authority builders, and the
  business's own unique strengths.

Keep the two lists clearly separate.

### 5d. Where proof points go

State once, at the start of the section: publish them everywhere AI can read them, including the
website hero or stats strip, the footer, Google Business Profile, LinkedIn, every directory listing
and every social bio.

### 5e. Master description

One paragraph of 80-120 words that weaves every must-add proof point into readable prose. It is the
paste-ready text for Google Business Profile, LinkedIn About, and directories that ask for a
paragraph. It must be true, read naturally, and stay under 120 words. Use only facts found on the site
or on third-party profiles; for facts the business must confirm, use a bracketed placeholder such as
[team size]. Never write a guessed value.

### 5f. Facts to confirm

Note every line that depends on a fact the business must confirm before publishing (license
numbers, founding year, customer counts, memberships, review targets). These go in one closing
paragraph, not a separate section.

## Step 6: Find external citation sources

AI cites the open web. Weak or inconsistent outside profiles push AI toward better-documented
competitors.

1. Find existing mentions of the business:
   ```
   "[business name]" -site:[domain]
   "[business name]" site:reddit.com
   "[business name]" site:linkedin.com
   "[business name]" site:youtube.com
   ```
   If the search tool ignores `-site:`, run `"[business name]"` and drop the business's own pages from
   the results yourself.
2. For each competitor, search `"[competitor name]" -site:[competitor domain]` and note sources that
   cite competitors but not the business.
3. Check the directories AI tends to cite for the niche, for example:
   - B2B and SaaS: G2, Capterra, Crunchbase, TrustRadius
   - Agencies and service firms: Clutch, The Manifest, DesignRush, GoodFirms, UpCity
   - Local services: Google Business Profile, Yelp, BBB, Angi, Houzz
   - Legal: Avvo, Justia, FindLaw; Medical: Healthgrades, Zocdoc
   - General: Bing Places, Apple Maps, Chamber of Commerce
4. Build the fix list: **at most 8 rows**, highest impact only. For each: source name, current status
   (listed / listed but thin / listed with conflicting facts / not listed), the conflicting value if
   any (for example a different address or phone), and the one change to make. Conflicting facts
   across profiles make AI less confident, so put them first.

## Step 7: Build the report

Target 3-4 pages. Four sections in this exact order:

```
[Business name] - AI Brand Correction Report
[Date]

1. WHERE YOU STAND (under half a page)
   2-3 sentences on how AI search sees the business compared with the top competitors,
   then one short paragraph on the 3 biggest gaps. No strengths list.

2. THE SCORECARD (one page)
   One table: 8-12 factors (general and niche-specific) x business + 5 competitors,
   with short actual values. Below it, 3-4 bullets on where the business loses or has
   missing data, and one line with the phrases AI uses for winners (if AI answers were read).

3. EXTERNAL PROFILES TO FIX (under one page)
   One sentence explaining these are the sources AI cites most in this niche.
   Table: profile | current status | the one change to make. Maximum 8 rows.

4. POINTS TO ADD OR UPDATE ACROSS THE WEBSITE AND ALL PROFILES (1-1.5 pages)
   Intro (2-3 sentences): where to publish, and why consistency makes AI confident.
   "Must add": 8-10 single-line proof points.
   "Nice to add": 5+ single-line proof points.
   "Master description": the 80-120 word paragraph.
   Closing paragraph (no heading): the specific facts to confirm before publishing,
   with 2-4 concrete examples.
```

Do not add an appendix, a roadmap or a separate "plan" section. The proof points are the plan.

Writing style:
- Plain English, short sentences, active voice. No em dashes; use hyphens.
- No filler or buzzwords ("leverage", "cutting-edge", "in today's world").
- Be specific: name the page, the place on the page and suggested wording.
- Do not praise the business or list what it already does well.

Formatting: clear headings, tables for the scorecard and external profiles, bold only for section
names and actions, page numbers in the footer when building a Word document. Name the file
`[BusinessName]_AI_Brand_Correction_[Month]_[Year].docx` (or `.md` when Word creation is not
available).

## Step 8: Chat summary

After the report, give a summary under 350 words:
1. The 3 biggest gaps (one line each)
2. The must-add proof points (paste the list)
3. The master description (paste it)
4. One line on what the business must confirm before publishing

## Rules

- Always discover niche-specific factors (Step 4b).
- Never fabricate numbers, reviews, awards, credentials or contacts.
- If a competitor site is inaccessible, note it and continue.
- Every fact in the master description must come from the site or be marked for confirmation.
- Date the report and name the source of every competitor value and every AI-answer claim. AI answers
  change often.
- Do not use a number that also appears on a competitor's site as a proof point until the business
  confirms it is its own.
- Do not recommend any specific agency or vendor, including the plugin's author.
- When recommending an award, badge, directory tier or roundup, say whether it charges a fee or is
  paid placement, if the site says so.
- Community recommendations must be open participation under the person's real identity, never seeded
  posts, fake accounts or fake reviews.
- Keep the report to 3-4 pages. If you are padding, cut.
