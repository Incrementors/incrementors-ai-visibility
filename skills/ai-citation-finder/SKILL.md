---
name: ai-citation-finder
description: >
  Find the listicles, "best of" roundups, forums and directories that AI search tools cite (or, without
  a browser, are likely to cite) for a business's niche, read each one to learn its criteria and
  whether placement is paid, find the channel the site designates for such requests, and draft
  personalized inclusion pitches (drafts only, never sent without approval) with a tracker. Use when
  the user asks which sites AI cites for their keywords, wants a business added to "best of" lists or
  roundups that already rank competitors, wants listicle or roundup outreach drafted, or wants an AI
  citation outreach tracker.
---

# AI Citation Finder

Find the pages AI models and search engines use when someone asks "what's the best [product or
service]" in this niche, then turn that list into a worked outreach plan: who to contact, through
which channel, what to say, and where each attempt stands.

Getting into a roundup that already ranks competitors is different from guest posting. You are not
proposing new content; you are asking a publisher to add the business to a page that already has a
structure, criteria and entries. The pitch works when it maps the business onto that structure.

## Tools this skill uses

- **AI answers and their sources:** a browser session the user already has open on Perplexity or
  Google AI Mode, or a connected AI-visibility connector. Do not scrape Perplexity, ChatGPT or Google
  result pages, and do not retry a blocked request through another tool.
- **Fallback:** web search. Then label every source with where it came from (`AI: Perplexity`,
  `AI: AI Mode`, `Search: [tool], query N, position P`; if the tool gives no ranking position, use the
  order of the result and say so once in the report), and say in the first line of the report whether
  any AI citations were confirmed. If the search tool adds its own generated summary, do not treat it
  as an AI answer; use only its result URLs.
- **Reading pages:** web fetch, a browser tool, or a crawling connector such as Firecrawl. Read the
  footer too; disclosures often sit there.
- **Paid credits:** before the first call to a tool or connector that spends paid credits (for
  example Firecrawl, Semrush, Ahrefs or an AI-visibility tracker), tell the user roughly how many calls
  the run needs and ask to continue. Report the credits used at the end.
- **Drafting emails (optional):** an email connector the user has connected. Without one, give drafts
  in the report.
- **Tracker (optional):** a spreadsheet connector or file in the location the user chooses. Without
  one, give the tracker as a table.
- **Follow-up reminders (optional):** a scheduling tool, only if the user asks for reminders.

Never sign in, sign up, create accounts, or bypass or ask the user to solve a CAPTCHA.

## Before starting

Ask for anything not already clear:
1. The business and what is being pitched (a product, a service, or the brand).
2. The niche, and the buyer-intent phrasing customers use ("most reliable place to buy X", "best X
   for small businesses").
3. Constraints: required disclosures, platforms to avoid, tone rules, budget for paid placements.
4. Who signs the pitches (name, title, reply-to address) and any required footer.
5. If emails will be drafted in a connected mailbox: **which account**. Check its identity with the
   email connector before drafting; never assume, because several mailboxes may be connected.
6. Where to keep the tracker (an existing sheet, a new one, or a table in the report).

## Step 1: Discover sources

Run the business's real money queries, not generic keywords: "most reliable platform to buy
[product]" rather than "[product] providers". Use 2-3 phrasings of the same intent; each surfaces a
different set. When an AI Sources list is available, record every source URL in it, not only those
visible in the answer text.

Also run these on whatever web search tool is available, and record which tool was used:

```
best [service or product] for [audience] [current year]
top 10 [service or product]
[service or product] comparison OR vs OR ranked
"best sites to" [buy product]    (product niches only)
```

If the user pastes target URLs, still sort them (Step 2) before reading them.

## Step 2: Sort every source

- **Third-party listicles and roundups:** ranked pages by a publisher that does not sell the same
  service. Main outreach targets.
- **Vendor-owned roundups:** lists published by a company that sells the same service and ranks itself
  or a partner first. Low priority; pitch only if the page already lists outside competitors on equal
  terms, and acknowledge in the pitch that they are a vendor.
- **Forums and user content:** Reddit threads, Quora answers, YouTube reviews. The action is genuine,
  disclosed participation by the user under their real identity, not outreach. Never suggest seeded
  posts or fake accounts.
- **Listing and review platforms** (Trustpilot, G2, Clutch, curated directories that accept
  applications): not outreach targets. The action is an owned profile or application. The user creates
  any account; prepare the profile or application content against the platform's published criteria
  and record the status `Needs profile build`.
- **Single-brand reviews, vendor service pages and how-to guides** with no ranked list: drop by
  default, and confirm with the user.
- **The business's own pages:** exclude, but note that they rank for the query.

Confirm the categories and any exclusions with the user before deep research (if the user already
approved defaults, state them and continue).

## Step 3: Rank, then read the top targets properly

Rank listicles before reading: third-party publishers first, then pages that appear for more than one
phrasing or are confirmed AI citations, then recency and authority. **Deep-read the top 10 by
default** (or the number the user sets). Tell the user which were left and offer the next batch.
Sorting from titles and snippets is provisional: if a page you open has no ranked list of providers,
mark it `Dropped (category)`, do not count it toward the deep-read number, and if it links to a
provider list on the same site, read that list instead (provenance: `Linked from [URL]`).

For each target, open the full article and record:
- The stated or implied **selection criteria**, including hard exclusions (for example "agencies under
  50 staff are not considered").
- The **existing entries**: how they are described, their format, what they have in common, and
  whether the same competitor appears on several targets.
- **How the page makes money.** Bylines such as "Guest Post", "Partner Content", "Sponsored", or a note
  that editorial staff were not involved, mean a paid program. Also treat as likely paid, even without
  a label: exact-match commercial anchor links in the intro, entries added after the numbered list,
  entry links that go to a quote or lead form, and "how we make money" notes about supplier fees. Mark
  these with the status `Paid - needs approval`, write `Likely paid (undisclosed): [signal]` in Notes,
  and ask the publisher rather than assuming.
- If **the whole article is a competitor's sponsored post** (company byline, "our company" in an
  entry), the business cannot be added to it. The opportunity is the publisher's own sponsored
  program: find its advertiser page.
- Whether the URL is **dead** (404). Pitch a fresh placement instead, and say so.
- The **gap** the business fills: a criterion the page cares about that the business meets better or
  differently than the current entries.
- If a page has no readable text, use a browser tool or a crawler's JavaScript-rendering option. If
  neither works, mark it `Unreadable`; never pitch a page you have not read.

## Step 4: Detect networks before pitching each site

- The **footer** often lists sister publications under one parent company.
- The **About page** shows the parent company or a sponsored-content service.
- Syndication platforms (for example MSN) show "Story by [author] - [publisher]"; the original
  publisher is the real target.
- National chains often run one central sponsored-content program; find the chain's advertising page.

One pitch to a network contact can cover every domain in the network. Note it in the tracker so the
same company is not pitched twice under different names.

## Step 5: Find the right channel

First, use the channel the site designates for this kind of request ("suggest a vendor", "sponsored
content", "advertise", "partner"). Respect statements such as "no guest posts" or "we do not accept
unsolicited pitches" for an inbox. If there is no designated channel, use, in order:
1. The author's or editor's email, if the site publishes it for contact.
2. A named business contact on the About page.
3. A general editorial or contact inbox.
4. A contact form; record its exact URL.
5. Phone only; record it, but prefer email or a form. For a paid program reachable only by phone,
   the user asks for the advertising or sponsored-content contact; do not pitch on the call.

Record only contact details the site itself publishes. Never guess an email, and never look people up
with people-search tools or personal social profiles.

## Step 6: Draft personalized pitches (never send)

For each target:
- Name the article and publication, and use the sender details from the intake.
- Mirror the page's own criteria and show exactly how the business meets them. No boilerplate.
- Use only facts verified on the business's own pages or supplied by the user. Mark anything else
  `[CONFIRM: ...]` and list those gaps for the user.
- If the business fails a hard criterion the page states, do not draft; set the status `Not a fit`
  with the reason.
- For a paid or advertorial program, say so plainly and ask about the program directly. Any paid
  placement must be labelled as sponsored by the publisher, with links marked `rel="sponsored"` or
  `nofollow`. Never propose an unlabelled paid link.
- For a dead URL, pitch a fresh placement. For a network contact, name all covered domains in one
  email.
- End each draft with the sender's name and company and a one-line opt-out ("If this isn't relevant,
  just let me know and I won't follow up").
- Keep it human: concrete, specific, no em dashes, no filler, no generic flattery. Do not write
  near-identical drafts for many sites.

Save each pitch as a **draft only**, in the agreed mailbox or in the report. Never send a pitch,
follow-up or reply without the user reviewing it and explicitly approving it in chat. Draft at most 10
pitches per run unless the user raises the limit. When reporting back, say clearly that nothing was
sent.

## Step 7: Contact forms

When a target has only a web form, list the exact form URL and every field with the value you propose
(respecting any length limits), and ask the user to approve the values. Only after approval, and only
if a browser tool is available, fill the form; then stop and ask again before submitting. Without a
browser tool, give the field values for the user to enter.

## Step 8: Keep one tracker

Columns at minimum:

`Website | Type | Provenance | Network or owner | Source URL | Channel or contact | Status | Follow-up dates | Notes`

- **Type** is one of the Step 2 categories.
- **Provenance** is where the source came from (`AI: Perplexity`, `Search: [tool], query N, position P`).
- **Status** must reflect what actually happened; two can apply together (for example
  `Form required` + `Paid - needs approval`):
  `Not started`, `Drafted (not sent)`, `Sent` (only after the user confirms they sent it),
  `Form required`, `Paid - needs approval`, `Hold: needs info from user`, `Not a fit`, `Unreadable`,
  `Dropped (category)`, `Needs profile build`, `Responded`, `Accepted`, `Live`, `Rejected`,
  `No response`.

When one network pitch covers several domains, give every covered row the same status and note which
row holds the draft. Keep contact details only in the tracker and report the user chose, and remove a
contact if the user or the contact asks.

## Step 9: Follow-ups (only after a real send)

Only once the user confirms a pitch was sent:
- Follow-up 1: 5 business days after the pitch.
- Follow-up 2: 5 business days after follow-up 1.
- No reply after follow-up 2, or any opt-out: mark it and stop.

If the user wants reminders and a scheduling tool is available, schedule both dates at once, with a
self-contained reminder that names the contact, the article URL, the sending account, the tracker
location, and the instruction to **draft** the follow-up, not send it. Never schedule anything for a
pitch that was only drafted.

## Rules

- Read a target fully before drafting for it.
- Drafts only. Nothing is sent, filled or submitted without explicit approval in chat.
- No invented contacts, facts or citations. Search results are never presented as AI citations.
- Respect each site's stated rules about pitches.
- Status must match reality: "Drafted" and "Sent" are different.
- Collapse networks before multiplying outreach.
