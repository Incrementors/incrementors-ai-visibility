---
name: faq-schema-builder
description: >
  Research the questions real customers ask (Google People Also Ask, AlsoAsked, AI answer engines,
  keyword tools) and write publish-ready FAQ answers that search engines and AI answer engines can
  quote, then deliver them as a document plus matching FAQPage JSON-LD schema. Use when the user asks
  to create FAQs, write FAQ answers, build an FAQ page or section, turn keywords into FAQs, research
  People Also Ask questions, or create FAQ schema. Works for any industry and country.
---

# FAQ and Schema Builder

Turn keywords, questions or a service page into conversational, accurate FAQ answers that AI answer
engines (ChatGPT, Perplexity, Gemini, Google AI Overviews, Claude) can quote and real customers,
including international readers, can understand. Deliver a document and matching FAQPage schema.

Read `references/writing-rules.md` before writing any answer. Read `references/research-and-tools.md`
before researching.

**About FAQ schema in Google:** Google stopped showing FAQ rich results in Search on May 7, 2026.
FAQPage markup is still valid schema.org and helps other search engines and AI systems read the
question-and-answer pairs, but never promise a Google FAQ rich result.

## Step 0: Lock the inputs

Ask only for what is missing:
1. **Business:** name, website, and the contact path for calls to action (phone, contact page or
   "get a quote"). If a brand style guide exists, follow its voice, banned words and page URLs.
2. **Scope:** keywords, questions, topics or services. If only a niche or service is given, pick
   **1 primary keyword plus up to 2-3 sub-topic keywords**, choosing those with the most demand or a
   live People Also Ask box. State them before researching.
3. **Number of questions:** default 8-12 unless the user names a number. Cover the primary keyword's
   top questions first, then at least 2 per sub-topic.
4. **Audience:** who reads this, and whether international or non-native English readers are in scope
   (default: assume some are).
5. **Locale:** the country or region whose rules, tax, currency, units and geography apply. Answers
   must fit the stated locale.
6. **Deliverable:** document plus FAQPage schema by default. Ask whether a "changes highlighted" copy
   is also wanted.

Do not write until scope and locale are clear. Start research as soon as they are.

## Step 1: Research the real questions

Collect the questions people actually ask, from **at least two independent sources**, and note the
date of each source (details and limits in `references/research-and-tools.md`):
1. **People Also Ask:** from a SERP data connector or the user's own browser. Never scrape Google
   result pages. SERP connectors usually use paid credits: tell the user which tool and how many
   lookups before running them.
2. **AlsoAsked:** guest users see cached trees; record the cache date and treat old trees as weaker.
3. **AI answer engines:** only through a browser session the user already has open, or a connected
   AI-visibility connector. Never scrape AI engines. Otherwise skip this source and say so. Never present questions you generated
   yourself as AI-engine research.
4. **Keyword data:** a connected Semrush or Ahrefs connector if available (tell the user before
   running lookups that use paid credits), otherwise related searches.

Group the questions into themes (for example Cost and Pricing, Choosing a Provider, How It Works,
Timing, Rules, Local). Say which sources you could and could not use.

## Step 2: Check the facts

Before answering questions about rules, tax, limits or specifications, verify the locale-specific
facts from authoritative sources (government sites, regulators, standards bodies, reputable industry
pages). Never invent a number or a rule. Keep a short source list for the deliverable.

**Cost questions** are often the most-asked. Cite a named third-party survey with its publisher,
sample size and date, or describe pricing models without numbers. State the business's own prices only
if the business publishes them. Do not repeat statistics found only on secondary blogs.

## Step 3: Write the answers

Full rules in `references/writing-rules.md`. The essentials:
- **Length:** 2-5 sentences, roughly 50-120 words. The first sentence (25 words or fewer) answers the
  question on its own.
- **Self-contained:** each answer fully resolves its question, so an AI engine can quote it as is.
- Conversational and plain-spoken; use "you"; vary sentence length.
- Define every acronym and piece of jargon on first use; add context for international readers.
- Ground rules in the locale with one plain lead sentence.
- **Calls to action:** on only a few answers, written as a final clause or sentence that can be
  removed cleanly (the schema leaves it out).
- No em dashes, no AI filler, no unsupported superlatives.
- Never fabricate business specifics (prices, statistics, certifications, reviews, client counts). If
  a number is not confirmed, speak generally and point to the contact path. If the business states a
  fact differently in different places, leave it out and tell the user.

## Step 4: Deliverables

Write all content into one content file in the format of `scripts/faq-content.example.json`:
`q` is the question, `a` the answer **without** a call to action, and `cta` (optional) the call to
action appended to the visible answer only. Keeping one source avoids the document and schema drifting
apart.

Then, if Node.js is available, run in a working folder (not inside the plugin folder):

```
node <this skill's base directory>/scripts/build_faq.js faq-content.json <output-folder>
```

(The skill's base directory is shown when the skill loads.) It writes `faq-schema.json` (FAQPage
JSON-LD; schema text = the visible answer minus the call to action, otherwise word for word),
`faq-answers.md`, and `faq-answers.docx` if the `docx` package (version 9) is available. It also prints
warnings to review for answer length, first-sentence length and dashes; abbreviations such as "U.S."
can throw off its sentence count. Ask the user before installing packages. If they agree, run
`npm install docx@9` in the same working folder you run the script from; the script looks for the
package there. If Node.js or the package is not available, produce the same three outputs by hand from
the content file, or use the session's own document tool.

Give the user the files, with a one-line note: place the JSON-LD in a
`<script type="application/ld+json">` tag on the same page as the visible FAQs.

## Step 5: Reviewer edits

When feedback comes back:
1. Edit the content file, then rebuild, so the document and schema stay in sync.
2. On request, produce a **changes highlighted** copy: wrap new or changed text in `[[double
   brackets]]`; the script highlights it yellow in the .docx and removes the brackets elsewhere. A
   change log table (reviewer point, before, after) is also an option.

## Quality checklist

- [ ] Primary keyword plus up to 2-3 sub-topics selected and stated; question count agreed
- [ ] Questions from at least two independent sources, with dates noted
- [ ] Rules, facts and cost figures verified, with a source list
- [ ] Every answer 2-5 sentences, about 50-120 words, with a first sentence of 25 words or fewer that
      answers on its own
- [ ] Acronyms and jargon defined; international context added; locale correct
- [ ] Calls to action on only a few answers, removable cleanly
- [ ] No em dashes, no filler, no fabricated business specifics
- [ ] Document plus valid FAQPage JSON delivered; schema matches the visible answers minus calls to
      action; no promise of a Google FAQ rich result

## Rules for tools

- Never scrape Google result pages, never bypass or ask the user to solve a CAPTCHA, and never sign
  in, sign up or create accounts. If a source is blocked, skip it and say so.
- Use signed-in AI sessions only if the user already has them open and agrees.
