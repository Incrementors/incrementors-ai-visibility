---
name: keyword-ai-serp-audit
description: >
  Audit how visible one keyword and one target page are in Google results, the local pack, People
  Also Ask, directories and top-lists, forums, images, news, and AI answers (Google AI Overviews and
  AI Mode, Perplexity, ChatGPT), using live data only. Quick mode gives where the page stands and the
  top 5 fixes; full mode adds a URL register, trackers and a 30-day plan. Use when the user gives a
  keyword and a URL and asks to audit or improve rankings, asks why a page is not ranking, wants to
  check a keyword on Google and in AI answers, wants SERP research, or wants to know why competitor
  business profiles rank.
---

# Keyword SERP and AI Search Audit

Turn one keyword and one target URL into an evidence-based visibility plan. Every finding must come
from live data (real results, real pages, real AI answers), never from memory. Record every URL,
position, date and source, so the audit can be repeated and compared later.

## How to get the data (read first)

Use these sources, in this order of preference. Say in the report which ones you used.

**Google rankings and SERP features**
1. A rank or SERP connector the user has connected (for example Semrush or Ahrefs), with the location
   set in the tool.
2. A browser tool in a session the user controls.
3. Web search. Web search tools are **not** Google and return a different order. Never report their
   order as a Google position. Write "Google position: not checked" and list web search results
   separately, labelled with the tool's name.

**AI answers (Google AI Mode, Perplexity, ChatGPT)**
- Only through a browser session the user already has open, or a connected AI-visibility connector.
- A Google AI Overview or AI reply shown on the normal results page counts as a Google AI answer:
  record it.
- For each engine that cannot be reached, or shows a sign-in wall, sign-up wall or CAPTCHA, record
  **"not checked: [reason]"** and move on.

**Paid lookups.** Before the first lookup in a tool that uses credits or a daily quota (rank tools,
AI-visibility tools, paid crawls), tell the user which tool and how many lookups the audit needs, and
wait for a yes. Quick mode needs about 1-2 rank lookups.

**Ordinary web pages** (the target page, competitors, directories, forum threads, news articles):
web fetch, a browser tool, or a crawling connector such as Firecrawl.

**Search Console data (optional):** a connected analytics connector, or an export the user pastes.

**Do not**
- use crawlers, scrapers or proxies to fetch Google, Perplexity or ChatGPT result pages. (A rank
  tool's own stored copy of a results page, returned as a link in its output, may be read: it is the
  tool's output, not a new request to Google.);
- retry a blocked request through a different proxy, or use stealth or premium proxy settings;
- sign in, sign up, create accounts, or ask the user to solve a CAPTCHA so you can continue. For
  Google, Perplexity and ChatGPT pages, and for any sign-in wall or CAPTCHA, stop and record "not
  checked: blocked". For an ordinary page that returns an error to one fetch method, you may try once
  with the other listed method (web fetch or the crawling connector, standard settings); if that also
  fails, record "not checked: blocked" and, in the competitor comparison, use the next same-type
  result;
- read a user's AI chat history or other conversations. Use only new searches made for this audit;
- put client names or private details into third-party tool metadata fields.

## Inputs

Ask only for what is missing and needed:
- **Keyword** and **target URL** (required).
- **Location:** for a local business, the city it serves. For a national business a country is fine,
  but Google still localizes results to a city. Record the location the results actually reflect
  (shown by the rank tool or at the bottom of the Google page), and say that the local pack reflects
  that location. For a local business, if the city it serves is obvious from the site, use it
  without asking.
- **Mode:** default quick. Offer full mode at the end.
- **Output:** default a chat report. Offer a file at the end.

To set a location, use the rank tool's location setting, or Google's own location control in a
browser. In a browser, also run one search without changing the location, as a control. With a rank
tool, do not run a control search: the tool's location setting is the record.

## Quick mode

1. **SERP snapshot.**
   - Every organic result on page 1, numbered in order (usually 7 to 10). Count a forum or Reddit
     block and a video result as one result each. List ads separately and do not number them.
   - The target page's position. If it is not on page 1, check up to position 30 (or a rank tool's
     top 100). If that is not possible, write "not in the top N checked" and never estimate.
   - If a rank tool gives only a domain for a result, find the exact page with a site map or site
     search of that domain, match it by title, and mark it "matched". If no match is found, record the
     domain and write "exact URL not recovered".
   - Which features appear: local pack, People Also Ask, AI Overview or AI reply, forums, images,
     video. Record the text and cited sources of any AI Overview or AI reply; it counts toward step 2.
2. **AI answers.** For each engine, run two prompts and record both exactly: the keyword as typed,
   and one natural buyer question (for example "Who are the best [service] providers in
   [location]?"). Record who is recommended and every cited URL exactly. Quote only short excerpts of
   answer text. Use "not checked: [reason]" where needed.
3. **Competitor comparison.** Pick the three highest-ranking page-1 results of the **same page type**
   as the target (for a service page, other service pages). List directories, forums and lists
   separately as off-page opportunities. Skip results that only appear because of the search
   location, and say so. A homepage counts as a different page type; say so when you skip one.
   Measure the target and each competitor the same way:
   - main-content word count (exclude navigation, header and footer)
   - title and H1 to H3 headings
   - schema types from the JSON-LD in the page source (a text-only scrape may drop it)
   - FAQ section and FAQPage schema
   - pricing content, proof (reviews, case studies), og:image
   - content that appears only after scripts or clicks (for example FAQ answers in a collapsed
     accordion): compare the served HTML with a rendered view and note anything missing from the HTML
   Then list what the target is missing.
4. **Search Console** (if available): last 90 days of clicks, impressions and average position for
   the keyword and page.

**Quick-mode output, in this order:**
1. Header: keyword, URL, effective search location, date, tools used.
2. Where the page stands: its position or "not in the top N checked", and, if provided, Search
   Console clicks, impressions and average position for the last 90 days.
3. SERP table.
4. AI answers table, including "not checked: [reason]" rows.
5. Competitor comparison table.
6. The 5 highest-impact fixes, each tied to a finding above, with all on-page fixes bundled as one
   release.
7. What could not be checked.
8. An offer to run full mode.

If neither a Google position nor any AI answer could be checked, say so in the first line, title the
report "On-page benchmark (rankings and AI answers not checked)", and label the competitors as taken
from [tool name] results, not from Google.

## Full mode

Run quick mode first, then these phases. Use the same data rules throughout.

Google's Forums, Images and News results need a browser session or a rank tool that supports those
result types. If neither is available, record "Google [type] results: not checked: [reason]" and use the
platforms' own pages (forum threads, outlet sites, the business's image files) as next best evidence,
labelled as such.

### Phase 0: Baseline

If Search Console data is available, record the last ~90 days for the keyword and the target page:
impressions, clicks, average position, and the nearest related queries. Otherwise use the live
position from quick mode as the baseline.

### Phase 1: Local results and business profiles

1. **Sensitive topics** (health crises, addiction, self-harm and similar) may show a crisis panel that
   suppresses the local pack, People Also Ask and AI answers. That is a finding, not a failure: the
   keyword is an organic-only contest, and local and question visibility must be won on related
   queries. Test 2-3 natural variants to find which ones show the pack.
2. **Business profile review** (local businesses only; for national businesses without a relevant
   Google Business Profile, shorten or skip this and say why): read the business's profile, then each
   local-pack competitor's: rating, review count, categories, address and phone, products or services
   listed, how often and how they post, Q&A, description, recurring words in reviews.
3. **Why do they rank:** compare review count and pace, distance, posting, and completeness, point by
   point.
4. **Name, address and phone (NAP) check:** list every variant of the business's name, address and
   phone found anywhere in this audit. More than one variant is a finding.

### Phase 2: Every page-1 result

Extend the quick-mode comparison to every organic result on page 1: meta description, image count and
sample alt text, mentions of price or cost, niche-critical terms, video embeds, bylines and dates.
For the target page also check internal links in the body (excluding navigation and footer), and
whether the main image is a real `<img>` (CSS background images are invisible to Google Images).

Summarize: the winning word-count range, the shared section structure, pages that win on a different
intent (cost pages, guides), pages that win on schema rather than length, and the target page's gap
list. Note trust signals the niche filters on, such as named methods, accreditations and "reviewed
by" bylines.

### Phase 3: People Also Ask

If the keyword has no People Also Ask box, use 4-6 related queries (cost, how long, how it works,
"best X in [location]"). For each question record the answer text, source URL and answer format. If
an answer does not load, record the question only. For AI-generated answers, record the cited
sources. Assign each question to: a section on the page, an FAQ entry with FAQPage schema, or a
supporting article. Copy the winning format, not just the topic: tables win cost questions, step lists
win timeline questions.

### Phase 4: Directories and top-lists

Collect every directory and "best of" list found. For each, check two separate things: is the
business on the platform at all, and is it in the curated top list. Review the top-listed profiles:
badges, tags, photos, completeness. Check the business's own profiles for outdated names or phones and
missing service terms. Note when one directory feeds data to others; fixing the source fixes the
copies.

Where the business is listed, find out how that directory ranks: whether the profile is claimed, what
the site says about its own ranking factors (quote short excerpts), whether placement is paid, and
whether it uses reviews. Some directories rank purely from public license or accreditation records,
so collecting reviews there is wasted effort.

Output a **directory tracker**: one row per real listing, with steps specific to its status (data
errors / listed but incomplete / not listed / paid tier decision). Put active data errors first. End
with a cross-platform clean-up row (for example standardizing the phone number) and a recheck date.

### Phase 5: Forums and community

Look at Google's forum results for the keyword and variants, and at Reddit, Quora and YouTube. Open
the threads and read posts and comments: buying criteria, fears and objections live there. Note which
competitors are recommended and why. Spot fake testimonials and never imitate them.

Actions: answer the community's trust questions on the business's own site; recommend monitoring
alerts for the user to set up (for example Google Alerts or F5Bot), with the exact queries; write
draft comments **for the user to post themselves**, value first, affiliation disclosed where rules
allow, no promotion where a community bans it. Threads that appear in both forum results and AI
citations are top priority.

In any tracker, list every thread by name and exact URL with its specific action. Keep low-value items
as rows marked low priority rather than removing them.

### Phase 6: Image search

Look at Google's image results for the keyword. Note what kinds of images rank (real photos, branded
infographics, people), which belong to the business, and from which page. Check the business's images
against Google's image guidance: real `<img>` elements, descriptive file names and alt text, images
near relevant text, a representative `og:image` (never the logo or a placeholder), image properties in
schema, an image sitemap, and modern formats. Suggest 1-2 branded graphics that match what ranks. Give
image work its own section in any plan.

### Phase 7: AI search in depth

Extend quick-mode step 2 with 3-5 more buyer questions per engine. For each, record the prompt, who is
recommended, how each business is named, and every cited source. Record any decision criteria an
engine states; those are literal optimization requirements. Every cited third-party domain is a target
to get listed or mentioned on. Fix the business's existing profiles on cited platforms first; that is
the fastest win.

### Phase 8: News and digital PR

Look at Google's news results for the keyword and variants. Record outlet, headline, date and URL.
Identify: live news to comment on with expert input (act within days), outlets that accept
contributed articles, studies worth citing on the page, and local or trade outlets to build
relationships with. Standing items: a press page, expert-source sign-ups for the user to make, a press
release routine, and story pitches built from the business's own data. Never chase negative stories
about competitors. Always disclose affiliation. Give PR its own tracker section with an "engagement
type" per row (outreach, sponsored, comment).

### Phase 9: Merge the user's own research (if provided)

Treat it as reference, not fact. Verify each URL, expand shorthand into findings and steps, and mark
each item MATCH, NEW or CORRECTION. Flag false positives and spam with reasons. Use the user's verified
specifics (license numbers, phone numbers) exactly, and let them replace earlier assumptions.

### Full-mode deliverables

1. **Audit report:** a one-paragraph summary of why the page does not rank, findings per phase with
   evidence, a competitor table, the action plan, the URL register, and what could not be checked.
2. **Tracker** (spreadsheet if available, otherwise tables): SERP results; business profile
   comparison; URL register (category | exact URL | finding | action | priority); action plan (task |
   detail | owner | week | done when); measurement (baseline, 30-day and 90-day targets); directory
   tracker; PR tracker.
3. **30-day plan:** bundle every change to the target page into **one** release; give forums, image
   search and PR each a complete section; one row per real item found with item-specific steps and
   exact URLs, never a generic checklist.
4. Offer a monthly re-check (position, local pack, AI answers, reviews), logged in the tracker. If the
   session has a memory or project-notes feature, offer to save the baseline, key findings and the
   re-check date.

## Rules

- Live data only. If something could not be checked, say "not checked: [reason]" instead of guessing.
- Keep every found item in trackers; mark low-value ones low priority rather than dropping them.
- Draft comments and outreach only for the user to send; never post or send anything yourself.
- Plain English. No em dashes in deliverables.
