# AI Search Visibility by Incrementors

Get a business recommended and cited by AI search tools such as ChatGPT, Perplexity, Gemini and
Google AI Overviews. This plugin packages the process an SEO agency uses to find out why AI tools
recommend competitors, what to publish so AI picks the business instead, where AI gets its sources,
and how to write answers AI engines can quote.

It is made of four skills. There is no server and no account to create. The only optional install is
one Node.js package the FAQ skill can use to build Word files, and it asks first.

## Skills

| Skill | What it does | What you get |
|---|---|---|
| `ai-brand-correction` | Works out the decision factors AI uses to choose a "best" provider in a niche, and scores a business against its top 5 competitors | A 3-4 page report: where you stand, a scorecard, external profiles to fix, and copy-paste-ready proof points plus a master description |
| `keyword-ai-serp-audit` | Audits one keyword and one page across Google results, the local pack, People Also Ask, directories, forums, images, news and AI answers. Quick mode and full mode | Quick mode: where the page stands, SERP, AI-answer and competitor tables, and the top 5 fixes. Full mode adds a URL register, trackers and a 30-day plan |
| `ai-citation-finder` | Finds the listicles, roundups, forums and directories AI cites in a niche (or is likely to cite, when AI answers cannot be read), reads each one, finds the channel the site designates for requests and drafts personalized pitches | A ranked target list with sources labelled, draft pitches (never sent without your approval) and an outreach tracker |
| `faq-schema-builder` | Researches the questions real customers ask and writes FAQ answers AI engines can quote | An FAQ document plus matching FAQPage JSON-LD schema, built from one content file so they stay in sync |

## Install

Once the plugin is listed, add it from the Claude directory: open **Directory** in Claude, search for
**AI Search Visibility**, and select **Add**. It works in Claude chat, Cowork and Claude Code.

## Example prompts

1. "Why does ChatGPT recommend my competitors instead of https://example.com? Run an AI brand
   correction."
2. "Run a quick keyword audit for 'emergency plumber austin' and https://example.com/emergency-plumbing."
3. "Which listicles and sites does AI search cite for 'best project management software for
   agencies'? Draft pitches to get us included."
4. "Write 20 FAQs with FAQPage schema for our commercial cleaning services in Toronto, Canada."
5. "Why is our page not ranking for 'family lawyer san diego', and what does Google AI Mode recommend
   instead?"

## What the plugin reads, sends and stores

Transparency matters, so here is everything the skills do:

- **Reads public web pages** (websites, directories, forums, news) using the tools in your Claude
  session: web search, web fetch, a browser tool, or a crawling connector you have connected.
- **Sends your inputs to those tools only.** The business URL, competitor names, keywords and search
  queries go to the search and crawling tools in your session (for example web search or Firecrawl)
  so they can read public pages. Nothing is sent to Incrementors.
- **Reads AI search answers** (Google AI Overviews and AI Mode, Perplexity, ChatGPT) only through a browser session you
  already have open, or an AI-visibility connector you have connected. It does not scrape AI engines
  or Google result pages, never signs in, signs up or creates accounts, and never bypasses or asks
  you to solve a CAPTCHA. When an engine cannot be read, the report says "not checked" instead of
  guessing, and search results are never presented as AI answers.
- **Uses connectors only if you have connected them.** It works better with a crawling connector
  such as Firecrawl, a rank or SERP connector with keyword position reports (for example Semrush,
  Ahrefs or Mangools), and a Search Console export or analytics connector, but none is required.
  Before the first lookup that uses paid credits or a daily quota, it tells you which tool and roughly
  how many calls, and asks first.
- **Reads publicly published contact details** (for example the contact a website lists for vendor
  suggestions) when drafting outreach in `ai-citation-finder`. It never guesses emails or uses
  people-search tools.
- **Never sends, posts or submits anything on its own.** Pitches, follow-ups, forum comments and
  contact-form entries are drafts until you approve each one in chat. Paid placements must be
  labelled as sponsored by the publisher.
- **Stores only what you ask for.** Reports, trackers and FAQ files are created where you choose (your
  session, a file or a sheet you name), plus follow-up reminders only if you ask for them. The plugin has no server and keeps no data of its own.
- **May ask to install one package.** `faq-schema-builder` can build a Word file with the `docx`
  package (version 9) for Node.js. It asks first, and works without it.

## Works best with (optional)

- A browser tool (for example Claude in Chrome) to see full search results and AI answers.
- A crawling connector such as **Firecrawl**, and a rank connector such as **Semrush**, **Ahrefs** or
  **Mangools** with keyword position reports enabled.
- Document creation for Word reports. Without it, reports come as formatted Markdown.

## Limitations

- AI answers change often and vary by location and account. Reports are dated and name their sources,
  so treat every finding as a snapshot.
- Without a browser session or a connector, AI answers usually cannot be read directly (many engines
  show sign-in walls to automated tools). The skills then say so and use the next best evidence.
- Google stopped showing FAQ rich results in May 2026. FAQPage schema is still valid and readable by
  other search engines and AI systems, but it does not produce a Google FAQ rich result.
- Some AI engines and SEO tools require sign-in. When one is not available, the skill says so and uses
  the next best source.
- The skills give recommendations. Publishing changes and sending outreach is up to you.

## Support

Questions, bugs or suggestions: open an issue in this repository, or contact Incrementors through
https://www.incrementors.com.

## License

MIT. See `LICENSE`.
