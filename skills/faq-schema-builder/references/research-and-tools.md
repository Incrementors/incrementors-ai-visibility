# Research Sources and Tools

Gather real questions from at least two independent sources and note each source's date. Never scrape
Google result pages, never bypass or ask the user to solve a CAPTCHA, and never sign in, sign up or
create accounts on the user's behalf. If a source is blocked, skip it and say which sources you used.

## 1. People Also Ask (PAA)
- Best: a SERP data connector the user has connected (for example Semrush, Ahrefs or another
  provider that returns PAA questions), with the right country and language.
- SERP connectors usually use paid credits: tell the user which tool and how many lookups before
  running them.
- Or: the user's own browser session, if they ask you to use it.
- Record the PAA questions and the "People also search for" terms. Not every keyword shows a PAA box;
  record when it is absent and use related searches instead.
- If no PAA source is available, say so and rely on the other sources.

## 2. AlsoAsked (alsoasked.com)
- Shows a tree of related questions.
- Without an account you can usually read only cached trees. Record the date shown on the tree and
  treat old trees (more than about 6 months) as a weaker signal.
- Live searches and city targeting need the user's own account; skip them if the user has none.
- Some narrow terms return an empty tree, which means there is no PAA data for that exact phrase.

## 3. AI answer engines (ChatGPT, Perplexity, Gemini)
- Use only a browser session the user already has open and agrees to use, or a connected
  AI-visibility connector. Never scrape AI engines. If neither is available, skip this source.
- Prompt example: "For each of these terms, list the 4-5 most common questions real customers ask,
  buyer intent, [locale] context. Terms: ... Output only the term headings and bulleted questions."
- Never present questions you generated yourself as AI-engine research.

## 4. Keyword data
- If a Semrush or Ahrefs connector is connected, use it for question-style variants, volume and local
  modifiers. Tell the user before running lookups that use paid credits.
- Otherwise use related searches. Skip any tool that requires an account to see results.

## 5. Fact verification (rules, tax, specifications, cost)
- Verify locale-specific facts before writing them. Prefer official sources (government sites,
  regulators, standards bodies) and reputable industry pages.
- For cost figures, use a named survey with its publisher, sample size and date.
- Keep a short "sources checked" list for the deliverable.

## Recording
- Keep questions grouped by keyword, then reorganize them into themes for the final page.
- If the session has a memory or project-notes feature, offer to save the research for reuse.
