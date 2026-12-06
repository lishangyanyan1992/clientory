export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author?: string;
  date: string; // ISO date string
  tags: string[];
  sources?: { label: string; url: string }[];
}

export function getReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export const blogPosts: BlogPost[] = [
  {
    slug: "google-search-console-now-shows-your-ai-clicks",
    title: "Google Search Console Now Shows Your AI Clicks. Here Is How to Read Them.",
    excerpt: "On December 1, Google updated Search Console with what small business owners waited for all year: real clicks and CTR from AI Overviews and Google AI Mode.",
    content: "On December 1, Google updated Search Console with what small business owners waited for all year: real clicks and CTR from AI Overviews and Google AI Mode. Until this week, Search Console's Generative AI report only showed impressions. You could tell when Google mentioned your site in an AI answer, not whether anyone actually visited your business.\n\nThat blind spot is gone. Alongside clicks and CTR, Google began rolling out AI query groups with impression share bands, plus Property Groups that combine your website with verified YouTube and social profiles.\n\nFor a dental clinic, accounting practice, law firm, home-services company, or consultancy, this turns AI visibility from guesswork into a ten-minute weekly check.\n\n## What Actually Changed on December 1\n\nPreviously, clicks from AI Overviews and Google AI Mode were blended into standard web totals or invisible. Search Console's Generative AI performance reports now break out total clicks, total impressions, and average CTR for Search AI features and Discover separately from classic web results, filterable by page, device, country, and date.\n\nTwo numbers from Google's announcement stand out for smaller businesses. First, half of sites receiving daily impressions from Search AI features see a higher CTR from those AI answers than from traditional Search overall. Second, nearly a third of clicks from Search AI features come from people who had not visited that site from Google in the past year.\n\nThat matches how real clients use Google AI Mode. Someone asking \"what does an S-corp election save a two-partner agency,\" \"pediatric dentist accepting new patients near Evanston,\" or \"what to bring to an initial estate planning consultation\" has already narrowed their options inside the summary. When they click your link, they are rarely browsing casually. They are checking your credentials, confirming your service area, or getting ready to book a consultation.\n\n## AI Query Groups and the 0–20% Reality Check\n\nPeople do not type two-word phrases into Google AI Mode. They write full sentences describing their situation, location, and urgency. Because most of those prompts are unique, Google does not list individual wording for privacy reasons.\n\nInstead, Google is rolling out AI query groups inside Search Console Insights. Query groups cluster similar questions into readable topics — sorted into top, trending up, and trending down — so you can see whether \"small business bookkeeping cleanup\" or \"emergency HVAC repair cost\" is bringing your site into AI Overviews and Google AI Mode.\n\nFor any query group above 100 impressions, Google adds AI impression share across five ranges: 0–20%, 20–40%, 40–60%, 60–80%, and 80–100%. That range shows how often AI answers on that topic included a link to your property.\n\nFor an independent practice or local business, that band is a fast diagnostic. If a core service sits in the 0–20% band while a side topic sits in 40–60%, your key service page is probably missing plain, quotable facts. Usually the fix is concrete: a clinic page that omits accepted insurance plans, a practitioner bio without credentials or years of experience, or a consultancy page filled with slogans instead of scope, timelines, and cities served.\n\n## Your Website Is No Longer Measured Alone\n\nA quieter part of the December 1 release matters just as much: Generative AI reporting now extends to verified YouTube, Instagram, TikTok, and X accounts, and Property Groups automatically roll those channels together with your website in one view.\n\nWhen Google AI Mode builds an answer about a local provider, it looks beyond your homepage copy. It weighs short walk-through videos on YouTube, real project photos, practitioner bios, client reviews, and structured details from your Google Business Profile.\n\nConsistency now carries direct weight. If your website's `LocalBusiness` schema lists one suite number or set of office hours while your Google Business Profile lists another, or if your service pages describe work never echoed in your reviews or profile categories, AI systems lose confidence citing you. Matching details across your schema, Business Profile, reviews, and verified video channels reinforce the same business from every angle.\n\n## What Search Console Still Cannot See\n\nKeep two boundaries in mind before treating Search Console as the full picture.\n\nFirst, it only covers Google's search ecosystem: AI Overviews, Google AI Mode, and Discover. It does not track the standalone Gemini app, ChatGPT, Claude, Perplexity, or Microsoft Copilot. Those assistants run separate retrieval indexes with little overlap in which small-business sites they cite.\n\nSecond, while AI clicks and impressions are live globally for eligible properties, AI query groups and Property Groups are rolling out gradually. If a card is missing today, check back over the next few weeks rather than assuming your setup is broken.\n\nEven with those limits, you finally have an official baseline for Google's AI surfaces — ready to pair with real consultations and client inquiries.\n\n## Five Steps to Take This Week\n\nSet aside 45 minutes this week and run five checks:\n\n1. **Pull a 28-day AI baseline by page.** Open Search Console's Generative AI report for Search and export clicks, impressions, and average CTR by page. Note which service pages and practitioner bios already earn clicks from AI Overviews and Google AI Mode, and which core services are absent.\n2. **Rewrite high-impression, low-click pages first.** Where impressions are steady but CTR is weak, tighten the first 100 words. State plainly who you serve, where you operate, what an initial consultation covers, and what sets your business or practice apart.\n3. **Check AI query groups as they roll out.** In Search Console Insights, flag any core service stuck in the 0–20% impression share band. Add clear answers to real intake questions — timelines, required documents, pricing structure, and credentials — directly on that service page.\n4. **Match your schema, Business Profile, and video channels.** Compare your website's `LocalBusiness` schema, service pages, and practitioner bios against your Google Business Profile categories, hours, service areas, and recent local reviews. Verify active YouTube or social accounts in Search Console so Property Groups reflect your full footprint.\n5. **Log AI-referred inquiries at intake.** Add one line to your contact form and call script: \"AI assistant (Google AI, ChatGPT, Perplexity, etc.).\" Search Console counts clicks; your intake log tells you which clicks became consultations and new clients.\n\n## From Invisible Impressions to Real Client Inquiries\n\nAll year, small business owners had to take AI visibility on faith. Nobody could point to clean first-party click numbers inside Google's own reporting tool.\n\nThat gap is closed. Search Console now shows which topics earn your business a link in Google AI Mode, how often you appear, and whether real people click through. The owners and managing partners who inspect those numbers early — and sharpen the service pages, local profiles, and intake flows behind them — will turn AI visibility into steady client inquiries before competitors realize the report exists.\n\n---\n\n*Clientory helps small businesses and independent practices become visible to the clients who need them most — turning AI search into consultations, and consultations into clients.*\n\n**[See Your AI Visibility Score → CLIENTORY.ORG](https://clientory.org)**",
    author: "Yanyan Li",
    date: "2026-12-05",
    tags: ["AI Visibility", "Guides", "Google AI Mode"],
  },
  {
    slug: "bing-just-split-train-on-your-pages-from",
    title: "Bing Just Split \"Train on Your Pages\" From \"Cite Your Pages.\" Your Old Tags Have Until March 1.",
    excerpt: "On October 30, Microsoft announced three new preferences for how Bing's AI systems may use a website's content: AI Training, AI Grounding, and a middle setting Microsoft calls...",
    content: "On October 30, Microsoft announced three new preferences for how Bing's AI systems may use a website's content: AI Training, AI Grounding, and a middle setting Microsoft calls Limited Grounding. For the first time, a site can tell Microsoft \"don't train models on my pages\" and \"do cite my pages in Copilot answers\" as two separate decisions. The same day, Google said it will adopt a shared robots.txt training signal in 2027 and treat it as a Google-Extended opt-out.\n\nFor most immigration practices, the headline is good news. The fine print is where firms get caught. If your site carries an old NOARCHIVE or NOCACHE tag — and many firm websites do, without anyone at the firm knowing — those tags are quietly deciding today whether Copilot can use your pages. Microsoft has set a calendar for replacing them, and the first date is December 15.\n\n## Two Questions, Not One\n\nUntil now, Bing bundled two very different uses of your content. One is training: your pages become part of the data a model learns from. The other is grounding: when someone asks Copilot a question, Bing pulls your page in real time and uses it to build the answer, often with a citation back to you.\n\nFor a small firm, those are not the same thing. Plenty of attorneys are uneasy about their practice-area pages, FAQ answers, and blog posts being absorbed into model training. Very few want to disappear from the answer when a family asks Copilot \"what happens after an I-130 is approved\" or \"do I need a lawyer for an RFE on my adjustment of status.\" Grounding is how your firm gets named in that answer.\n\nThe new preferences separate the two:\n\n- **AI Training** — allow or prevent your content from being used to train AI models. This can be set site-wide in robots.txt using a new `__usage_ai-training` group, or page by page.\n- **AI Grounding** — allow or prevent your pages from being used to build AI answers. This is page-level only, set with a `Bingbot` robots meta tag or an X-Robots-Tag header. Allow is the default.\n- **Limited Grounding** — the middle option. Your pages can still inform Microsoft's own products, including Copilot and Bing's AI experiences, but are kept out of the grounding services Microsoft sells to other companies. (In the tag itself, the value is `disallowextended`.)\n\nMicrosoft is explicit about the trade-off: blocking grounding can reduce your visibility in AI answers. Neither grounding setting changes how your pages appear in classic Bing search results.\n\n## The Tags You Didn't Know You Had\n\nNOARCHIVE and NOCACHE are old directives. They originally told search engines not to show a cached copy of a page. In 2023, Microsoft repurposed them as its first AI controls. Since then, Bing has treated NOCACHE as permission to use only a page's title, URL, and snippet in its chat answers, and NOARCHIVE as a request to keep the page out of those answers and out of training altogether.\n\nThat is the problem. Most firms never chose those tags. They arrive with a WordPress privacy plugin, a \"protect my content\" setting a vendor switched on, a hosting template, or a site migration years ago. A firm that wanted to keep its content out of training may have added NOARCHIVE and, without realizing it, also kept its asylum, DACA, and naturalization pages out of Copilot answers.\n\nThis is a different question from the robots.txt AI bot list many firms have reviewed this fall. Robots.txt governs which crawlers may fetch a page. NOARCHIVE and NOCACHE sit on the page itself, in the HTML head or in a server header, and nobody sees them unless they look at the source code.\n\n## The Calendar Microsoft Set\n\nMicrosoft laid out a transition with four dates:\n\n- **December 15, 2026** — sites that currently use NOARCHIVE or NOCACHE can record temporary grounding preferences in Bing Webmaster Tools.\n- **February 1, 2027** — Bing starts honoring the new AI Training and AI Grounding preferences as it recrawls pages.\n- **March 1, 2027** — NOARCHIVE and NOCACHE stop being read as AI training or grounding preferences. Sites that want to keep a restriction must have set the new preferences by this date.\n- **September 30, 2027** — temporary grounding preferences recorded in Webmaster Tools expire, or sooner for a page once Bing recrawls it and finds a new on-page preference.\n\nTwo details matter. First, after March 1, a page that still carries only the old tags, with no temporary preference recorded, defaults to Allow for grounding until Bing finds a new preference. Second, once Bing detects any new AI Training or AI Grounding preference anywhere on your site, it ignores any NOARCHIVE or NOCACHE tags still on that site. Half-finished updates can change behavior on pages you didn't touch.\n\n## Google's Parallel Move\n\nOn the same day, Google's John Mueller said Google intends to support a shared AI training signal developed at the IETF's AIPREF working group, written in robots.txt as `User-Agent: __usage_ai-training`, and aims to support it in 2027. If a site opts out of training with that token and doesn't specifically address Google-Extended, Google plans to treat it as a Google-Extended disallow. Existing company-specific controls keep working alongside it.\n\nTreat that as a direction, not a finished standard. An IETF participant quoted in the coverage noted that significant areas of dispute remain. But the shape is clear: training and answer visibility are becoming two separate switches across the major AI providers. One caution if you add the token: keep it in its own robots.txt group. Putting it in the same group as `User-agent: *` applies the `Disallow` to every crawler, including Googlebot and Bingbot.\n\n## What to Do Before December 15\n\nThis takes about an hour, most of it with your web vendor.\n\n1. **Check for the old tags.** Open a few key pages — home, a practice-area page, an attorney bio, a recent blog post — and view the page source. Search for `noarchive` and `nocache`. Ask your vendor to check the server's X-Robots-Tag headers too, since tags set there never appear in the HTML.\n2. **Find where they came from.** Note whether the tag comes from a plugin, a theme setting, or the server configuration. That determines who changes it.\n3. **Decide training and grounding separately.** Write down the firm's position on each. A common choice for a practice that depends on being found: no training, grounding allowed.\n4. **Set the new preferences on purpose.** If you want to block training, add the `__usage_ai-training` group to robots.txt in its own block. Leave grounding at the default Allow unless you have a specific reason to restrict it. Then remove the legacy tags so nothing contradicts your choice.\n5. **Verify your site in Bing Webmaster Tools.** If you are keeping a restriction and can't update pages quickly, you'll need access there to record a temporary preference after December 15.\n6. **Watch the AI Performance report.** Bing Webmaster Tools already shows citations, cited URLs, and the grounding queries that surfaced your pages. Note a baseline now and recheck after February 1.\n\n## The Bigger Picture\n\nFor two decades, a firm's visibility choices were mostly about search results. AI answers have quietly added a second layer, and until now the controls for it were borrowed tags built for something else. Microsoft and Google are now pulling those decisions apart: whether your work trains a model, and whether it gets cited when someone needs help.\n\nThose are choices a managing partner should make deliberately, not inherit from a plugin. The firms that settle them before March 1 will know exactly why they do or don't show up when a family asks Copilot who can help with their case.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score → CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-11-05",
    tags: ["AI Visibility", "AI Search Engines"],
  },
  {
    slug: "google-keeps-a-biography-of-your-firm-ai",
    title: "Google Keeps a Biography of Your Firm. AI Mode Is Now Reading It Aloud.",
    excerpt: "On October 28, the search researcher Dan Petrovic published a teardown that should change how every immigration practice thinks about what AI search \"knows\" about it.",
    content: "On October 28, the search researcher Dan Petrovic published a teardown that should change how every immigration practice thinks about what AI search \"knows\" about it. Asking Google's AI Mode a plain question about himself — his age, no quotation marks — he got an answer drawn from a source with no URL at all. It was a stored record titled \"Person Biography: Dan Petrovic,\" with his birth year, birthplace, nationality, profession, education, and a list of \"relevant webpages.\" It came back the same way in two separate incognito sessions.\n\nCompanies get the same treatment. In a second example, AI Mode returned an \"Organization Biography\" for a business: founding year, founders, headquarters, product range, related pages. None of it was summarized from a page the company wrote that morning. It came from Google's Knowledge Graph — the entity file Google keeps on people and organizations.\n\nFor a small immigration firm, that file is a second version of your practice. You didn't write it, most firms have never looked at it, and AI Mode can now answer from it directly.\n\n## A Record, Not a Summary\n\nIn September we wrote about Google turning local knowledge panels into AI-written summaries of your Google Business Profile. That is a different mechanism. A summary is generated from copy Google can currently read. If you fix your profile description, the summary eventually follows.\n\nA Knowledge Graph biography works differently. It is a stored record about an entity — your firm, or you as the founding attorney — assembled over time from many sources and kept on file. Petrovic tied his biography to a specific Knowledge Graph entity ID and found that the version AI Mode received was richer and more current than what Google's public Knowledge Graph API shows for the same entity. In other words, there is a fuller file behind the scenes than the one most tools can see.\n\nThat has two consequences worth taking seriously.\n\nFirst, a stored record can be stale. If your firm moved offices, rebranded after a partner left, or migrated from an old domain to a new one, the record may still carry the old fact until something updates it. Your website being right today does not guarantee the record is right.\n\nSecond, the record can reach a prospective client without sending them anywhere. A fact that lives only in the Knowledge Graph has no page to link to. AI Mode can state it in the answer, and the person asking never visits your site.\n\n## The Citation May Point Somewhere Else\n\nThe most unsettling detail in the teardown is the citation. When AI Mode answered Petrovic's age question, the only linked source on the page was a Wikipedia article about a footballer — an unrelated person. It was attached to the sentence about his age, even though the fact actually came from the biography, which had no URL.\n\nThink about what that looks like for a practice. A family asks AI Mode when your firm was founded, or whether its founding attorney is admitted in your state. The answer comes from the entity record. The link next to it points to a directory listing, a news story about a different attorney with a similar name, or a page that has nothing to do with you. The prospective client sees a confident answer with a citation and has no reason to doubt either.\n\nImmigration practices are especially exposed here. Attorney names are often shared across many people. Firms frequently have Spanish, Chinese, or Vietnamese name variants, abbreviations, and DBAs. Every one of those is a chance for the entity record to merge you with someone else, or split you into two thinner entities.\n\n## Why This Matters for Who Calls\n\nPeople rarely ask an AI assistant \"is this firm good?\" in the abstract. They ask specific, checkable questions: How long has this firm been practicing? Who founded it? Is the office in Queens or Manhattan? Does the attorney handle removal defense, or only family petitions?\n\nThose are exactly the fields an organization biography carries — founding year, founders, headquarters, what the entity does. When a spouse holding an I-130 RFE or an H-1B worker counting down a 60-day grace period is deciding which three firms to call, a wrong headquarters or an old founding attorney's name can quietly take you off the list.\n\nOne more nuance from the research. Earlier testing by Natzir Turrado had found Knowledge Graph facts appearing in AI Mode only when a query was in quotation marks. Petrovic's question had no quotes, and the biography still came back. Real clients don't type quotation marks, so that difference matters.\n\nPetrovic is candid about limits: the underlying schemas came from code in a Google Earth build, which shows the structures exist but not exactly which facts carry which flags. The observed AI Mode behavior, though, is repeatable — and checking your own record costs nothing.\n\n## How to Check and Correct the Record This Week\n\nThis takes about 45 minutes the first time.\n\n1. **Ask AI Mode the direct questions.** In an incognito window, ask \"Who founded [firm name]?\", \"When was [firm name] founded?\", \"Where is [firm name] headquartered?\", and \"What does [firm name] practice?\" Then ask \"Where did [attorney name] go to law school?\" and \"What bar is [attorney name] admitted to?\" for each named attorney. Screenshot every answer and its citations.\n2. **Ask for the sources.** Follow up with \"What sources did you use for that?\" Note any answer that cites a page unrelated to your firm, or none at all — that is the signal the fact came from a stored record.\n3. **Mark every wrong or stale fact.** Old address, former partner listed as founder, wrong founding year, old domain in the links, a practice area you no longer handle. Write down the correct version next to each one.\n4. **Fix the sources that feed the record.** Start with your Google Business Profile, then your website's About and attorney pages, including Organization and Person structured data with consistent names and links to your official profiles. Then check your state bar profiles, legal directories such as Avvo, Justia, and Martindale, and any Wikidata entry for the firm or its attorneys. Use the exact same firm name, founding year, and address everywhere.\n5. **Claim your knowledge panel if one appears.** If searching your firm or attorney name shows a knowledge panel, use Google's option to get verified as the entity, then suggest edits directly. Verified entities' feedback carries more weight.\n6. **Recheck in four to six weeks.** Entity records update slowly. Re-run the same questions and compare with your screenshots.\n\nA practical note: Petrovic also observed that Google attaches provenance and usage flags to individual facts, including opt-out signals tied to Google-Extended. If your website blocks Google-Extended, facts extracted from your own pages may be held back from Gemini-related uses — which can leave third-party sources to fill the gap. That's one more reason to decide your robots.txt settings deliberately rather than inheriting them from a template.\n\n## The Bigger Picture\n\nFor years, the question was whether your website ranked. Then it became whether AI assistants could find and cite your pages. Now there is a third layer: the file Google keeps about your firm as an entity, independent of any one page, which AI Mode can read aloud with or without a link.\n\nYou can't edit that file directly. But it is built from places you can control — your profile, your site, your bar listings, the directories that describe you. Firms that keep those consistent are the ones whose biography reads correctly when a family asks the question that decides who they call.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score → CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-11-03",
    tags: ["AI Visibility", "AI Search Engines"],
  },
  {
    slug: "your-robots-txt-is-making-three-ai-decisions",
    title: "Your robots.txt Is Making Three AI Decisions for Your Firm. Google Says It Only Controls One Thing.",
    excerpt: "On October 22, Google's Gary Illyes said something on a Search Central video that every immigration practice with a website should hear.",
    content: "On October 22, Google's Gary Illyes said something on a Search Central video that every immigration practice with a website should hear. Robots.txt, he explained, is \"an access preference protocol\" under RFC 9309. It tells a crawler whether it may request a page. It \"doesn't dictate what a system does with the data\" once that page has been fetched.\n\nThat sounds like a technical footnote. It isn't. Most small-firm websites carry a robots.txt file that nobody at the firm has ever opened. It was installed by a web vendor, a WordPress plugin, or a hosting template. Some of those templates block every AI bot by default. Others allow everything. Either way, the file is quietly deciding whether your practice can be found when a family asks ChatGPT, Claude, or Gemini about an adjustment of status case or a removal defense consultation — and whether your content goes into model training you never chose.\n\nNobody at the firm decided any of it. That's the problem worth fixing.\n\n## What Illyes Actually Said\n\nThe video, the second episode of Google's \"Non-Canonical Cabinet\" series, made three points worth getting precisely right. Matt G. Southern covered it for Search Engine Journal on October 22.\n\n- **Robots.txt controls access, not use.** It governs which URLs a crawler may request. What happens to the content afterward is outside the protocol.\n- **Made-up lines do nothing.** Google supports four elements: User-Agent, Allow, Disallow, and Sitemap. A line like \"No-AI-Training\" is simply ignored by the parser.\n- **To block one AI crawler, you name it.** Illyes was direct: you \"target their specific user agent tokens explicitly in the file.\" A blanket rule catches everything; a named rule catches one bot.\n\nThat last point is the one most firm websites get wrong, because AI companies don't run one bot. They run several, and each one does a different job.\n\n## Three Kinds of AI Bots, Three Different Decisions\n\nWhen you read your robots.txt line by line, every AI-related entry falls into one of three buckets. Each bucket is a separate decision for your practice.\n\n**1. Answer-lookup bots.** These fetch pages so an AI assistant can find and cite current sources when someone asks a question. OpenAI's is **OAI-SearchBot**; OpenAI's documentation says sites that block it \"will not be shown in ChatGPT search answers.\" Anthropic's is **Claude-SearchBot**. Block these, and when a prospective client asks ChatGPT which firms in Houston handle asylum cases, your site is out of the running for that lookup.\n\n**2. Training tokens.** These govern whether your content may be used to train future models. OpenAI uses **GPTBot**; Anthropic uses **ClaudeBot**. Google uses **Google-Extended**, which is unusual: it has no crawler of its own. Google crawls with its normal user agents, and Google-Extended is a control token that decides whether that content can be used to train Gemini and to ground answers in Gemini Apps and Vertex AI. Per Google's documentation, it does not affect whether your pages appear in Google Search. One caveat Duane Forrester raised in Search Engine Journal on October 22: AI Overviews and AI Mode are governed separately, through Search Console, not through Google-Extended.\n\n**3. User-triggered agents.** These fetch a page because a specific person asked the assistant to look at it — \"check whether this firm offers consultations in Spanish.\" OpenAI's is **ChatGPT-User**; Anthropic's is **Claude-User**. OpenAI notes that robots.txt rules \"may not apply\" to these, because a human initiated the visit. Anthropic says its user agent respects robots.txt. In practice, these are the closest thing to a real person visiting your site through an AI tool.\n\nThese are three different questions. Should AI assistants be able to find and cite my firm? Should my content train future models? Should a prospective client's AI assistant be able to read my consultation page when they ask it to? A firm can reasonably answer yes, no, yes. But a vendor template that says \"block all AI\" answers no, no, no — and a template that says \"allow everything\" answers yes, yes, yes. Neither one asked you.\n\n## Why This Lands Harder on Immigration Practices\n\nImmigration clients increasingly start with an AI assistant, often in their first language, often late at night after a notice arrives. A DACA recipient trying to understand a renewal timeline, an H-1B worker after a layoff with 60 days to act, a spouse holding an RFE on an I-130 — these are specific, urgent questions, and the assistant answers them by looking up current sources.\n\nIf your robots.txt blocks the answer-lookup bots, your practice area pages are not among those sources. The assistant still answers. It just cites a directory, a national firm, or a generic explainer instead of you.\n\nThe reverse risk is real too. Many attorneys have thought carefully about where their original content ends up — the detailed guide to consular processing delays, the plain-language PERM timeline your paralegal spent a week on. If your file allows every training token by default, that decision was made for you.\n\n## What to Do This Week\n\nThis takes about 30 minutes, and most of it is reading.\n\n1. **Open your robots.txt.** Type your domain followed by /robots.txt into a browser — for example, yourfirm.com/robots.txt. It's a public file. Copy what you see into a document.\n2. **Find every AI-related line.** Look for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, Google-Extended, PerplexityBot, and CCBot. Also look for a \"User-agent: *\" line with \"Disallow: /\" — that blocks everything, including Google Search.\n3. **Sort each line into a bucket.** Answer lookup, training, or user-triggered. Write down what the line currently says: allowed, blocked, or not mentioned. Not mentioned usually means allowed under your general rule.\n4. **Make the three decisions as a firm.** For most immigration practices that want AI-referred inquiries, the answer-lookup and user-triggered bots should be allowed. Training is a judgment call — decide it on purpose.\n5. **Hand your web vendor specific instructions.** Not \"make us AI-friendly.\" Name the user agents and the rule for each. Ask them to confirm in writing which plugin or template controls the file, so an update doesn't silently overwrite it.\n6. **Check it again after any site update.** Template and plugin updates are the most common way these files change without anyone noticing.\n\nOne caution: robots.txt is a request, not a lock. Reputable crawlers honor it; it doesn't make content private. Anything you need protected should not be on a public page at all.\n\n## The Bigger Picture\n\nFor two decades, a website had one crawler that mattered and one question to answer: should Google index this? That's no longer the shape of things. An immigration firm's site is now read by search engines, by AI answer engines, by training pipelines, and by assistants acting on behalf of individual clients — each with its own name and its own rules.\n\nIllyes's point cuts both ways. Robots.txt can't control what happens to your content after it's fetched. But it does control who gets to fetch it in the first place, and that is a decision your practice should be making deliberately, line by line. In the next piece, we'll walk through what a well-configured file actually looks like for a small immigration firm.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score → CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-10-27",
    tags: ["AI Visibility", "AI Search Engines"],
  },
  {
    slug: "most-chatgpt-answers-never-check-the-web-heres",
    title: "Most ChatGPT Answers Never Check the Web. Here's What That Means for Your Firm.",
    excerpt: "On October 12, Ahrefs published one of the largest looks yet at how ChatGPT actually builds its answers.",
    content: "On October 12, Ahrefs published one of the largest looks yet at how ChatGPT actually builds its answers. Louise Linehan's team studied 66.6 million responses from free, logged-out ChatGPT sessions in August and September 2026 — the default experience a prospective client gets when they open the app without signing in. Only 14.4% of those responses ran a web search at all. When ChatGPT did search, it averaged about 1.6 lookups.\n\nPut plainly: roughly one answer in seven checked the web. The other six were written from what the model had already absorbed.\n\nFor an immigration practice, that splits AI visibility into two separate problems. Most firms are only thinking about one of them.\n\n## What the Ahrefs Data Shows\n\nA few findings from the study, as reported by Antonio Fernandez at Relevant Audience on October 13, are worth getting precisely right:\n\n- **Search is the exception, not the default.** In free, logged-out sessions, 85.6% of responses answered without a live lookup. Ahrefs notes that paid and reasoning models search more often, so this is the floor, not the whole picture.\n- **When it searches, it searches narrowly.** About 1.6 queries per searching response. That's a quick check, not a research project.\n- **Specific, factual questions pull in official sources.** In a separate test of 20,000 US prompts, factual questions — pricing, features, company details — produced answers where 84.4% cited at least one official source, and 63.4% of citations went to official sites.\n- **ChatGPT is leaning toward original sources.** Across US answers from March to September, citations shifted toward government bodies, regulators, and organizations' own pages, and away from sites that summarize them. Reddit fell from about one answer in five to about one in 43. Wikipedia fell from roughly one in seven to one in 35.\n\nThe study has limits Ahrefs states openly: one model, one period, broad prompts rather than \"best attorney near me\" questions, and citation data from Ahrefs' own Brand Radar product. Treat the exact figures as directional. The pattern is still hard to ignore.\n\n## Two Visibility Problems, Not One\n\nWhen a family asks ChatGPT about their situation, one of two things happens.\n\n**The model answers from memory.** This is most of the time. The answer reflects whatever the model learned about immigration law, about your city, and possibly about your firm, from the material it was trained on. A question like \"what does an immigration attorney do in an adjustment of status case\" or \"is it worth hiring a lawyer for a marriage-based green card\" will usually get an answer drawn from that stored picture. No page on your site is fetched. Nothing you published last month is read.\n\n**The model runs a live lookup.** This happens less often, and mostly when the question is specific and factual: a fee, a phone number, whether a firm handles removal defense, which languages a firm consults in. Here, the answer depends on what ChatGPT finds in one or two searches — and the data suggests it favors the official source, which for your practice means your own website.\n\nThese are different problems with different fixes. The first is about the long-run picture of your firm and your practice area that exists across the web — the reputation the model has already absorbed. The second is about whether your own pages state clear, current facts that a quick lookup can pick up and cite.\n\n## Why This Matters for Small Firms\n\nLarge firms and national legal directories have years of coverage working for them in the first scenario. They show up in the material models learn from simply because they have been written about so often.\n\nA three-attorney practice handling family petitions, DACA renewals, and naturalization usually doesn't have that footprint. That's the honest part. The encouraging part is the second scenario, where the playing field is more level. When a prospective client asks a specific question — \"does [firm name] offer consultations in Spanish?\" or \"how much does [firm name] charge for an I-130?\" — the lookup goes looking for an authoritative answer, and the study suggests your own site is where it wants to find one.\n\nThat's also where many firms come up short. Fees are \"call for details.\" Languages aren't listed. The consultation page doesn't say whether consultations are virtual, how long they run, or what they cost. A live lookup that finds nothing concrete has nothing to cite.\n\n## How to Test Which Problem You Have\n\nYou can see both scenarios for yourself in about twenty minutes. Use a private browser window and stay logged out of ChatGPT, so you see the default experience a new visitor gets.\n\n1. **Ask a broad question about your practice area and city.** For example: \"What should I know about hiring an immigration lawyer for an asylum case in Houston?\" Note whether the answer shows sources. If it doesn't, you're seeing the model's stored picture. Does your firm appear? Does the answer describe your practice area accurately?\n2. **Ask the same question and request a web search.** Add \"search the web\" to the prompt, or use the search option in the interface. Compare the two answers. Which firms appear now? Which sites are cited?\n3. **Ask three specific questions about your own firm.** Your consultation fee, the languages you consult in, and whether you handle a specific case type, such as consular processing or RFE responses. These are the questions most likely to trigger a lookup. Check whether the answers are correct and whether they cite your site.\n4. **Write down where each answer came from.** If the broad answers ignore you but the specific ones are accurate, your long-run footprint is the gap. If the specific answers are wrong or vague, your own pages are the gap — and that one is faster to fix.\n5. **Fix the factual gaps first.** Add clear fee ranges, consultation format and length, languages, and the case types you take to your consultation and practice area pages. Put them in plain text, not only in images or PDFs.\n\nRepeat the test in a month. The answers will change, and that change is the most useful signal you have.\n\n## The Bigger Picture\n\nIt's tempting to treat AI visibility as one question: does ChatGPT recommend us or not? The Ahrefs data suggests it's really two questions running on different clocks.\n\nOne is slow. The picture a model holds of your practice is built over years, from everything written about immigration law and about your firm across the web. The other is fast. When someone asks a specific question, the answer can change the day your website says something clearer.\n\nSmall immigration practices can't control the first one quickly. They can control the second one this week — and for the families asking specific questions about fees, languages, and case types, the second one is where the decision often gets made.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score → CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-10-20",
    tags: ["AI Visibility", "AI Search Engines"],
  },
  {
    slug: "ai-crawlers-cant-be-told-where-your-pages",
    title: "AI Crawlers Can't Be Told Where Your Pages Are. Make Them Easy to Find.",
    excerpt: "On the October 1 episode of Google's Search Off the Record podcast, Google's John Mueller made a point that's easy to miss but matters for every small firm website.",
    content: "On the October 1 episode of Google's Search Off the Record podcast, Google's John Mueller made a point that's easy to miss but matters for every small firm website. Google gives site owners Search Console, a place to submit a sitemap and tell Google where their pages are. AI crawlers, he said, usually don't offer anything like that. In his words, they \"usually don't have any kind of a Console or any setup where you can submit a sitemap file.\"\n\nSo how do they find your pages? Mueller said he's seen it in his own server logs: \"some AI crawler accesses my sitemap file.\" He's seen the same with his RSS feeds. His advice for sites that want AI systems to find their content: \"either you stick to the generic naming, call it sitemap.xml, or you focus on RSS feeds.\"\n\nThat's not a strategy question. It's a five-minute check — and many immigration firm websites would fail it without anyone at the firm knowing.\n\n## What Mueller Actually Said\n\nSearch Engine Journal's Matt G. Southern reported the episode on October 5. A few details are worth getting right, because they shape what you should do:\n\n- **AI crawlers find files by convention.** With no console to submit to, a crawler has to guess where your sitemap is. The obvious guess is `/sitemap.xml`. A sitemap with a different name, or one that isn't listed anywhere, may simply go unseen.\n- **RSS feeds are the other path.** A feed is usually linked in the head of your page's HTML, so a crawler that reads your homepage can find it without guessing.\n- **He saw it himself, but didn't name names.** Mueller didn't say which AI crawlers fetched his files, and said he doesn't know whether AI companies document this or what they do with the files once fetched. Treat this as an observation from one well-placed engineer, not a published spec.\n- **llms.txt isn't a substitute.** Asked whether the newer llms.txt file could replace an XML sitemap, Mueller compared it to an HTML sitemap, said Google's systems can't use it as one, and added: \"I think the hope is bigger than the reality.\" He doesn't object to sites trying it. He just wouldn't rely on it.\n\nThe takeaway is plain: before worrying about anything new, make sure the old, standard files exist where any system would look for them.\n\n## Why Small Firm Sites Often Miss This\n\nMost immigration practices didn't build their own websites. A web designer set one up years ago, or the firm runs on a builder or a legal-marketing platform, and nobody has looked at the plumbing since.\n\nThat's where the gaps come from. Some platforms and plugins name the sitemap something other than `sitemap.xml` — `sitemap_index.xml` or `wp-sitemap.xml`, for example — and whether the standard address redirects to it depends on the setup. Some sites have a sitemap that isn't listed in their `robots.txt` file. And many firm sites have no RSS feed at all, because the firm never had a blog, or the blog lives on a separate platform, or a redesign quietly dropped it.\n\nNone of this shows up when you look at your homepage. The site looks fine. Your practice area pages for family-based petitions, asylum, removal defense, and naturalization all load. But a crawler arriving with no instructions may find only what's linked from the pages it happens to land on — and miss the attorney bio, the consultation page, or the article explaining what changed with the latest USCIS fee rule.\n\n## Visibility Starts Before the Answer\n\nWhen a family asks ChatGPT, Perplexity, or Google's AI Mode which immigration attorney in their city handles consular processing, the answer can only draw on pages these systems have actually found. Good content that's hard to discover is, for practical purposes, content that isn't there.\n\nThat's why this matters more than its technical feel suggests. Firms spend real effort on what their pages say: clear fee ranges, the languages they consult in, the case types they take. That work only pays off if the pages are reachable. A standard sitemap and a working feed are the most basic way to make sure they are.\n\nIt's also worth keeping the claim in proportion. A correctly named sitemap won't make an AI answer recommend your firm. Mueller noted on the same episode that even Google may skip a sitemap when it doesn't see a need to crawl more of a site, and that crawl demand is \"very often based on the perceived quality of a website.\" Discoverability is the floor, not the ceiling. But it's a floor many firms haven't checked.\n\n## Five Checks to Run This Week\n\n1. **Visit `yourfirm.com/sitemap.xml`.** Type it into a browser. You should see a structured list of your pages (or a list of smaller sitemaps). If you get a 404 page, find out what your platform calls its sitemap and whether the standard address can redirect to it.\n2. **Open `yourfirm.com/robots.txt`.** Look for a line that starts with `Sitemap:` followed by your sitemap's full address. If it's missing, ask your web person to add it. It's one line, and it points any crawler that reads the file to your sitemap.\n3. **Check for an RSS feed.** On your homepage, view the page source and search for \"rss\" or \"application/rss+xml.\" If nothing comes up, check whether your blog platform offers a feed and turn it on. If your firm publishes updates on DACA, H-1B, or PERM developments, a feed is how those updates get noticed.\n4. **Make sure the pages that matter are listed.** Open the sitemap and confirm it includes your consultation page, attorney bios, and each practice area page. A sitemap that lists only blog posts, or still lists pages you deleted in a redesign, is worth fixing.\n5. **Ask for a look at your server logs.** Your host or web person can tell you whether AI crawlers are visiting your site and which files they request. Mueller's point came from his own logs — yours will tell you what's happening at your firm, not anyone else's.\n\nMost of this takes a few minutes and one email to whoever manages your site.\n\n## The Bigger Picture\n\nThere's a lot of talk right now about new files, new formats, and new tactics for AI search. Some of it will matter. But the most useful advice from Google this month was about files that have existed for close to two decades: a sitemap at the address everyone expects, and a feed linked from your pages.\n\nFor a small immigration practice, that's good news. You don't need a new vendor or a new strategy to get the basics right. You need to confirm that the pages you've already built — the ones that explain what you do and who you serve — can actually be found by the systems families are starting to ask first.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score → CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-10-15",
    tags: ["AI Visibility", "AI Search Engines"],
  },
  {
    slug: "chatgpt-can-build-the-calculator-now-it-still",
    title: "ChatGPT Can Build the Calculator Now. It Still Can't Quote Your Fee.",
    excerpt: "On October 7, OpenAI began rolling out GPT-6 in ChatGPT, with Free and Go users getting it the following day.",
    content: "On October 7, OpenAI began rolling out GPT-6 in ChatGPT, with Free and Go users getting it the following day. The headline feature is what OpenAI calls Intelligent UI: an answer is no longer just paragraphs. Depending on the question, ChatGPT can lay out a response with buttons, forms, and charts — and a user can ask it to build a simple tool on the spot. OpenAI's own examples are a savings calculator and a bill splitter.\n\nFor immigration firms, that should prompt a hard look at a familiar kind of web page: the generic explainer, the \"how long does a green card take\" estimator, the fee calculator that adds up USCIS filing fees. If a prospective client can ask ChatGPT to build that tool inside the answer, the reason to click through to your version gets thinner.\n\nBut there's a second half to this story, and it's the one that matters for your practice.\n\n## What Changed on October 7\n\nAccording to Search Engine Journal's coverage and OpenAI's release notes, here's what GPT-6 brings to the Chat tab:\n\n- **Interactive answers.** ChatGPT \"can now combine text, visuals, and interactive elements to fit your question,\" in OpenAI's words. It decides the layout per question — a form, a chart, a comparison, or plain text.\n- **Tools on request.** A user can ask for a small working tool mid-conversation, and ChatGPT builds it.\n- **Faster search answers.** For questions that use web search, OpenAI says GPT-6 Instant starts answering 44% sooner on average than the previous version. It can begin answering while still searching, then add findings without another prompt.\n- **Broad rollout.** Plus, Pro, Business, and Enterprise users got it first; Free and Go users followed a day later. Intelligent UI is arriving gradually on the web and in updated apps.\n\nOne thing OpenAI hasn't said: how sources will appear when an answer is a chart or a tool rather than text. Search answers can include citations through a Sources button, but the announcement doesn't explain how that works when the \"answer\" is a calculator. That uncertainty is worth keeping in mind.\n\n## Why Generic Pages Lose Ground\n\nConsider what a typical small-firm website publishes to attract visitors: \"What Is Adjustment of Status?\" \"H-1B Cap Season Explained.\" \"How Much Does a Marriage Green Card Cost?\" Some firms add an interactive tool — a processing-time estimator or a USCIS fee calculator.\n\nThese pages were built on a simple bet: someone searches a general question, finds your page, reads it, and contacts you. That bet already weakened when AI answers started summarizing explainers. Now an answer can do more than summarize. It can produce the tool itself, tailored to the user's inputs, without anyone leaving the conversation.\n\nSearch Engine Journal's Matt G. Southern made the same point about calculator and converter pages: they now compete with tools built inside ChatGPT. A firm's general fee estimator is exactly that kind of page.\n\nThis doesn't mean explainers are worthless. It means the generic version — the one that reads like every other firm's — is the easiest content for an AI answer to replace.\n\n## What an Answer Can't Produce on Its Own\n\nHere's the part the rollout doesn't change. ChatGPT can build a calculator. It can't supply the numbers only your firm has.\n\nThink about what a family actually needs before booking a consultation:\n\n- **Your fees.** Not the USCIS filing fee — your legal fee for an I-130 and I-485 package, whether you charge flat or hourly, and what's included.\n- **Your timelines where you practice.** How long a removal defense case tends to sit on your local immigration court's docket, or what you see on wait times at the field office that handles your clients' interviews.\n- **What a first consultation covers.** Its length, its cost, whether it's credited toward representation, and whether it's in person, by video, or in Spanish, Mandarin, or Haitian Creole.\n- **Who you serve.** Whether you take asylum cases, whether you handle consular processing, whether you represent employers on PERM and H-1B or only individuals.\n\nA model can build a beautiful tool. If nobody has published these facts, the tool runs on averages, guesses, or a competitor's page. When your firm's specifics are on the page — clearly stated and current — they're the kind of information an answer needs to cite rather than invent.\n\n## From Explainers to Specifics\n\nThe practical shift is from publishing general information to publishing your firm's specific facts.\n\nThat's not a rewrite of your whole site. It's a change in what each page commits to. A page that explains adjustment of status in general terms can stay — but it should also say what your firm charges for it, roughly how long your recent cases have taken, and what happens after someone contacts you.\n\nMany attorneys hesitate to post fees or timelines because every case is different. That's fair, and you can say so. A range with clear conditions (\"flat fee from $X for a straightforward marriage-based adjustment; RFEs and interview prep billed separately\") is far more useful to a prospective client — and to an AI answer — than no number at all.\n\n## Five Steps to Take This Week\n\n1. **List your generic pages.** Go through your site and mark every explainer or tool that any firm could have written. These are the pages most exposed to answers that build their own version.\n2. **Add one firm-specific fact to each.** For every marked page, add at least one thing only you can say: your fee range, your typical timeline, the languages you consult in, or the attorney who handles that case type.\n3. **Publish a clear consultation page.** State the length, the cost, whether it's credited toward representation, the formats you offer, and what to bring. This is the page a prospective client — or an AI answer — most needs to find.\n4. **Date your specifics.** Add a visible \"Last reviewed by [attorney name], [date]\" line to pages with fees or timelines. Specific facts go stale; a date tells readers which version they're seeing.\n5. **Test it yourself.** Ask ChatGPT what an immigration attorney in your city charges for a marriage green card, or what a first consultation with your firm involves. Note what it says, where it gets the information, and whether your firm shows up at all.\n\n## The Bigger Picture\n\nEvery major change in how people find information has pushed the same lesson a little further: general information becomes a commodity, and what holds value is what only you can say. GPT-6's interactive answers push that lesson another step. When the answer itself can be a tool, the tool is no longer what sets a firm apart.\n\nWhat sets a small immigration practice apart is what it has always been: the attorneys, the experience in specific courts and case types, the fees, the languages, the way it treats a family walking in with a notice they don't understand. The firms that put those facts in plain view will be the ones AI answers can point to.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score → CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-10-13",
    tags: ["AI Visibility", "AI Search Engines", "ChatGPT"],
  },
  {
    slug: "fix-a-practice-page-today-and-google-may",
    title: "Fix a Practice Page Today, and Google May Not Re-Read It for a Month",
    excerpt: "In early October, at Google's Search Central Live Deep Dive in Barcelona, Gary Illyes put numbers on something most firm owners have only guessed at: how long Google actually...",
    content: "In early October, at Google's Search Central Live Deep Dive in Barcelona, Gary Illyes put numbers on something most firm owners have only guessed at: how long Google actually takes to notice a change. The figures, which he said came from \"Google's internal analysis,\" cover crawling, indexing, and serving. One of them should change how every immigration firm thinks about updating its website: a URL Google already knows about is refreshed **about every 30 days** on average.\n\nThat means the fee correction, the updated processing time, or the rewritten DACA section you published this morning may sit unseen by Google for weeks. And Illyes added a caveat that matters even more: \"many of these processes are linked.\" Each step waits on the one before it, so the delays stack.\n\n## The Numbers Google Shared\n\nHere are the timelines most relevant to a firm website, as reported by Search Engine Roundtable and the We Are Roast event recap. Each has a \"typical\" figure and a \"slowest\" figure.\n\n**Crawling**\n- Discovering a new URL: about 20 hours typically; weeks, or never, at the slow end\n- Refreshing a known URL: about 30 days typically; weeks, or never, at the slow end\n- Processing a sitemap: about 24 hours; up to 14 days, or never, when quality is the issue\n\n**Indexing**\n- Indexing, end to end: about 1.5 hours typically; months, or never, when quality is the issue\n- A canonicalization change: 1–3 weeks; months if signals conflict\n\n**Serving**\n- Title and snippet updates: 1–2 days typically; several weeks to months at the slow end\n- Recovering from a core update: 3–6 months typically; up to a year\n\nNotice how often \"never\" appears, and what it's attached to. The slowest outcomes are mostly tied to quality, not technical settings. A fast fix doesn't help a page Google doesn't consider worth indexing.\n\n## Why the Delays Add Up\n\nThe individual numbers look manageable. The problem is the sequence.\n\nSay you update your \"Adjustment of Status\" page to correct a filing fee. Google won't see the change until it recrawls the page, which for an existing URL is about a month on average. Then the new version has to be processed and indexed. Then the title and snippet shown in results have to catch up, which typically takes a day or two but can take weeks.\n\nNone of those steps start until the previous one finishes. A page you fix on October 8 could plausibly still be represented by its old version well into November.\n\nFor immigration content, that gap isn't cosmetic. A prospective client researching an I-130, an N-400, or a fee after the most recent USCIS fee changes may be reading — or being told — information you've already corrected.\n\n## Where AI Answers Fit In\n\nThis matters beyond the blue links. Google's AI features draw on Google's index, so an AI Overview that summarizes your page is working from whatever version Google last processed. If that version is a month old, so is the answer.\n\nOther AI assistants run their own crawlers on their own schedules, and none of them publish timelines as detailed as the ones Illyes shared. The safe assumption is the same: an AI-referred inquiry can arrive with facts from an older version of your page.\n\nThat's why consultations sometimes open with a prospective client quoting a number you changed weeks ago. The fix was real. The systems simply hadn't caught up yet.\n\n## What Google's Numbers Don't Mean\n\nTwo cautions before acting on any of this.\n\nFirst, these are averages and ranges across the web, not a promise about any single page. A practice page with strong internal links and regular updates may be recrawled far more often than once a month. A thin page buried in your site may be recrawled far less.\n\nSecond, Search Console's \"Request indexing\" option is useful, but it isn't a guarantee. It asks Google to look; it doesn't force an index update, and it's limited in how many requests you can make. Treat it as a nudge, not a switch.\n\n## Plan Your Updates Around the Lag\n\nHere's a workflow a small firm can put in place this week.\n\n1. **Keep an update log.** For every factual change to a practice page — fee, form edition, processing time, eligibility rule — record the page, what changed, and the date. A shared spreadsheet is enough.\n2. **Date the change on the page.** Add a visible \"Last reviewed by [attorney name], [date]\" line. It tells readers and AI systems which version they're looking at once the new one is indexed.\n3. **Request indexing the same day.** In Google Search Console, run the URL Inspection tool on the updated page and click \"Request indexing.\" Do this for your most important corrections, not every typo.\n4. **Make sure the page is easy to reach.** Link to it from your homepage or a main practice-area page, and confirm it's in your XML sitemap. Pages that are well linked tend to be revisited more often.\n5. **Recheck on a schedule, not the next morning.** Use URL Inspection to check the \"last crawl\" date at about 3 days, 2 weeks, and 5 weeks. Then search your firm name plus the topic and see what Google shows.\n6. **Brief your intake staff.** For a few weeks after a fee or eligibility change, have whoever answers inquiries confirm current numbers rather than assume the caller has them.\n7. **Fix quality, not just facts.** If a page hasn't been recrawled or indexed after several weeks, the issue may be the page itself. Thin, templated practice pages are the ones most likely to land in the \"or never\" column.\n\n## The Bigger Picture\n\nFor years, the advice to firms has been \"keep your website current.\" Google's numbers show why that's only half the job. Current on your server and current in Google's index are two different things, separated by weeks.\n\nSmall immigration practices can't control Google's crawl schedule. But they can control how their pages are maintained: changes logged and dated, important corrections flagged, timelines checked, and pages strong enough that Google wants to come back. In a field where rules, fees, and policies change often, that discipline is part of how a firm stays visible — and accurate — to the people searching for help.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score → CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-10-08",
    tags: ["Content & SEO", "AI Visibility"],
  },
  {
    slug: "google-just-defined-the-main-content-on-your",
    title: "Google Just Defined the \"Main Content\" on Your Practice Page — and Named the Four Things It's Judged On",
    excerpt: "On October 2, Google added a new section to its guide on creating helpful, reliable, people-first content.",
    content: "On October 2, Google added a new section to its guide on creating helpful, reliable, people-first content. It defines something most firm websites have never named: the page's **main content**. Google calls it \"any part of the web page that directly helps the page achieve its purpose,\" and says \"one of the most critical factors for assessing page quality is the quality of the main content, specifically how effectively it allows the page to achieve its purpose.\"\n\nThe same update lists the four attributes Google's Search Quality Raters assess when they judge that content: **effort, originality, talent or skill, and accuracy.**\n\nOne day earlier, on October 1, Google revised its guidance on generative AI content to say it is \"critical to manually factcheck and review all AI-generated content\" before publishing, because model outputs \"may contain inaccuracies (also known as hallucinations).\"\n\nRead together, those two changes describe exactly the kind of page an immigration firm publishes most: a practice page on a topic where getting the facts wrong costs someone real money, time, or status.\n\n## What Counts as Main Content\n\nGoogle's list is broader than \"the paragraphs in the middle of the page.\" Main content can include:\n\n- **Primary text and media** — the article, images, video\n- **Interactive features** — calculators, tools, search\n- **User contributions** — reviews, comments, forum posts\n- **Tabbed or expanded sections** — FAQ accordions, \"learn more\" panels\n- **Page titles and headings**\n\nWhat it excludes, by implication, is everything that doesn't directly serve the page's purpose: the navigation, the sidebar, the generic \"Contact us today\" banner, the boilerplate firm bio pasted onto every page.\n\nThat distinction matters for a practice page. On a typical \"Family-Based Immigration\" page, the main content might be four paragraphs and an FAQ. The rest is template. If those four paragraphs are interchangeable with any other firm's, the template around them doesn't rescue the page.\n\nOne accurate caveat: raters don't set rankings for individual pages. Their assessments are used to evaluate how well Google's systems are working. But Google publishing what raters look for is the clearest statement available of what its systems are built to reward.\n\n## The Four Attributes, Applied to a Practice Page\n\n**Effort.** Google defines it as \"the extent to which human work went into creating the content or the systems powering it.\" On an immigration page, effort shows up as things a template can't produce: a walkthrough of how your office actually handles an I-130 from intake to interview, or what you tell clients to bring to a biometrics appointment.\n\n**Originality.** \"The extent to which the content offers unique, original information or perspectives that aren't already available on other websites.\" This is where most practice pages fail. A definition of adjustment of status is available on USCIS.gov and a thousand firm sites. What isn't available elsewhere: what your attorneys have seen at the local field office, how you approach RFEs on marriage-based cases, which mistakes you see most often in self-filed N-400s.\n\n**Talent or skill.** Whether the content shows \"the talent, skill, or expertise necessary to provide a satisfying experience.\" For a law firm, this is attorney authorship, a named reviewer, bar admissions, and writing that reflects how a practitioner reasons — not just what the statute says.\n\n**Accuracy.** Content should be factually accurate, and for topics that affect health, financial stability, or safety — what Google calls YMYL — it should be \"highly accurate and consistent with established expert consensus.\" Immigration content sits squarely in that category. A wrong filing fee, an outdated processing time, or a stale description of DACA's status isn't a style problem. It's an accuracy problem on the type of page Google weighs hardest.\n\n## Why the AI Fact-Check Line Matters Here\n\nMany small firms now use AI to draft practice pages, blog posts, and FAQs. Google's October 1 revision doesn't prohibit that. It says the human review step is critical.\n\nFor immigration content, that review has specific failure points. Generative tools routinely produce fees from before the April 2024 USCIS fee rule, describe H-1B registration rules that have since changed, conflate consular processing with adjustment of status, or state processing times with false precision. Any of these can be published under your firm's name without anyone noticing — until a prospective client relies on it.\n\nThe fact-check is no longer just risk management. Google has now said, in writing, that it's part of what quality means.\n\n## Run the Main-Content Check This Week\n\nYou can do a first pass on your five most important practice pages in about an hour.\n\n1. **Pick your five core pages.** Usually the matter types that drive most consultations — family-based, employment-based, naturalization, removal defense, humanitarian.\n2. **Mark the main content.** Print each page or take a screenshot and draw a box around only what directly serves the page's purpose. Ignore nav, footer, sidebars, and repeated firm blurbs.\n3. **Apply the swap test.** Ask: if another firm's name replaced ours, would anything in that box be wrong? If not, the page has no originality signal.\n4. **Add one thing only your firm could write.** A short \"what we see in practice\" section, a local field office note, a realistic timeline from your recent cases, a list of the documents you ask clients to prepare.\n5. **Fact-check every number.** Fees, form editions, processing times, eligibility cutoffs. Link to the USCIS, EOIR, or DOS source and add a \"last reviewed\" date.\n6. **Put a name on it.** Add the reviewing attorney, with bar admission, to each page.\n7. **Log AI-drafted pages.** If any page started as an AI draft, list it and confirm a licensed attorney has reviewed every factual claim before it stays live.\n\n## The Bigger Picture\n\nNone of this is new advice in spirit. Google has said for years that it rewards helpful, people-first content. What changed on October 1 and 2 is that it got specific: here is the part of the page that counts, here are the four things it's judged on, and here is the review step you can't skip if a model drafted it.\n\nFor a small immigration practice, that's useful clarity. You can't out-publish large national firms on volume. But you can out-write them on effort, originality, skill, and accuracy — because your attorneys know things about your clients, your field office, and your cases that no template contains. Those are the pages AI search tools and Google's systems are being built to find.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score → CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-10-06",
    tags: ["Content & SEO", "AI Visibility"],
  },
  {
    slug: "four-in-ten-google-searches-now-open-with",
    title: "Four in Ten Google Searches Now Open With an AI Answer. Which of Your Clients' Questions Are Among Them?",
    excerpt: "On September 22, Comscore published its Q2 2026 AI Intelligence Report, and one line in it should change how a managing partner thinks about the firm's website.",
    content: "On September 22, Comscore published its Q2 2026 AI Intelligence Report, and one line in it should change how a managing partner thinks about the firm's website. In June 2026, 39.4% of U.S. desktop Google searches showed an AI Overview. In July 2025, the figure was 25.8%. On Bing, the share of searches that opened with a Copilot Search answer rose from 11.8% to 17.3% over the same stretch.\n\nPut plainly: about four in ten desktop Google searches now begin with an answer written by Google, up from roughly one in four a year earlier. One in six Bing searches does the same.\n\nEarlier this week we wrote about [the first controlled experiment on Google's AI Mode](https://clientory.org/blog/the-first-controlled-test-of-googles-ai-mode), which found that forcing people into AI answers cut their clicks to outside websites by 18.8 percentage points. That study answers *what happens* when an AI answer sits on top of the results. Comscore's numbers answer *how often* it is happening. Together, they move the practical question for an immigration practice somewhere more useful.\n\n## What Comscore Actually Measured\n\nBefore quoting these numbers to a partner or a vendor, know what they cover.\n\n- **U.S. desktop only.** The figures come from Comscore's opt-in desktop panel. They do not describe mobile, where many clients — especially in family-based and humanitarian matters — do most of their searching.\n- **Share of searches, not clicks.** Comscore counted how often an AI experience appeared. It did not measure what people clicked afterward or how much traffic sites lost.\n- **Two different denominators.** The 39.4% is a share of Google searches. The 17.3% is a share of Bing searches. They are not shares of the same pool, and they should not be added together.\n- **Limited methodology disclosure.** The report does not publish panel sizes or margins of error, and trade coverage flagged at least one dating error in its slides.\n\nNone of that undoes the trend. A jump of more than 13 points in about a year is not panel noise. But it means the right takeaway is directional — AI answers are now a routine part of how people search — not a precise forecast of your own traffic.\n\n## From \"Does AI Matter Yet?\" to \"Which Questions?\"\n\nFor the last two years, the conversation in most small firms has been some version of *is this real yet, or can we wait?* At four in ten searches, that question is settled.\n\nThe better question is narrower and far more actionable: **which of my clients' questions now get answered before anyone sees my link?**\n\nThat is not the same for every practice, or every matter type. AI answers show up unevenly. Broad informational questions — *what is adjustment of status, how long does naturalization take, what happens at a green card interview* — are exactly the kind of query an AI answer is built to handle. Narrow, local, or urgent questions — *immigration lawyer near me who speaks Portuguese, my husband was detained by ICE this morning in Newark* — may still return a map pack, a list of firms, or a mix.\n\nA firm whose intake leans heavily on explanatory questions may already be seeing the effect. A firm whose clients mostly search by name or location may be seeing much less. The only way to know which you are is to look.\n\n## What an AI Answer Changes for the Visitor\n\nWhen an AI Overview appears on one of your clients' questions, three things change.\n\n**The basics are already handled.** As we covered in Tuesday's piece, the visitors who still click through have read a summary of the law. They arrive wanting process, timing, fees, and a way to book a consultation.\n\n**Your page competes with the summary, not just with other firms.** If an AI Overview has already explained DACA renewal timing, a page that opens by explaining DACA renewal timing reads as redundant.\n\n**The sources behind the answer matter more than position in the links.** An AI Overview cites a handful of pages. Being one of them is a different achievement from appearing third in the links below — and on a question where the answer satisfies most people, the cited sources may be the only firms the reader ever sees named.\n\n## Run the Check Yourself This Week\n\nYou do not need a vendor or a tool for a first pass. You need a list and about forty minutes.\n\n1. **Write down your top 10–15 client questions.** Pull them from intake notes, consultation requests, and the questions your paralegals answer most often on the phone. Phrase them the way clients do: *\"Can I travel while my green card is pending?\"* not *\"advance parole.\"*\n2. **Search each one on Google, signed out, on desktop.** Use a private browser window. Add your city to half of them.\n3. **Mark three things per question:** whether an AI Overview appears; whether your firm is cited or named in it; and whether your site appears anywhere on the first screen without scrolling.\n4. **Repeat on Bing** for the same list, noting whether a Copilot answer appears.\n5. **Sort the list into three groups:** answered by AI with your firm cited; answered by AI without you; and not answered by AI.\n6. **Act on the middle group first.** For the two or three questions that trigger an AI answer without citing you, look at what the answer says and which pages it draws from. Then make sure your page on that topic states the specific facts the answer depends on — your process, a realistic timeline, local court or field office details — clearly enough to be quoted.\n7. **Date the sheet and repeat it in a quarter.** The share moved 13 points in a year. Your list will move too.\n\nResults will vary by day and by person; AI Overviews are not shown identically to everyone. Treat the check as a snapshot, not a scorecard.\n\n## The Bigger Picture\n\nThe Comscore report and Tuesday's experiment describe the same shift from two sides. One says AI answers now sit on top of a large and growing share of searches. The other says that when they do, fewer people click through, and the ones who do arrive further along in their decision.\n\nFor a small immigration practice, that is a reason to get specific rather than anxious. Not every client question has moved. The ones that have are knowable, listable, and fixable — one page at a time. A firm that knows exactly which of its clients' questions are now answered before its link appears is in a far better position than one still asking whether AI matters.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score → CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-10-01",
    tags: ["AI Visibility", "AI Search Engines", "Copilot"],
  },
  {
    slug: "the-first-controlled-test-of-googles-ai-mode",
    title: "The First Controlled Test of Google's AI Mode Is In. Here Is What It Means for Your Intake Pages.",
    excerpt: "For two years, the claim that AI answers mean fewer visits to your website has rested on correlations — traffic charts that bent downward around the time AI Overviews rolled out,...",
    content: "For two years, the claim that AI answers mean fewer visits to your website has rested on correlations — traffic charts that bent downward around the time AI Overviews rolled out, with plenty of other explanations sitting in the same window. In late September, trade press picked up the first study that measures the effect directly.\n\nResearchers at the University of Pennsylvania and Northeastern University ran a preregistered, randomized field experiment on Google Search. They tracked roughly 1,100 U.S. Chrome users through a browser extension and, for seven days in March 2026, assigned each person to one of three conditions: regular Google with AI Overviews hidden, Google as it normally behaves, or Google forced into AI Mode. The paper, *AI in Search Reduces Publisher Referrals Without Improving User Experience*, was posted to arXiv on August 18.\n\nThe headline number: people pushed into AI Mode clicked through to outside websites 18.8 percentage points less often. Clicks to Reddit fell 21.2 points. Clicks to Wikipedia fell 9.9. Search sessions dropped by almost one per day.\n\n## What the Study Actually Shows\n\nTwo findings matter more than the click figure.\n\nFirst, the experience got worse, not better. Participants in the AI Mode group reported lower satisfaction, lower usefulness, less sense of control, and less trust in what they found on Google. In open-ended feedback, 34% were negative and 29% positive. The recurring complaints were difficulty navigating directly to websites and — in the researchers' framing — limited links and limited source diversity. Some of them simply went elsewhere: use of a competing engine rose 11.2 points.\n\nSecond, the reverse held too. Removing AI Overviews increased clicks to outside sites without any detectable drop in satisfaction.\n\nThe honest caveats belong up front. The sample skewed younger and more highly educated than the general population. The week was forced — real users choose when to open AI Mode, and before the experiment it accounted for well under 1% of their searches. And the mechanism for hiding AI Overviews only worked about half the time after Google changed its page markup mid-study. This is one careful experiment, not the final word.\n\nBut it is the first time the direction of the effect has been measured rather than inferred. When a synthesized answer sits between the question and the web, fewer people click through.\n\n## Why \"Traffic Is Dying\" Is the Wrong Read\n\nIt would be easy to take this study as a reason for despair, or as a reason to stop investing in the firm's website. Both would be mistakes.\n\nThink about who still clicks. Someone asks an assistant, *my H-1B employer is filing a transfer — can I start working for the new company before approval?* The answer explains H-1B portability, the pending-petition rule, and the basic timeline. The person reads it. Most of them stop there. The ones who click through to a firm's site are not looking for the explanation they just received. They are looking for the next thing: *can this practice handle my case, how long does it take, what does it cost, and how do I talk to someone?*\n\nThat is a different visitor from the one your site was built for. For years, practice-area pages were written to catch the person at the very top of the question — \"What is adjustment of status?\" \"What is an RFE?\" — and walk them slowly toward a consultation. The AI answer now does that walking. The visitor who arrives has already been walked.\n\nFewer visits, arriving later in the decision. That is the practical reading of this study.\n\n## What Happens When the Page Re-Explains the Basics\n\nPicture that H-1B visitor landing on a typical immigration firm page. The first four paragraphs define the H-1B classification, explain the specialty occupation standard, and summarize the cap lottery. The information about whether the firm handles transfers, how quickly it can file, and how to schedule a consultation is buried near the bottom, or split across three other pages.\n\nTo that visitor, the page reads as a slower, less specific version of the answer they already have. They hit back. And because the study's participants specifically complained about how hard it was to get to websites at all, the few who make the effort have less patience for a page that wastes it.\n\nThe pages that hold these visitors answer the questions the AI answer cannot:\n\n- **Your process.** What happens after they contact you, step by step, for this specific matter type.\n- **Your timing.** How quickly you can review a family-based petition, respond to an RFE, or file a transfer — and what USCIS processing looks like on top of that.\n- **Your fees.** A range, a flat fee, or at minimum how consultation fees work. Visitors who arrive with the basics answered are often comparing firms, and silence on cost reads as a reason to keep comparing.\n- **Your fit.** The case types you handle and the ones you refer out. An asylum practice that does not take employment matters should say so plainly.\n- **The booking path.** One clear way to schedule a consultation, visible without scrolling, with languages offered and what to have ready.\n\n## Do This Week\n\n1. **Pull your five most-visited practice-area pages.** For each, count the paragraphs before a visitor learns how to book a consultation. If it is more than two, move the booking path up.\n2. **Add a \"What happens next\" block.** Three to five numbered steps describing your intake process for that matter type — from first contact to engagement letter.\n3. **Publish timing you can stand behind.** Your internal turnaround for common filings, clearly separated from agency processing times, with a link to USCIS's published processing times page.\n4. **State how fees work.** Even a sentence — \"Consultations are $150 and credited toward your flat fee\" — answers the question most AI-referred visitors are carrying.\n5. **Cut the definitional preamble.** Keep a short, accurate summary of the law for context, but put it after the practical information, not before it.\n6. **Test one question end to end.** Ask Google AI Mode, ChatGPT, and Perplexity a real client question you handle — a DACA renewal timing question, a consular processing delay, a PERM question — scoped to your city. Read the answer, then click to your own site as if you were that person. Does your page pick up where the answer left off?\n\n## The Bigger Picture\n\nThis study landed in a September already crowded with evidence that the front door of search is moving. What it adds is causation: when the answer is synthesized, fewer people walk through to the source.\n\nFor a small immigration practice, that is not the end of the website. It is a change in the website's job. The page no longer has to teach a stranger what an adjustment of status is. It has to convince someone who already knows — and is deciding between three firms — that yours is the one to call.\n\nFewer visitors, better informed, closer to a decision. A firm that builds its pages for that visitor will turn a smaller number of clicks into more consultations than it did when the clicks were plentiful.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score → CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-09-29",
    tags: ["AI Visibility", "AI Search Engines", "Google AI Mode"],
  },
  {
    slug: "google-cut-the-bar-for-a-verified-search",
    title: "Google Cut the Bar for a Verified Search Profile by 90%. That Is the Signal.",
    excerpt: "On September 16, Google announced three updates to Search profiles — the verified, customizable page that consolidates a publisher's social accounts, recent articles, and links...",
    content: "On September 16, Google announced three updates to Search profiles — the verified, customizable page that consolidates a publisher's social accounts, recent articles, and links into one place under a handle. The article view got a redesign with larger thumbnails and longer headlines. Media organizations can now claim and manage up to ten profiles from a single Google login instead of juggling accounts per sub-brand. And the eligibility threshold dropped again: 10,000 followers on YouTube, Instagram, X, or TikTok.\n\nThat last number is the one worth sitting with. Search profiles launched requiring 100,000 followers. In August the requirement fell to 35,000. On September 16 it fell to 10,000. A 90% discount on the entry price, most of it inside a single month, all of it in the same direction.\n\nGoogle also shipped something it did not put in the announcement: a Search profile badge you can embed on your own site, so a visitor can follow you on Google without leaving your page. Barry Schwartz caught it the same afternoon, along with Google's brand guidelines for the button — minimum 44×44px touch target, don't alter the Super G, don't pair it confusingly with the Preferred Sources badge.\n\n## Your Practice Does Not Qualify\n\nStart with the honest version, because the useful read here is not \"go get a Search profile.\"\n\nSearch profiles are for publishers and creators, currently in the U.S., gated on follower count. A seven-attorney immigration practice in Sacramento does not have 10,000 followers on TikTok. It probably does not have 10,000 followers anywhere, and chasing that number as a marketing objective would be a poor use of a firm's limited attention. If you take one thing from this: do not spend Q4 trying to build a TikTok following so that Google will verify you.\n\nSo why does a threshold you cannot clear matter to a small practice?\n\n## Because of Which Direction It Is Moving\n\nA company that discounts an entry requirement by 90% since launch — 65,000 of it inside four weeks — is not running a scarcity play. It is filling a database.\n\nRead the three announced features together. Multi-account management is infrastructure for organizations with many named identities. The article view exists so a profile can carry a body of work. A badge on your own domain exists to tie an off-Google property to an on-Google identity. None of this is about the follower number — the follower number is just the admission test Google is using while it builds the thing, and it keeps lowering the test because it wants more entries.\n\nWhat it is building is a named-source layer: a registry of entities Google recognizes, with a verified handle, a claimed body of published work, and a follow relationship attached to each one.\n\n## Why a Registry Matters More Than It Used To\n\nFor twenty years, discovery worked by matching a query against an index of documents. A client typed \"H-1B transfer attorney Chicago,\" and the engine ranked pages.\n\nThat is not how a growing share of inquiries begins now. Someone asks an assistant a question in their own words — *my employer's H-1B transfer was denied, what happens to my status* — and the system composes an answer, then names where it came from. Increasingly, engines resolve that question by retrieving from entities they already recognize rather than by searching the open web fresh each time. AI Mode and AI Overviews surface named sources. Preferred Sources lets a user pin specific publications. Search profiles put a verified identity behind a handle.\n\nEach of these is a different door into the same room: a shift from ranking documents to recognizing sources.\n\nFor an immigration firm, that is a change in what visibility even means. Ranking fourth for a keyword mattered when clients scrolled a page of results. Being the practice an assistant names when a family asks about a consular processing delay is a different kind of asset — and it depends on whether the system has a coherent idea of who you are.\n\n## The Work Is the Same Either Way\n\nHere is the part that makes the follower threshold beside the point.\n\nEverything that would eventually make your practice eligible for a named-source layer is the same work that makes it a source worth naming today. Publishing under real attorney names rather than \"the firm.\" Keeping one consistent entity — same firm name, same attorney names, same spelling — across your site, your state bar listing, your Google Business Profile, and your social accounts. Producing writing that answers the questions clients actually ask, with enough specificity that a system extracting an answer has something to extract.\n\nA firm that does that work is legible to a retrieval system whether or not it ever clears 10,000 followers. A firm that does not do it will not become legible by hitting a follower count.\n\n## Do This Week\n\n1. **Check the counts, then set them aside.** Look at your actual follower numbers on YouTube, Instagram, X, and TikTok. Write them down. Now stop treating that gap as the problem — it is a measurement, not a strategy.\n2. **Audit your entity, not your rankings.** Pull up your site footer, your state bar profile, your Google Business Profile, your LinkedIn page, and your directory listings side by side. Is the firm name character-for-character identical? Are attorney names consistent — middle initial everywhere or nowhere? A retrieval system reconciling five spellings may decide they are five entities.\n3. **Put names on the writing.** Every practice-area page and every article should carry a named author with credentials and a date. \"Posted by admin\" is invisible to a layer built on named sources.\n4. **Consolidate instead of spreading.** Four half-maintained social accounts are worse than one active one. Pick the platform where your practice actually communicates and let the others sit.\n5. **Claim the verified surfaces that are open to you now.** Google Business Profile, your state and local bar directories, Justia, Avvo, Martindale. These are the identity records that currently exist for you, and they are claimable today with no threshold at all.\n6. **Test whether you get named.** Ask ChatGPT, Gemini, and Perplexity three questions your practice answers well — an RFE response timeline, an adjustment of status question, a DACA renewal question — scoped to your metro. Note which firms get named. Repeat next quarter.\n\n## The Wider Point\n\nGoogle is not going to send an immigration firm an invitation to a verified Search profile this year. That is not the news.\n\nThe news is that Google spent four months systematically widening a formal list of sources it recognizes by name, at the same moment its own answer surfaces — and every competing assistant — moved toward answering from recognized sources rather than from a ranked page of links. Whatever the follower threshold reads next quarter, the underlying shift is that being *known* is becoming a distinct asset from being *findable*.\n\nSmall practices have one real advantage in that shift: a narrow, deep, specific body of expertise that generalist content cannot imitate. What they usually lack is a consistent, named, claimable identity attached to it. That gap is closeable in an afternoon, and it does not require a single follower.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score → CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-09-24",
    tags: ["AI Visibility", "AI Search Engines", "Google AI Mode"],
  },
  {
    slug: "google-just-built-a-slot-for-the-directories",
    title: "Google Just Built a Slot for the Directories That Describe Your Practice",
    excerpt: "On September 18, Google updated two pieces of documentation that almost nobody in legal marketing reads.",
    content: "On September 18, Google updated two pieces of documentation that almost nobody in legal marketing reads. The aggregator unit and supplier unit pages — the reference docs for a Search feature that lets directories and comparison services answer on behalf of the businesses they list — picked up the phrase \"and local businesses\" throughout. Google's own changelog put it plainly: the \"aggregator unit and supplier unit now support local business queries.\" A new line points implementers to the Local Point of Interest Feed.\n\nTwo qualifiers before anything else, because the honest version of this is more useful than the alarming one.\n\nFirst, these units are a European Economic Area feature. Google built them under regulatory pressure and serves them to users in EEA countries. A prospective client sitting in Houston searching for an immigration attorney is not seeing an aggregator unit today.\n\nSecond, no law firm applies to appear in one. Participation runs through approved Vertical Search Services — directories, metasearch engines, comparison services — that pass Google's quality review and feed it structured data.\n\nSo why should a managing partner in a five-attorney immigration practice spend twenty minutes on this? Because of what it establishes, and because immigration is the one practice area where \"EEA users\" is not somebody else's market.\n\n## Your Clients Search From Abroad\n\nEvery other local practice area is genuinely local. A personal injury firm in Chicago is found by people in Chicago. A family law practice serves the county it sits in.\n\nImmigration does not work that way. The O-1 candidate researching counsel is in Berlin. The family starting a consular process is in Warsaw or Dublin. The H-1B beneficiary weighing a transfer is finishing a contract in Amsterdam. The spouse waiting on an IR-1 interview is in Lisbon. A meaningful share of an immigration firm's inquiries originate from people physically located in exactly the territory where these units are live.\n\nThat makes the EEA qualifier the wrong thing to take away. For most practice areas this is a European curiosity. For yours it is a live surface in front of real prospective clients, right now.\n\n## What the Unit Actually Does\n\nWorth being precise, because the mechanics determine what you can influence.\n\nWhen someone in the EEA asks a qualifying local question, Google may show an aggregator unit alongside the ordinary results. Inside it, an eligible aggregator populates the slot with its own listings relevant to the query. The top-ranked provider's results are expanded by default. The user can switch to a different aggregator from a list of alternatives, and only one unit shows at a time. Clicks inside the unit go directly to that aggregator's site — not to yours.\n\nAlongside it, Google shows a supplier unit, so direct providers keep visibility.\n\nRead that sequence again from the client's side. They ask a question. A directory answers. They click into the directory. Your firm exists in that exchange only as a record inside somebody else's database — and whoever holds the top-ranked feed decides which records get shown and how they read.\n\nYou did not lose the relationship with that client. You never had a direct channel to them in the first place. What changed is that the intermediary now has a formal, Google-sanctioned placement rather than fighting for a blue link like everyone else.\n\n## The Feed Is Built From Your Directory Record\n\nHere is the part with actual leverage in it.\n\nGoogle's best-practice guidance for these units tells aggregators what to supply: rich entity details, comprehensive attributes, verified ratings and review counts, operating hours, accurate titles in title case, clean original imagery. And specifically — use precise categories rather than generic ones.\n\nThe aggregator does not write that description from scratch. It exports what it already holds about you. If your Avvo profile has carried \"Attorney\" as its primary category since 2019 instead of \"Immigration Attorney,\" that generic category is what travels into the feed. If your Martindale entry lists an office you closed two years ago, that address goes into the feed. If your Justia listing names three practice areas and you now handle seven, the four missing ones do not exist to the system.\n\nThis is the same structural problem as the local knowledge panel becoming an AI summary written from your own stale site copy. Different surface, same failure mode: a description of your practice gets generated automatically from a record you stopped maintaining, and the client reads it as current.\n\nThe difference is that the knowledge panel draws from pages you control. This one draws from records held by third parties who will never call to check.\n\n## Do This Week\n\n1. **Find out who lists you.** Search your firm name and each attorney's name and note every directory that appears — Avvo, Justia, Martindale-Hubbell, FindLaw, Lawyers.com, your state and local bar directories, any immigration-specific listing. Put them in a single document with the URL of each entry.\n2. **Read each entry as a client would.** Not skimming for errors — reading it as the only thing someone learns about your practice. Does it say you handle removal defense? Asylum? EB-2 NIW? Or does it say \"Attorney, Immigration\"?\n3. **Fix the category field first.** It is the one field Google explicitly tells aggregators to make specific, and it is the field most firms have never touched since the profile was auto-created.\n4. **Verify the factual fields.** Office addresses, phone numbers, admissions, languages spoken. Languages matter disproportionately in immigration and are routinely blank.\n5. **Claim what you have not claimed.** Many firms have profiles on at least one directory they have never logged into. An unclaimed profile is one nobody has corrected in years.\n6. **Put it on a calendar.** Twice a year, thirty minutes. Directory records drift, and the cost of drift is now higher than it was.\n\nNone of this is new advice. What is new is the consequence. Keeping directory listings tidy used to be housekeeping — a small ranking signal, a bit of referral traffic. It is now upstream of a system that can present a third party's description of your practice as the answer to a client's question.\n\n## The Wider Point\n\nNothing about this changes today for a firm whose clients all search from inside the United States. Read it as a leading indicator instead.\n\nOver the last several weeks the same pattern has surfaced in one surface after another: the knowledge panel turning into a generated summary, AI Overviews answering before anyone reaches a result, and now directories getting a formal slot to answer on behalf of the practices they list. The common thread is that fewer clients arrive by reading something you wrote, and more arrive having already been told something about you by a system that assembled it from records.\n\nSome of those records are yours. Increasingly, many are not. The firms that will hold their visibility through this are the ones that know which is which — and that treat every place their practice is described as something they are responsible for, not something they abandoned to a directory in 2019.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score → CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-09-22",
    tags: ["Local & Directories", "AI Visibility"],
  },
  {
    slug: "review-count-is-the-signal-your-4-9",
    title: "Review Count Is the Signal. Your 4.9 Is Not.",
    excerpt: "On September 10, Search Engine Journal ran a study from the listings platform Uberall built on 120,000-plus AI mentions across 3,793 locations and five engines — ChatGPT, Claude,...",
    content: "On September 10, Search Engine Journal ran a study from the listings platform Uberall built on 120,000-plus AI mentions across 3,793 locations and five engines — ChatGPT, Claude, Gemini, Grok, and Perplexity. Nine to eleven real prompt intents per vertical, each run 50 to 100 times, across dentists, restaurants, grocery stores, hotels, and banks. It is a vendor study, published as sponsored content, and the vendor sells the fix. Read it with that in mind.\n\nThen read the finding anyway, because it is the kind of result that survives the discount: across all five verticals, review *volume* predicted whether an AI engine named a business. Star rating did not reach significance in four of the five.\n\nThat is a direct contradiction of how most practices have managed their reputation for a decade.\n\n## The Dental Numbers Are the Closest Analog\n\nImmigration law was not in the study. Dentistry was, and it is the nearest thing in the dataset to a small professional-services practice — a licensed practitioner, a local catchment, a decision a person makes once and researches anxiously.\n\nIn the dental data, no star rating on any platform reached statistical significance. None. What separated practices that got named from practices that never did was how many reviews they had: an average of 643 for the named, 253 for the unnamed. Practices past 1,000 Google Business Profile reviews were named 92.9% of the time. Zocdoc volume was the only other individual review platform where the count significantly predicted mention probability.\n\nThe grocery numbers make the tradeoff even starker. Brands with high review volume and *lower* ratings were mentioned 94.3% of the time. Brands with high ratings and low volume: 60.6%. Hotels were the one exception, where Google star rating outperformed count — and hotels are also the vertical where a rating is the product.\n\n## Why Count Beats Rating\n\nThe mechanism is not mysterious once you stop thinking about the rating as a quality score and start thinking about what a model can do with it.\n\nA 4.9 average is a single number with almost no variance across a market. Every established practice in your city is somewhere between 4.6 and 5.0. As a discriminator, it is nearly useless — it separates no one from anyone.\n\nReview count does two things a rating cannot. It functions as a verification signal: a profile with hundreds of reviews has cleared spam filters, survived moderation, and accumulated activity over years, which tells the model the entity is real and currently operating. And the reviews themselves are *text* — the descriptive language a model draws on when it has to say something specific about you. A practice with 600 reviews has 600 unprompted descriptions of what it actually does. A practice with 40 five-star ratings and no substance has a number.\n\nUberall's own framing is the useful one: optimize volume for the models, keep the rating for the people. Humans still read the stars. Machines are reading the corpus.\n\n## The Immigration Problem Nobody Else Has\n\nHere is where the study stops transferring cleanly, and where immigration practices need their own answer.\n\nA dental patient will post a review without a second thought. An immigration client frequently will not — and often should not be asked to. A client in removal proceedings, a pending asylum applicant, a family whose adjustment of status is sitting at a service center: publicly attaching their name to your firm identifies them as someone with an immigration matter. For some clients that is merely uncomfortable. For others it is a real exposure.\n\nThat is why immigration firms systematically carry lower review counts than comparable practices in family law or personal injury, and why a firm that has been proud of its 4.9 across 38 reviews is not lazy — it is being careful. The study says that care has a cost in AI visibility, and pretending otherwise does not help anyone.\n\nThe practical middle ground is knowing who you can actually ask. Naturalization clients whose case has concluded. Employment-based clients — the H-1B beneficiary who got approved, the PERM case that cleared audit, the O-1 that came through without an RFE. Consular processing families whose visa is in hand. Corporate HR contacts who manage your firm's filings and have no personal exposure at all. That is a substantial share of most practices' closed files, and it is almost never asked.\n\nAnd before any of it: check your state bar's advertising rule. ABA Formal Opinion 496 addresses responding to online criticism, and the short version is that a negative review does not open the door to disclosing anything about the representation. Model Rule 7.2(b) limits what you can give in exchange for a recommendation. Asking a satisfied client for an honest review is generally permissible; paying for one, scripting one, or answering a bad one with case facts is not.\n\n## Do This Week\n\n1. **Count, don't average.** Pull your total review count on Google Business Profile, Avvo, and Yelp. Write down the raw numbers, not the stars. If you are under 100 on Google, that is your finding.\n2. **Sort your last two years of closed files into askable and not-askable.** Concluded naturalizations, approved employment-based petitions, completed consular cases, and corporate contacts go in the first column. Anything pending, anything in proceedings, anything involving asylum or humanitarian relief stays out.\n3. **Confirm your state's rule before you send anything.** Bar advertising provisions vary meaningfully, and a solicitation template that is fine in one jurisdiction is not automatically fine in another.\n4. **Build one request into your closing process.** Not a campaign — a step. The approval email, the certificate-delivery appointment, the final invoice. A firm closing 15 askable matters a month that converts a third of them adds 60 reviews a year without a marketing budget.\n5. **Claim the profiles you have been ignoring.** The study found nearly two in three banks had never claimed their TrustPilot page. The legal equivalents — Avvo, Justia, Martindale, your state bar's directory listing — are the same unclaimed surface, and they are read.\n6. **Log the count and check again in 90 days.** Volume is a slope, not a number. One reading tells you nothing.\n\n## The Wider Point\n\nThe instinct with a study like this one is to find the reason it does not apply. It is sponsored. Legal was not a vertical. Dental patients are not asylum clients. All true.\n\nBut the argument underneath does not depend on the sample. A model recommending a practice has to justify the recommendation from evidence it can read, and a star average is the thinnest evidence on the profile — one number, identical across every competitor, attached to nothing. Hundreds of reviews written in human language about specific matters is the thickest. Whatever the exact coefficients turn out to be for legal services, that asymmetry is structural.\n\nWhich means the firm guarding a perfect rating across a handful of reviews has been optimizing the variable that does not move, and treating the one that does as an afterthought. The fix is not clever and it is not expensive. It is asking — carefully, of the right clients, every single month.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score → CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-09-15",
    tags: ["Local & Directories", "AI Visibility", "ChatGPT"],
  },
  {
    slug: "ai-mode-ignored-98-7-of-what-googles",
    title: "AI Mode Ignored 98.7% of What Google's Own Search Ranked",
    excerpt: "On September 1, an e-commerce tracking firm called Productrise published a study that got picked up quickly, and for the wrong reason.",
    content: "On September 1, an e-commerce tracking firm called Productrise published a study that got picked up quickly, and for the wrong reason. Over 23 days — August 9 to August 31 — it ran identical shopping queries through Google AI Mode and traditional Google search, same query, same day, same moment, across more than 100,000 result sets and two million product listings. When the exact same product appeared on both sides, the price shown in AI Mode was 21.6% higher on average. Futurism ran it on September 2 under the headline that AI Mode is \"ripping shoppers off.\" Google's response was that both surfaces draw from the same Shopping Graph and that shoppers can click through to compare sellers.\n\nThe price gap is the story for retailers. It is not the story for a law firm. Legal services do not sit in a Shopping Graph, and nothing in that dataset says anything useful about how AI Mode handles a question like \"best asylum attorney in Houston.\" Read the price number as retail news and leave it there.\n\nRead the second number differently.\n\n## The Overlap Was 1.28%\n\nOf the products that ranked in traditional Google search, only 1.28% also showed up in AI Mode for the same query on the same day. Traditional search returned an average of 27.8 products. AI Mode returned 3.9. Where the two did land on the same product, AI Mode named a different lead seller 49.6% of the time — nearly half.\n\nSet the prices aside and look at what that describes. Two surfaces, one company, one underlying index, one query, one day. And they substantially disagree about which options are worth showing. AI Mode is not compressing the ranked list into a shorter ranked list. It is building a different list, from different criteria, and it is doing so in a format where the searcher sees three or four options instead of twenty-eight.\n\nThat mechanic is not retail-specific. That mechanic is how an answer engine works on any question, including yours.\n\n## Well Known Is Not the Same as Well Described\n\nHere is what a short list rewards, and it is not what most practices assume.\n\nA ranked list can afford to be generous. Twenty-eight slots means the eighth-best match still appears, and a searcher scanning the page supplies the judgment. A four-item answer cannot be generous. Something has to select, and a model selects on what it can parse, corroborate across independent sources, and state without hedging. Reputation that lives in rooms — the firm everyone at the immigration court knows, the practice other attorneys quietly refer their removal defense to, the office that has run half the county's naturalization clinics for a decade — is invisible to that process. It is real. It is not machine-readable.\n\nSo the practice that a local market would call the obvious answer can be precisely the one an answer engine skips. Not because a competitor outranked it. Because when the model went looking for something it could verify and say out loud, the better-known firm had a three-line \"Immigration Law\" page and the less-established one had a specific, sourced, corroborated description of exactly what it does.\n\nImmigration compounds this. The searcher is often in a hurry and often frightened — a client with an RFE deadline in eleven days, a spouse whose priority date just became current, a family that got a notice to appear. They ask one question and they act on the answer. There is no leisurely comparison of twenty-eight options. There is the short list.\n\n## What Actually Gets a Firm Onto a Short List\n\nThe retail read on the study was that better product feed data — highlights, structured details, third-party reviews, press — is what makes a model confident enough to recommend a seller. Strip the vocabulary and the principle holds for a practice: a model recommends what it can describe precisely and confirm independently.\n\nPrecision means the site says which forms, which case postures, which consular posts, which languages the office actually works in — not \"we handle all immigration matters.\" A model cannot distinguish a firm that does forty PERM filings a year from one that did two, if both pages say \"employment-based immigration.\"\n\nConfirmation means the claim appears somewhere the firm does not control. State bar directories, AILA chapter listings, legal aid partner pages, local news coverage of a clinic, a court's pro bono roster, a law school's externship page. One corroborated specific outweighs a page of adjectives.\n\n## Do This Week\n\n1. **Run five real client questions in AI Mode**, signed out, phrased the way a client would phrase them — not the way an attorney would. \"How do I fight a denied asylum case in Atlanta,\" not \"asylum appeal counsel.\" Record which firms are named. Three or four will be.\n2. **Run the same five in traditional Google search** and write down the top ten organic results. Compare the two lists. The gap between them is your local version of the 1.28% finding, and it tells you whether ranking is currently doing anything for you on those questions.\n3. **Pick your three highest-value practice areas and rewrite those pages to be specific.** Case types, forms, filing venues, consulates, languages, typical timelines you actually see. Replace every claim that could be made by any immigration firm in the country.\n4. **Find three off-site places your specifics already appear** — bar profile, AILA listing, an organization's referral page — and make sure they match the site. Mismatched or stale third-party entries actively cost you; a model that finds two conflicting descriptions tends to use neither.\n5. **Log it and repeat in 30 days.** One reading is an anecdote. Two readings a month apart is a trend, and this surface is moving fast enough that a trend is what you need.\n\n## The Wider Point\n\nThe instinct after a study like this is to argue with it — to note that the sample is retail, that Google disputes the read, that a price gap in bidet attachments has nothing to do with legal services. All of that is fair, and none of it changes the part that matters.\n\nTwo surfaces owned by the same company, drawing on the same index, answering the same question on the same day, produced almost entirely different answers. Whatever selects for the AI answer is not the thing that has been selecting for the ranked list. Firms have spent fifteen years building for the ranked list. The short list is a different competition, and it is being decided on how well a practice can be described and confirmed — not on how well it is known.\n\nThe good news buried in the retail data is that the short list is not simply the incumbent list. It rewarded sellers who were not the cheapest or the most obvious, because their data was better. A smaller practice that describes its work precisely and gets that description corroborated has a genuine opening here. That opening will not stay open indefinitely.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score → CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-09-10",
    tags: ["AI Search Engines", "AI Visibility", "Google AI Mode"],
  },
  {
    slug: "the-fold-just-moved-sorting-your-firms-pages",
    title: "The Fold Just Moved: Sorting Your Firm's Pages Into the Two Categories That Now Matter",
    excerpt: "On August 27, Chris Long noticed that Google had started showing the AI Mode prompt box by default on some queries.",
    content: "On August 27, Chris Long noticed that Google had started showing the AI Mode prompt box by default on some queries. The next day, Google confirmed the mechanism behind it: for certain searches, the AI Overview now expands to its full state on its own. No \"Show more\" button. No collapsed summary sitting politely above the results. Just a full, AI-Mode-style answer occupying the screen, with the ten blue links pushed down below it.\n\nGoogle's spokesperson framed it as helpfulness — \"for topics where our systems determine it's most useful for people,\" with research showing \"users find Search more helpful and engage deeper in follow-up exploration.\" Google declined to say what share of queries this affects, or whether it will expand. There is one small mercy in the implementation: if a searcher has already started scrolling past the Overview, Google cancels the expansion so they don't lose their place. That detail tells you something. The expansion happens to people who haven't scrolled yet — which is most people, on most searches.\n\nFor an immigration practice, this is not another SEO tremor to monitor. It is a change in what your website's pages are *for*, and it does not affect all of them the same way.\n\n## Two Kinds of Page, One Distinction\n\nEvery page on a law firm's site earns visibility one of two ways.\n\nThe first way is by ranking. Someone searches \"H-1B lawyer near me\" or \"how long does adjustment of status take,\" scans the results, and clicks something in the top few positions. That page's value is entirely a function of where it sits on the page relative to everything else. It is a *position asset*.\n\nThe second way is by being cited inside the answer. The engine reads the page, uses it to construct its response, and names your firm in the citation strip or link carousel. That page's value has nothing to do with position — it lives inside the answer itself. It is a *citation asset*.\n\nUntil August 28, this distinction was mostly academic, because both kinds of page occupied roughly the same real estate. A collapsed AI Overview took maybe a third of the screen. Position three was still visible without scrolling on a laptop. A page could be a mediocre citation asset and still earn consultations by ranking.\n\nThat arrangement is what the dynamic expansion breaks. When the Overview unfolds to full length, a position asset at rank three is not at rank three anymore in any meaningful sense — it is below a screen of answer that the searcher may never scroll past. The citation asset, meanwhile, is exactly where it was. It got cited. Nothing about the expansion changed that.\n\nSame page count. Same rankings in the tooling. Two completely different fates.\n\n## Why This Hits Immigration Practices Harder\n\nImmigration search is disproportionately informational, and informational queries are precisely the ones Google's systems are most likely to decide an expanded answer is \"most useful\" for.\n\nThink about what your traffic actually consists of. \"What happens if I miss my RFE deadline.\" \"Can I travel while my I-485 is pending.\" \"What is the difference between TPS and asylum.\" \"How long is the PERM backlog right now.\" These are not transactional queries where a searcher already knows they want to hire someone. They are questions — the exact shape of query that an engine can answer in a paragraph and increasingly will.\n\nMost firms built their content around those questions on purpose, because that was the correct SEO strategy for a decade. The unhappy result is that the pages a firm invested most heavily in are disproportionately position assets aimed at exactly the query type most likely to trigger a full-screen answer.\n\nMeanwhile the pages that behave like citation assets are usually the ones nobody optimized: the attorney bio with real admissions and case history, the fee page with actual numbers, the office and consultation-process page, the practice-area page written with specifics rather than reassurance. Engines cite those because they contain facts that can't be synthesized from general knowledge. Your firm's filing experience with a particular consulate is not something a model can generate. It has to be retrieved from you.\n\n## What Not To Do\n\nThe instinct here is to rewrite everything for \"AI optimization,\" and it is the wrong instinct — expensive, unfocused, and usually applied to the wrong pages first.\n\nYou cannot fix a portfolio you have not sorted. A page that has always been a citation asset needs nothing. A page that was a strong position asset and has no citation value is the one that needs a decision — rewrite it to carry firm-specific facts, consolidate it into a stronger page, or accept it as an asset in decline and stop spending on it. Those are three different responses, and you cannot pick the right one without first knowing which bucket each page is in.\n\nThat is a sorting exercise, not a writing exercise, and it takes an afternoon rather than a quarter.\n\n## Do This Week\n\n1. **Pull your top 15 pages by organic entrances** from the last 90 days. Not your whole site — the pages actually carrying traffic.\n2. **For each one, run the query it targets** in Google with AI Mode available, and note whether the Overview expands on its own. Do it without scrolling first; the scroll cancels the expansion and you'll get a false read.\n3. **Check whether your page is cited inside the answer.** Citation strip, link carousel, anywhere in the response. Yes or no — that is the whole test.\n4. **Sort into three piles.** Cited (citation asset — protect it). Not cited, Overview expands (position asset under immediate pressure). Not cited, Overview stays collapsed (position asset, safe for now, watch it).\n5. **Work the middle pile only.** For each page there, add what a model cannot synthesize: your firm's actual timelines, the consulates and service centers you file with, dated case outcomes, named attorneys and their admissions.\n6. **Date the audit and diary it for 90 days.** Google would not say how far this rolls out. Your own queries are the only reliable measure of whether it has reached your practice area.\n\n## The Wider Point\n\nSearch Engine Land's own read was blunt: if you thought AI Overviews took away clicks, wait for this. That is probably right in aggregate, and it is also not the most useful frame for a firm with fifteen pages that matter.\n\nAggregate click loss is a publisher's problem. A practice does not need traffic — it needs to be the firm named when a family in the middle of a case asks a question they are frightened by. Being named inside the answer is a better position than being ranked below it, and it always was. What changed on August 28 is that the gap between those two outcomes stopped being a matter of degree.\n\nThe fold moved. Find out which side your pages are on.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score → CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-09-09",
    tags: ["AI Visibility", "Worksheets", "Google AI Mode"],
  },
  {
    slug: "someone-can-remove-your-firm-from-googles-ai",
    title: "Someone Can Remove Your Firm From Google's AI Answers in Two Clicks",
    excerpt: "On August 31, Google finished a rollout it had been running quietly since June.",
    content: "On August 31, Google finished a rollout it had been running quietly since June. Three separate Google documents — the Search blog, the Search Central developer blog, and a Search Console help page — each picked up the same new sentence: \"As of August 31, 2026, we've rolled out this control to all websites worldwide.\"\n\nThe control is a toggle in Google Search Console. It decides whether your site is allowed to appear in, and help ground, Google's generative AI features: AI Overviews, AI Mode, and AI Overviews in Discover. It shipped first to a subset of UK site owners on June 3. As of the end of August it exists on every property on earth, including your firm's.\n\nMost immigration practices have never opened Search Console. A good number could not say who at their firm — or outside it — currently has access.\n\n## What the switch actually does\n\nGoogle's language is unusually blunt for a product announcement. Sites that opt out \"will not receive traffic or impressions from our generative AI features.\" Not reduced. None.\n\nThe second half matters just as much: Google states the control is not used as a signal for search results outside those generative AI features. Flip it off and your ordinary blue-link results are untouched. Your pages still show up where they always did. You simply stop existing inside the AI answer sitting above them.\n\nThat asymmetry is the whole problem. There is no error page, no drop in your traffic dashboard that screams misconfiguration, no email to the managing partner. The site looks identical. Someone searching your firm by name still finds you. What disappears is the layer where a stranger asks a question — *can I file for adjustment of status while my H-1B extension is pending* — and an engine composes an answer out of a handful of sources.\n\nGoogle reports AI Overviews now reaches over 2.5 billion monthly users and AI Mode has passed one billion. That is the surface the toggle governs.\n\n## This is an access problem, not a marketing problem\n\nThink about who has touched your firm's Search Console property over the years. The web developer who built the site in 2019. A marketing contractor from a two-month engagement. A former intake coordinator who set up analytics and then left. Possibly a consultant hired precisely because they were worried about AI companies using firm content.\n\nAny of them, if still listed as a user with the right permission level, can flip this switch. And a privacy-minded advisor might genuinely believe they are doing you a favor — the control was built in response to publisher demand and regulatory pressure from the UK's Competition and Markets Authority. Opting out is a legitimate choice for some businesses. It is a catastrophic default for a practice that depends on being found by people who do not yet know its name.\n\nThe realistic failure mode is not sabotage. It is a well-meaning person making a defensible-sounding decision on a property nobody at the firm actively owns, and no one noticing for two quarters.\n\n## The half nobody is talking about\n\nThe same rollout included something more useful: a generative AI performance report inside Search Console. It shows impressions, which pages appeared, and breakdowns by country, device, and date for your content inside AI responses.\n\nNote the omission — there is no click data. Google has said it will add metrics over time. So this is not yet a full picture of what AI visibility returns to your practice. It is, however, the first time a small firm can answer the basic question at all: *do our pages appear in AI answers, and which ones?*\n\nUntil now that question required a third-party tool and a fair amount of inference. Now it is a report in an account you already have the right to claim.\n\n## Do this week\n\n1. **Confirm the firm owns the property.** Log into Search Console. If nobody at the firm can, verify the domain fresh — DNS TXT record, ten minutes with whoever controls your registrar — and make a named attorney the verified Owner.\n2. **Audit the user list.** Settings → Users and permissions. Remove every person and agency no longer working with you. Write down who remains and why.\n3. **Check the toggle.** In Settings, find the generative AI control and confirm your site is opted *in*. Screenshot it with the date visible.\n4. **Pull a baseline from the AI performance report.** Export the last three months of impressions and the page-level breakdown. You cannot tell later whether something changed if you never recorded where you started.\n5. **Note which pages appear.** If your practice-area pages are absent while a thin FAQ page shows up, that is a content signal worth acting on separately.\n6. **Put it in the vendor agreement.** One clause: no changes to Search Console settings, permissions, or AI controls without written approval from a named partner. This costs nothing and closes the gap permanently.\n7. **Calendar a quarterly recheck.** Fifteen minutes. Same four screens.\n\nAn hour total, most of it waiting on DNS.\n\n## The shape of the risk has changed\n\nFor two years, visibility inside AI answers was something that happened to your firm. There was no dial, no documentation, no account setting — only guesswork about what the models had absorbed and whether your pages were among it.\n\nThat era ended on August 31. There is now a documented control surface with an explicit on and off, and a report telling you which side you are on. That is a real improvement; opacity was worse.\n\nBut it moves the risk. When there was no switch, no one could throw it. Now the plausible way an immigration practice vanishes from AI answers is not that it was never interesting enough to cite. It is that a setting nobody was watching got changed by someone who no longer works there.\n\nFifteen minutes in an account you may never have opened is a strange thing to call urgent. This week, it is.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**Check who has access to your Search Console property today. Then check the switch.**",
    author: "Yanyan Li",
    date: "2026-09-08",
    tags: ["AI Visibility", "Guides", "Google AI Mode"],
  },
  {
    slug: "owned-earned-or-rented-what-august-changed-about",
    title: "Owned, Earned, or Rented: What August Changed About Where Your Firm's Visibility Lives",
    excerpt: "Three things happened to AI search in August, and they were reported as three separate stories.",
    content: "Three things happened to AI search in August, and they were reported as three separate stories. On August 8, ChatGPT changed how it decomposes a question into web searches. On August 14, one of the most-cited domains on the internet fell off ChatGPT's citation list almost entirely. On August 26, Google put a carousel of article links inside AI Mode answers. Read individually, each is a curiosity. Read together, they describe one shift: the list of sources an answer engine will consult is getting shorter, and it is being chosen on purpose.\n\nThat has a specific consequence for an immigration practice, and it is not the one most firms brace for. The risk is not that you disappear. The risk is that the ground your visibility is standing on belongs to someone else.\n\n## Three Changes, One Direction\n\nStart with the collapse, because the number is startling. Promptwatch tracks the daily share of ChatGPT Search citations going to each domain. Between July 18 and August 7, Reddit held a steady 3.83% of all citations — one of the largest shares of any single site. On August 14 it fell below 1%, and averaged 0.52% through August 17. That is an 86.4% relative drop in four days, for a platform that had been near the top of the citation mix for two years. Search Engine Land covered it on August 19.\n\nThe mechanism appears to be the August 8 change. On that single day, the share of ChatGPT's fan-out queries using the `site:` operator — the one that scopes a search to a single named domain — jumped from roughly 0.37% to 16.8%. The average number of searches run per response nearly doubled at the same time, from about 1.08 to 1.83. Those two numbers moving together is the tell: ChatGPT did not swap its old queries for domain-scoped ones. It added them. It kept searching the open web and *also* began asking specific, named sites directly.\n\nForums are rarely the target of that kind of question. Official sites, agencies, and institutional domains are.\n\nPromptwatch is careful here, and so should we be: the data shows when the shift happened, not why, and the findings are provisional. But the direction held across engines. Google's surfaces showed the same drift far more gently — Reddit's share of AI Overviews citations moved from about 2.37% to 2.10%, and AI Mode from 2.22% to 1.54%, both gradually rather than overnight.\n\nThen, on August 26, Google rolled link carousels for developing topics into AI Mode, a feature already live in AI Overviews. Robby Stein described them as putting links to relevant articles and webpages \"front and center,\" including a user's Preferred Sources. It is a small interface change with a real implication: inside an AI answer, there is now a placement that rewards timely, dated coverage over evergreen explainer pages — and it privileges sources a user has explicitly chosen.\n\n## The Category That Actually Matters\n\nPut those together and the useful question stops being \"am I cited?\" It becomes \"cited *where*, and do I control it?\"\n\nEvery source an answer engine names for a question in your practice area falls into one of three buckets.\n\n**Owned** is your own domain. You host it, you publish it, you decide tomorrow whether it still says what it says today.\n\n**Earned** is a profile you control but do not host: your Google Business Profile, your state bar listing, your firm's LinkedIn page, an association directory you actually joined. You can edit it. You cannot guarantee it stays in the index.\n\n**Rented** is everything else — a forum thread, a news article that happened to quote you, a directory you never signed up for, an aggregator page. You have no control over any of it. It can vanish in four days, and in August something exactly that size did.\n\nMost firms have never sorted their citations this way, so they have never seen the number that matters: what share of your AI visibility sits on rented ground.\n\n## Why Concentration, Not Presence\n\nA firm that appears in twelve AI answers feels visible. But if nine of those twelve citations point to a single third-party directory, that firm has one point of failure, not twelve sources of strength. The Reddit case is the proof of concept. Anyone whose visibility strategy quietly depended on being discussed in the right threads lost most of it in four days, without a penalty, a notice, or a single change on their own site.\n\nThe August 8 change is the other half of the argument. If ChatGPT is now running a meaningful share of its searches as domain-scoped queries against named sites, your own domain has become a more important retrieval surface than it was a month ago — and a domain-scoped query can only surface what is already indexed. Thin practice-area pages and unindexed content now cost you twice.\n\n## Run the Log This Week\n\nThis is a counting exercise, not a rewrite. Ninety minutes, one attorney or one paralegal.\n\n1. **Pick five real client questions.** Use the phrasing clients actually used in the last month — \"how long is the I-485 interview wait in Chicago right now,\" not \"adjustment of status.\" Include at least one urgent matter type: an RFE deadline, a removal hearing, a TPS re-registration window.\n2. **Run each across three engines.** ChatGPT with web search on, Google AI Mode, and Perplexity. Fifteen runs total.\n3. **Log every cited domain.** One row per citation, not per answer. Four columns: question, engine, cited domain, and category — OWNED, EARNED, or RENTED. Expect fifteen to twenty rows.\n4. **Compute three numbers.** The share of citations in each category. The share held by your single most-cited domain. And a flag if any one rented domain exceeds 30% of your total citations.\n5. **Act on the flag, not the vibe.** If rented sources dominate, the fix is a crawlable, plain-language page on your own domain that answers that exact question outright — no consultation gate in front of the answer. If earned sources dominate, your Google Business Profile and bar listing are doing the work your website should be doing; strengthen the owned version first, then keep the profile accurate.\n6. **Date the sheet and re-run it in ninety days.** The value is in the second reading. A concentration number with nothing to compare it to is trivia.\n\n## The Part Worth Sitting With\n\nNone of this means the rented ground is worthless. Reddit's citation share in Google's AI surfaces barely moved, community discussion still shapes how a practice gets described in synthesized answers, and a news mention is a genuine asset. The point is narrower: you should know the ratio, and right now almost no firm does.\n\nSource selection is becoming deliberate. When an engine decides which handful of sites to ask about a family petition, a PERM timeline, or a consular processing delay, the firms that show up will be the ones whose own domain answers the question cleanly enough to be worth asking. Everything else is a tenancy.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score → CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-09-04",
    tags: ["AI Visibility", "Worksheets", "ChatGPT"],
  },
  {
    slug: "read-used-and-never-named-the-third-way",
    title: "Read, Used, and Never Named: The Third Way Your Firm Goes Missing in AI Search",
    excerpt: "On August 27, an analyst published a teardown of a single live ChatGPT conversation.",
    content: "On August 27, an analyst published a teardown of a single live ChatGPT conversation. The question was ordinary and commercial: which live chat support software is best. ChatGPT pulled 221 results to answer it. Eighty-four of those were Reddit threads. It issued eleven citations. Reddit received zero.\n\nNot zero because the threads were unreachable — they were fetched. Not zero because they were irrelevant — the answer reads like someone who had spent an afternoon in those threads. Eighty-four pages entered the machine, shaped what came out, and left no trace on the visible answer.\n\nThat is a third state, and most firms have never considered it. It is not being absent. It is not being cited. It is being read and going unnamed.\n\n## Three states, not one\n\nWhen a managing partner says \"we don't show up in ChatGPT,\" they are describing a symptom that has three distinct causes.\n\n**Absent.** Your page never entered the retrieval pool. The engine did not read you because it never had you. This is a plumbing problem — JavaScript-gated text, unindexed pages, a consultation wall in front of the answer.\n\n**Retrieved but silent.** Your page was fetched. It informed the answer. Another site got the credit. This is the state the August 27 teardown captured at scale, and it is invisible from every dashboard a small firm has access to.\n\n**Cited.** Your firm is named and linked. You won — for that query, on that day.\n\nThese look identical from the outside. Nobody calls. The consultations do not come. And the fix for each one is completely different, which is why firms spend a quarter rewriting content when the problem was a crawler, or buying technical SEO when the problem was a paragraph that could not be quoted.\n\n## The scale of the silent middle\n\nAhrefs analyzed 1.4 million ChatGPT prompts and found the model cites roughly half the URLs it retrieves — 49.98%, to be precise about an imprecise thing. Half of everything the engine reads gets no attribution at all.\n\nWhere a page comes from matters enormously. Broken out by retrieval channel, pages arriving through general web search are cited 88.46% of the time. Reddit content, pulled in through its own dedicated feed, is cited 1.93% of the time — and accounts for 67.8% of all non-cited URLs. The model learns from the crowd and credits the institution.\n\nThat last sentence is the opportunity, not the problem. Your firm's site is the institution. If ChatGPT is looking for a page it can put its name behind on adjustment-of-status timelines or RFE response windows, a law firm's own explanation is exactly the kind of source it prefers to cite. The question is whether your page is written in a form it can lift.\n\nOne more finding from the same study, and it is the practical one: what separates cited from non-cited pages is how closely the page title matches the engine's internal sub-questions — its fan-out queries — not the user's original prompt. Cited pages scored 0.656 on that similarity measure against fan-out queries. Non-cited pages scored 0.484 against the prompt. Pages with plain-language URL slugs were cited 89.78% of the time versus 81.11% for those without.\n\n## Why this is not the ghost-citation problem\n\nIn early August we covered ghost citations — the case where your firm is linked in the sources sidebar but never named in the answer text a client actually reads. That is real, and it is a distinct failure.\n\nThis is a layer below it. In the ghost-citation case, the link exists; a determined reader could find you. In the silent-retrieval case, there is nothing to find. Your page shaped the sentence and left no evidence it was ever there. The only way to detect it is to ask the engine directly what it retrieved, and then read the answer next to your own page and recognize your own reasoning coming back in someone else's voice.\n\nKnowing which one you are in changes the fix entirely. That is the whole argument for diagnosing before spending.\n\n## Do this in the next twenty minutes\n\n1. **Pick a real question.** Take one a client asked you in the last month, in their words. Not \"asylum\" — \"can I still work while my asylum case is pending in 2026.\"\n2. **Run it in ChatGPT with web search on.** Fresh conversation, no prior context, paste it verbatim.\n3. **Ask for the retrieval list.** Second message: *list every URL you retrieved, including ones you did not cite.* This is the step almost nobody takes, and it is where the diagnosis lives.\n4. **Place yourself.** Not in the list at all — Absent. In the list, not in the answer — Retrieved but silent. Named in the answer — Cited.\n5. **Apply the one fix that matches.** Absent: publish a crawlable, plain-text answer with a natural-language slug, no gating. Silent: rewrite the key claim as one self-contained, attributable sentence that survives being lifted out of the page. Cited: log it, date it, and re-check in four to five weeks.\n6. **Repeat across three more practice areas** before you conclude anything about the firm as a whole.\n\n## The bigger picture\n\nThe same analyst who found 84 uncredited Reddit threads also found the opposite four days earlier: a different query where ChatGPT scoped its search to a single subreddit by name and handed it six of eight citations. Same account, same week, both commercial questions. Whatever governs crediting varies by query, and nobody outside OpenAI can say why.\n\nThat uncertainty is not a reason to wait. It is the reason to measure. A platform that decides citations query by query, without publishing its reasoning, cannot be reverse-engineered from a blog post — but it can be observed, one real client question at a time, by any firm willing to spend twenty minutes looking.\n\nThe firms that will be visible in 2027 are not the ones with the best theory of how AI search works. They are the ones who know, this month, which of the three states they are actually in.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score →**",
    author: "Yanyan Li",
    date: "2026-09-02",
    tags: ["AI Visibility", "Worksheets", "ChatGPT"],
  },
  {
    slug: "chatgpt-stopped-searching-and-started-looking-things-up",
    title: "ChatGPT Stopped Searching and Started Looking Things Up",
    excerpt: "On August 8, ChatGPT's use of the `site:` operator went from about 0.4% of its fan-out queries to nearly 17% — in a single day.",
    content: "On August 8, ChatGPT's use of the `site:` operator went from about 0.4% of its fan-out queries to nearly 17% — in a single day. That is roughly a 46-fold increase, measured by the AI visibility platform Promptwatch, which tracks the sub-queries ChatGPT writes for itself when it decomposes a prompt into web searches.\n\nThe same day, the average number of searches per response nearly doubled, from about 1.08 to 1.83. Those two numbers moving together is the part that matters. If ChatGPT had simply swapped its old open-web queries for domain-scoped ones, the search count would have stayed flat. Instead the `site:`-scoped queries appear to be stacked on top of the broader searches it was already running.\n\nPlain version: ChatGPT didn't stop searching the web. It started *also* going to specific, named websites and asking them directly. That is a different retrieval behavior, and it changes what your practice has to be in order to appear.\n\n## Retrievable was the old bar\n\nFor two years the working assumption in AI visibility has been a retrieval problem: get your pages indexed, keep them crawlable, write them so a model can lift a clean answer out of them, and you become eligible to be cited.\n\nA domain-scoped query inserts a step before that. To run `site:yourfirm.com adjustment of status interview timeline`, the engine has to already have decided that *yourfirm.com* is a place worth asking. That decision happens before any page of yours is fetched. Crawlability doesn't get you into it. Being well-written doesn't get you into it. The engine has to hold your firm — the name, and the domain attached to it — as a known destination for that kind of question.\n\nRetrievable is now the second bar. The first is being *named*.\n\n## What the collapse actually demonstrated\n\nMost of the coverage of this change arrived through Reddit. Reddit's share of ChatGPT Search citations averaged 3.83% from July 18 through August 7, then fell to 0.52% across August 14–17 — an 86.4% relative drop. Google's AI surfaces showed nothing like it over the same window: AI Overviews declined roughly 11%, AI Mode roughly 30%, both gradually.\n\nTwo boundaries before anyone builds strategy on this. Promptwatch is explicit that its data shows *when* the shift happened, not *why* — the finding is provisional, and the mechanism is inference. And it isn't a blanket demotion. On August 27, Search Engine Journal published a capture of ChatGPT scoping a query to a single subreddit by name, with a 3,650-day freshness window, then handing six of eight citations to threads from it. Reddit is still being asked. It's being asked *deliberately*, by name, on the questions where a forum is honestly the best source.\n\nThat is the useful finding, and it's the opposite of a penalty story. The engine is behaving less like a search box and more like someone who already knows where to look. Discussion platforms lose when the question has an authoritative named home. Official sites, documentation, and institutional domains win — because those are what a domain-scoped query targets.\n\nFor an immigration practice, that is a favorable structural change and a demanding one at the same time. Favorable, because your own site is exactly the kind of authoritative destination this behavior rewards. Demanding, because it only helps if the engine already associates your firm with the question being asked.\n\n## What makes a practice a named destination\n\nThree things, roughly in order of how much they're neglected.\n\n**A stable name-to-domain link.** The model has to know that \"Ramirez Immigration Law\" means `ramirezimmigration.com`. That association is built from consistency across everything the engine has read — your Google Business Profile, your state bar listing, your AILA directory entry, your LinkedIn page, court filings, press mentions, your own footer. A firm that appears as three name variants across four platforms has given the engine three weak associations instead of one strong one.\n\n**A topical reason to be asked.** Nobody runs a domain-scoped query at random. It happens when a domain is already associated with the subject. If your site has one thin \"Immigration Services\" page covering H-1B, asylum, naturalization, and removal defense in nine sentences, there is no subject you own. If you have a substantive, dated, attorney-bylined page on what a Request for Evidence on an I-140 typically asks for, you have one.\n\n**Pages that survive being asked.** A `site:` query can only return what's indexed. Content behind a form, in a PDF that was never indexed, in a JavaScript-rendered tab, or on a page Search Console flags as *Crawled – currently not indexed* is invisible to a domain-scoped search even when the engine deliberately targets your domain. Thin and unindexed pages now cost you twice.\n\n## What to do this week\n\n1. **Run a site query on your own firm.** In a plain search engine, run `site:yourfirm.com` plus the question a client asks you most. Look at what comes back. If the top results are your homepage and a contact page, that is what a domain-scoped AI query has to work with too.\n\n2. **Check your crawler logs for August 8.** In your server logs or hosting analytics, compare `OAI-SearchBot`, `GPTBot`, and `ChatGPT-User` activity in the four weeks before August 8 to the four weeks after. If ChatGPT is now asking your site directly, it should show up as crawl activity — earlier and more reliably than a citation count would.\n\n3. **Fix the name-to-domain link.** Pull up your Google Business Profile, state bar listing, AILA directory entry, LinkedIn page, and Avvo or Justia profiles side by side. Firm name, address, phone, and URL should match character for character. This is the cheapest item on the list and the most commonly wrong.\n\n4. **Pick one question and own it.** Choose the question you field most in consultations — the RFE question, the priority-date question, the travel-with-a-pending-I-485 question. Write the page that genuinely answers it: eligibility, realistic current timelines, what the agency actually asks for, what your firm does on those matters. Date it. Put an attorney's name on it.\n\n5. **Confirm it's indexed.** Search Console → URL Inspection on that page. *Crawled – currently not indexed* means the work is invisible. Fix it before writing the next one.\n\n6. **Re-run your fan-out assumptions.** Any keyword-to-prompt mapping your firm or your marketing vendor built before August 8 is working from a stale picture of how ChatGPT searches. The sub-queries changed materially.\n\n## The bigger picture\n\nThe industry spent two years optimizing to be *findable*. The behavior that changed on August 8 asks for something older and more familiar to attorneys: be the practice someone already thinks to call.\n\nThat is what a domain-scoped query encodes. It is a referral instinct, implemented in software — the engine going to the place it expects the answer to live rather than canvassing the open web and hoping. Firms have always built that position through consistency, specificity, and a reputation attached to a name. What's new is that the mechanism now reads your Google Business Profile and your indexed pages instead of taking a colleague's call.\n\nOne honest caveat: this is three weeks of data, and the people who collected it say plainly that they can show the timing and not the cause. Treat the direction as the reliable part. But the direction points somewhere small firms should welcome. When the engine goes looking for a named authority, a three-attorney practice that genuinely owns a question can be that authority. A content mill cannot.\n\nClientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients. **See whether AI assistants name your firm when clients ask — [get your AI Visibility Score at CLIENTORY.ORG](https://clientory.org).**",
    author: "Yanyan Li",
    date: "2026-09-01",
    tags: ["AI Search Engines", "AI Visibility", "ChatGPT"],
  },
  {
    slug: "three-ai-search-developments-one-number-your-firm",
    title: "Three AI Search Developments, One Number Your Firm Can't Name",
    excerpt: "Three things landed in the last two weeks that look unrelated and aren't.",
    content: "Three things landed in the last two weeks that look unrelated and aren't.\n\nOn August 13, Profound published a year-long classification of 7.5 million ChatGPT conversations, and found commercial intent climbing from 13.9% to 19.2% of all conversations. On August 18, Google released the August 2026 spam update — global, all languages, the third of the year. Also on August 18, Search Engine Land published nine months of first-party AI Overview tracking across 51,200 events.\n\nDemand for AI recommendations is compounding. The pool of pages eligible to be cited just got pruned. And the visits AI already sends your firm are sitting in your analytics under the wrong label.\n\nEach is a headline on its own. Together they describe one problem: your practice cannot price something it cannot see.\n\n## Demand is compounding\n\nProfound's sample covers a full year, June 2025 to June 2026. Commercial share of ChatGPT conversations rose from 13.9% to 19.2%, with most of the movement in the final quarter. Extrapolated against OpenAI's reported user growth, that is roughly 243 million commercial conversations a week rising to 533 million — about 28 billion a year. Per-user commercial conversations climbed 41%, from 0.38 to 0.54 a week. This is not a share shifting around inside a fixed pie. People are simply having more of these conversations.\n\nThe vertical breakdown is where it gets interesting for you. Legal Services came in at 19.3% commercial and 49.4% informational — one of the most informational categories measured, second only to Healthcare and Education. Automotive, by contrast, is 59.1% commercial.\n\nRead that correctly. It does not mean people aren't hiring attorneys through AI assistants. It means they arrive with a situation rather than a shortlist. *My H-1B extension got an RFE and I have 87 days.* *My priority date retrogressed.* *Can I travel with adjustment of status pending?* The informational answer is the moment your firm is either named or not. In a category where half the conversations are someone describing a problem, being the practice cited in the explanation is the whole game.\n\n## Google pruned the pool\n\nThe August 2026 spam update rolled out globally across all languages, per Google's incident dashboard. It is the third spam update announced in 2026, following June.\n\nSpam updates get read as a ranking story. That framing is now incomplete. AI Overviews and AI Mode draw their citations from the same index that spam updates reshape. When a global spam update thins out low-quality pages, it thins the pool of pages eligible to be cited in an AI answer — including thin, templated, syndicated immigration-law content that was previously sitting between a prospective client's question and your firm.\n\nThat cuts both ways. If your firm publishes original, attorney-reviewed content on the questions your clients actually ask, less competition for the citation slot is a quiet gift. If your visibility rests on a directory profile or a content mill's boilerplate pages, the ground under you just moved. Either way you would not know without a baseline.\n\n## The visits are already there\n\nSearch Engine Land's tracking covered 51,200 AI Overview events across 1,661 cited passages. Across the full dataset, 22.4% of that traffic was misattributed in Google Analytics — filed as Direct instead of Organic Search. In the worst month, 29.3%.\n\nThe mechanism is mundane. When someone clicks a cited passage in an AI Overview, Google appends a text fragment to the URL — the `#:~:text=` string that scrolls the reader to the highlighted sentence. Your site receives it. GA4 receives it. Nothing surfaces it by default.\n\nThe traffic is also brutally concentrated: the average cited passage drove 31 visits, the top one drove 2,276. Somewhere on your site there is very likely one page doing most of this work, and you cannot name it.\n\n## Put a dollar figure on it\n\nMeasurement without a number attached to it does not survive a budget conversation. So here is the arithmetic, in five inputs a managing partner already knows or can pull:\n\n1. **Monthly website visits** — GA4, last full month.\n2. **Estimated share arriving from AI answers** — from an AI-referred segment if you have one. If you don't yet, use 5% as a deliberately conservative placeholder and label it as a placeholder, not a measurement.\n3. **Consultation booking rate** — of site visitors, what share books.\n4. **Consultation-to-client rate** — of consultations, what share retains.\n5. **Average matter value** — your realistic average across your actual case mix.\n\nMultiply: monthly visits × 12 × AI share × booking rate × client rate × matter value.\n\nA worked example. A firm with 2,000 monthly visits, an 8% AI-referred share, a 4% booking rate, a 35% consultation-to-client rate, and a $4,500 average matter is looking at roughly **$121,000 a year** in AI-referred work. A 25% lift in AI citation share — 8% to 10% — is worth about **$30,000**. A 50% lift is worth about **$60,000**.\n\nThose are not projections. They are the value of traffic your firm is very likely already receiving and currently filing as Direct. Run the same math with your own five numbers and you have something you can defend in a budget meeting: one figure, one lift scenario, one line item.\n\n## What to do this week\n\n1. **Check whether the spam update touched you.** Google Search Console → Performance, compare the seven days after August 18 to the seven before. Look at impressions, not just clicks.\n2. **Stand up the AI-referred segment.** If you haven't done Wednesday's GA4 setup, do it — one custom dimension flagging `#:~:text=` landings, about twenty minutes.\n3. **Run the five-input calculation.** Use the placeholder share if you must; recalculate in 30 days with the real number.\n4. **Name your one page.** Identify the single page carrying the most AI-referred traffic, then read the passage a prospective client is actually seeing. Confirm the fees, filing addresses, and processing times in it are still current.\n5. **Decide the budget question.** Does the lift figure justify a line in next quarter's budget? Write the answer down either way.\n\n## The bigger picture\n\nEvery one of these developments is a measurement story wearing a marketing story's clothes. Demand is up and you can't size yours. The citation pool changed and you can't see your position in it. The traffic exists and it's mislabeled in your own reports.\n\nSmall immigration firms have been told for two years that AI search is coming. It isn't coming. It is running, and the only firms making decisions about it are the ones that took twenty minutes to start counting. The number does not have to be large to be useful. It has to exist.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score →**",
    author: "Yanyan Li",
    date: "2026-08-28",
    tags: ["AI Visibility", "Worksheets", "ChatGPT"],
  },
  {
    slug: "your-firm-is-probably-already-getting-ai-referred",
    title: "Your Firm Is Probably Already Getting AI-Referred Visits — Your Analytics Is Filing Them as Something Else",
    excerpt: "On August 18, Search Engine Land published the longest first-party look yet at where AI Overview traffic actually goes.",
    content: "On August 18, Search Engine Land published the longest first-party look yet at where AI Overview traffic actually goes. Nine months of tracking, 51,200 recorded events across 1,661 cited passages, all captured by one team that got tired of waiting for Google to report this natively. The finding that should stop every managing partner mid-scroll is not about content. It is about counting.\n\nAcross that entire dataset, 22.4% of AI Overview traffic was misattributed in Google Analytics — filed under Direct instead of Organic Search. That is 11,468 visits from people who asked Google a question, read an AI-generated answer, clicked a citation, and landed on the site — all recorded as if they had typed the URL from memory. In the worst month, May 2026, the misattribution rate hit 29.3%. In the best, April, it was still 16.8%.\n\nEarlier this month we wrote about writing the sentence AI lifts. This is the other half of the same problem: seeing the visits that sentence is already sending you.\n\n## The Signal Is Already in Your Data\n\nHere is the mechanism, and it is simpler than it sounds. When someone clicks a cited passage inside a Google AI Overview, Google often appends a text fragment to the destination URL — the `#:~:text=` string that scrolls the reader to the exact highlighted sentence. Your website receives that fragment. Google Analytics receives it too. It just does nothing with it by default.\n\nStandard GA4 setups have no dimension that separates \"arrived via an AI Overview citation\" from \"arrived via a blue link.\" So those visits get bucketed into ordinary search traffic when the referrer survives the hop, and into Direct when it does not. Either way, the number you would most want to know — how many people are reaching your firm because an assistant recommended it — is sitting in your property, unlabeled.\n\nThat matters more for an immigration practice than for most businesses. The questions your clients ask are exactly the questions AI Overviews are built to answer: what happens if I miss my priority date, can I travel while my adjustment of status is pending, how long do I have to respond to an RFE, does a DACA renewal reset my work authorization. If assistants are answering those questions and citing someone, you want to know whether that someone is you.\n\n## Why the Misattribution Is Worse Than It Looks\n\nA 22% gap in channel reporting is not a rounding error. It is a decision-making problem in three directions.\n\nFirst, it understates organic. AI Overviews only exist inside Google Search. Every one of those Direct-labeled visits is organic traffic. If you have ever looked at a flat organic line and concluded your content work was not paying off, some portion of the payoff may have been sitting in the Direct column the whole time.\n\nSecond, it hides which pages are earning the citations. The same study found the traffic is extremely concentrated: across 1,661 cited passages, the average drove 31 visits while the single top performer drove 2,276. That is a seventy-fold spread. For a small firm, this is the difference between refreshing the H-1B page that is actually being quoted and spending a Saturday rewriting a page no assistant has ever touched.\n\nThird, it makes the trend unreadable. Over the full nine months, AI Overviews accounted for 7.53% of organic sessions — but the distribution was nowhere near flat. It peaked at 16–17% in February and March 2026, meaning roughly one in six organic visitors arrived through an AI answer, then fell back to 2–4% by the time the study published. If you cannot see the channel, you cannot see swings like that, and you will keep attributing them to the wrong cause.\n\n## Set Up the Measurement This Week\n\nThis is a configuration change, not a content project. A non-technical operator or your web person can do it in about twenty minutes.\n\n1. **Create a custom dimension in GA4** that captures the page location, including the fragment, on each session's landing page. Name it something you will recognize six months from now — \"AI-referred landing\" beats \"custom_dim_3.\"\n2. **Fire it on a condition:** the landing URL contains `#:~:text=`. That is your AI-referred flag. Everything else stays untouched.\n3. **Build one exploration report** with that dimension as the row and sessions as the metric. This is your AI-referred traffic view.\n4. **Add a second view** breaking those same sessions down by default channel grouping. The share showing up as Direct is your firm's own misattribution rate — the study's 22.4% is one industry's number, not yours.\n5. **Record a baseline in week one and log it weekly for a month.** Total AI-referred visits, top landing page, top cited passage. Four rows. That is the entire first month.\n6. **Note the caveat in your log.** The `#:~:text=` fragment is also used by featured snippets and People Also Ask, so this is directional, not surgical. It is still far better than the zero you have now.\n\nThen act on it. Whatever page shows up at the top of that list is your highest-leverage asset in AI search — refresh it first, keep its dates and fee figures current, and make sure the passage being quoted still says what you want it to say. Immigration gives you a natural cadence for this: priority dates move monthly, USCIS updates fees and filing addresses, H-1B and TPS windows land on the calendar. Each of those is a legitimate reason to refresh a page that is already earning citations.\n\n## The Bigger Picture\n\nFor twenty years, the measurement question in search was \"where do we rank?\" It was a proxy — imperfect, but at least visible. AI search has quietly broken the proxy without replacing it. Google has not exposed AI Overview traffic in Search Console, so the default state for every firm is a channel that is real, growing, volatile, and invisible.\n\nThe firms that will make good decisions about AI visibility over the next year are not the ones with the biggest content budgets. They are the ones who can see the number. Twenty minutes of GA4 configuration puts your practice in that group, and gives you a baseline you have never had: how many people are actually walking through your door because an assistant sent them.\n\nThe worksheet below walks through the setup step by step, with the exact fields to enter and a four-week baseline log to fill in.\n\n---\n\n**Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.**\n\n**See Your AI Visibility Score → [CLIENTORY.ORG](https://clientory.org)**",
    author: "Yanyan Li",
    date: "2026-08-26",
    tags: ["AI Visibility", "Worksheets"],
  },
  {
    slug: "googles-spam-update-just-finished-and-it-quietly",
    title: "Google's Spam Update Just Finished — And It Quietly Reaches Into AI Answers Too",
    excerpt: "Google announced the August 2026 spam update on August 18 and confirmed it finished rolling out on August 21 — roughly two days and sixteen hours, applied globally and across all...",
    content: "Google announced the August 2026 spam update on August 18 and confirmed it finished rolling out on August 21 — roughly two days and sixteen hours, applied globally and across all languages. It's the third spam update Google has announced this year, after March and June. Most coverage framed it the usual way: check your rankings, hope you weren't caught. That framing is now incomplete. AI Overviews and AI Mode retrieve from the same index that a spam update demotes. So a demotion no longer costs a firm only search visits. It quietly removes those pages from the pool AI draws citations from — and unlike a ranking drop, nothing in your analytics tells you it happened.\n\n## What actually changed on August 18\n\nGoogle said very little, which is itself informative. The incident dashboard note was one line: released globally, all languages, a few days to complete. Search Engine Roundtable's reporting adds a useful boundary — this was a general spam update, not the link spam or site reputation abuse policies, which Google handles separately. In plain terms, it targets sites Google's systems judge to be violating the core spam policies: content produced at scale primarily to manipulate search rather than to help a reader.\n\nGoogle has also acknowledged, every time, that spam updates catch sites that weren't spamming. Barry Schwartz's coverage put it bluntly: there will always be cases of non-spam sites getting hit. For an immigration practice, that's not a comforting caveat. It's the whole risk profile.\n\n## Why a demotion now costs twice\n\nHere's the part firms miss. AI Overviews and AI Mode are not separate products with separate content pipelines. They sit on top of Google's index. When Google's ranking systems demote a page, they demote it as a candidate for everything built on that index — including the retrieval step that assembles an AI answer.\n\nThe consequence is asymmetric. A ranking drop is visible: Search Console shows impressions falling, positions sliding. A citation drop is invisible. There is no console that tells a managing partner \"your naturalization timeline page stopped appearing in AI Mode answers on August 20.\" The firm simply stops being named to the people asking, and it looks like a slow quarter.\n\nCompounding it: AI citations already decay fast on their own. Recent analysis of citation events put the median half-life at around four to five weeks. A firm that loses its index standing in August doesn't get a clean recovery window — it's losing ground in a system that was already forgetting it.\n\n## The exposure most small firms actually have\n\nAlmost no immigration firm is running a spam operation. The exposure is more mundane, and it arrived through good intentions.\n\nOver the last two years, a lot of small practices were told to \"cover more topics\" and used AI drafting to do it — twenty or forty near-identical practice pages, one per visa category or one per city, each a lightly reworded version of the last. *H-1B lawyer in Austin. H-1B lawyer in Round Rock.* Thin, templated, published in a batch, never updated since. That pattern is precisely what a general spam update is built to catch: scaled content whose primary purpose reads as search coverage rather than reader help.\n\nThe tell isn't that a page was drafted with AI. Google has been explicit that AI-assisted content is fine when it's genuinely useful. The tell is the batch — dozens of pages published the same week, near-duplicate structure, no author, no substantive answer a reader couldn't get anywhere else, no revision since publication. Immigration makes this worse than most fields, because the underlying facts move. A filing-fee page or a priority-date page that hasn't been touched since 2024 isn't just stale; it's actively wrong, and it reads as abandoned inventory.\n\n## What to do this week\n\nFive steps a small firm can run without hiring anyone.\n\n1. **Check whether you were touched.** In Search Console, compare the seven days before August 18 against the seven days after August 21, filtered to Google organic only. Look for a step change, not a wiggle. Sort by page — a spam update usually hits a *cluster* of pages, not the whole site.\n\n2. **Inventory the batch pages.** Pull every URL published within a single week that shares a template. Be honest about how many there are. For most firms it's the location pages and the visa-category stubs.\n\n3. **Triage each one into consolidate, rewrite, or remove.** Near-duplicates across cities should collapse into one substantive page. Thin visa-category stubs should either become a real answer — eligibility, timeline, what an RFE on this petition typically asks for, what your firm actually does on these matters — or come down. A page that can't justify its existence to a reader can't justify it to a retrieval system either.\n\n4. **Re-date and re-verify the ten pages that matter most.** Your adjustment-of-status page, your naturalization timeline, your H-1B cap page, your fee pages. Confirm current USCIS figures, add an attorney byline, show a visible last-reviewed date. Recency and authorship are the two signals cheapest for a small firm to send and hardest for a content farm to fake.\n\n5. **Spot-check your AI presence directly.** Ask ChatGPT, Gemini, and Google's AI Mode five questions a prospective client would ask in your city and practice area. Note who gets named. Do it again in thirty days. That five-minute check is the only visibility signal you have for the AI layer, and it's free.\n\n## The bigger picture\n\nRecovery from a spam update has never been fast — Google's guidance is that it can take months, and it typically requires the *next* update to re-evaluate you. That timeline is now the argument for treating index health as a standing practice concern rather than a marketing task. The pages that survive a spam update are the same pages assistants prefer to cite: specific, current, attributable, written for a person with a real problem. Firms that spent the last two years mass-producing coverage are discovering they built on the one foundation that both systems reject at once. Firms that published fewer pages and kept them accurate are, for the first time in a while, being rewarded for the slower path.\n\nClientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients. **Find out whether the August update changed where your firm appears — [get your AI Visibility Score at CLIENTORY.ORG](https://clientory.org).**",
    author: "Yanyan Li",
    date: "2026-08-25",
    tags: ["Content & SEO", "AI Visibility"],
  },
  {
    slug: "why-ai-visibility-is-now-a-weekly-habit",
    title: "Why AI Visibility Is Now a Weekly Habit, Not a One-Time Project",
    excerpt: "Three findings landed this month, and they all point in the same direction.",
    content: "Three findings landed this month, and they all point in the same direction. Meltwater and SEMrush both published analyses ranking LinkedIn as the #2 most-cited source in AI answers — behind YouTube in one study, Reddit in the other, but ahead of nearly every publisher and directory. A separate look at 3.5 million citation events pegged the median half-life of an AI citation at roughly four and a half weeks. And the query fan-out research keeps compounding: before an assistant answers a client, it silently splits their one question into eight to twelve of its own.\n\nRead together, these say something uncomfortable for any firm that treated AI search like SEO. Getting your practice cited is not a page you optimize once. It is broader than a single URL, it lives on channels you may have ignored, and whatever you earn this month is half gone by next. If your visibility work is a project with a finish line, you are already losing ground.\n\n## One Question, Ten Searches\n\nWhen a prospective client asks an AI assistant \"can I get a green card through marriage,\" the model does not run that as one search. It fans the question out — cost, timeline, eligibility, procedure, comparisons like adjustment of status versus consular processing, and the implicit worries the client did not type, such as \"can I work or travel while it's pending.\" Google's AI Mode averages around 10.7 of these sub-queries per prompt. The assistant then assembles its answer from whichever pages best resolve each strand.\n\nThat changes what \"ranking\" means. Pages that answered these fan-out sub-questions were 161% more likely to earn an AI Overview citation than pages that only matched the head term. And roughly 95% of those sub-questions had zero measurable search volume — so you cannot pull them from a keyword tool. You reason them out the way an anxious client would, then make sure your site has a clear page for each. One firm's marriage-based green card FAQ is not one asset; it is a dozen questions, and the gaps are usually in the comparative and implicit lenses your competitors also skip.\n\n## LinkedIn Is Now Cited Infrastructure\n\nHere is the finding most small firms will underrate. Across roughly 325,000 prompts, one analysis found 89,000 unique LinkedIn URLs cited in AI answers — enough to make LinkedIn the second most-cited domain, period. Assistants are not just quoting your website. They are quoting attorney profiles and company pages.\n\nTwo details matter for a small immigration practice. About 75% of those LinkedIn citations came from individual member profiles, not company pages — meaning a managing partner's own profile is a visibility asset, not a vanity page. And 51% of cited posts came from members with under 10,000 followers, because the models reward clarity and demonstrated expertise over raw reach. The content that got quoted shared a pattern: clean formatting, real headings, named entities, and specific numbers. A post that says \"an RFE on an H-1B typically gives you 87 days to respond\" is far more citable than one that muses about the state of immigration.\n\n## Citations Expire in Weeks\n\nThe half-life number reframes the whole effort. Half of the citations a page earns in a given month are gone the next. ChatGPT churns fastest at about 3.4 weeks; Google's AI surfaces cluster around 4.3 to 4.8 weeks; Perplexity holds longest near 5.7. Roughly half of all AI-cited content is under thirteen weeks old, which means recency is not a tiebreaker — it is a primary selection signal.\n\nFor an immigration firm, this is actually good news, because immigration never stops moving. Priority dates shift every month. USCIS updates fee schedules and filing addresses. DACA, TPS designations, and H-1B registration windows all change on the calendar. Every one of those is a reason to refresh a page or publish a short update — which is exactly the freshness the models are rewarding. The firms losing visibility are not the ones with bad content. They are the ones who wrote it once in the spring and never touched it again.\n\n## What To Do This Week\n\nYou do not fix this with a campaign. You fix it with a standing habit that takes under an hour a week.\n\n1. **Pick one recurring client question** and fan it out. Take a question you get every week and write out the eight to twelve sub-questions an assistant would generate — cost, timeline, eligibility, procedure, comparisons, and the implicit worries. Mark each one Covered, Thin, or Missing against your current site.\n\n2. **Turn the Missing rows into next week's pages.** Start with the comparative and implicit gaps, because those are the ones competitors ignore and the fastest citations to win.\n\n3. **Audit two LinkedIn profiles** — the firm's company page and the managing partner's. Add a clear headline, a plain-language description of the practice, named visa categories, and one or two posts with specific numbers and clean formatting.\n\n4. **Refresh one existing page** every week on a rotation. Update a priority-date reference, a fee, or a processing-time note, and change the \"last updated\" date. You are feeding the freshness signal on purpose.\n\n5. **Re-check five citations you care about.** Ask the major assistants the questions your clients ask, note whether your firm still appears, and log it. Because citations decay, this check has to be recurring — a one-time snapshot tells you nothing about next month.\n\n## The Bigger Shift\n\nAI visibility used to look like SEO with a new coat of paint: optimize the page, earn the ranking, move on. These three findings retire that model. Visibility is now distributed across the sub-questions a single query becomes, it lives on channels like LinkedIn that already carry authority the models trust, and it decays fast enough that maintenance beats optimization. The firms that win are not the ones who did the best work once. They are the ones who show up every week.\n\nThat is the entire logic behind the worksheet below — a standing weekly check that turns these three shifts into a fifteen-minute routine your practice can actually keep.\n\n---\n\n**Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.**\n\n**See Your AI Visibility Score → [CLIENTORY.ORG](https://clientory.org)**",
    author: "Yanyan Li",
    date: "2026-08-21",
    tags: ["AI Visibility", "Worksheets"],
  },
  {
    slug: "map-one-client-question-into-the-dozen-searches",
    title: "Map One Client Question Into the Dozen Searches AI Runs Behind It",
    excerpt: "Earlier this week we looked at query fan-out — the now-standard way AI assistants answer.",
    content: "Earlier this week we looked at query fan-out — the now-standard way AI assistants answer. Before ChatGPT, Gemini, or Google's AI Mode shows a client a single line, it has quietly split their one question into eight to twelve of its own. AI Mode averages around 10.7 sub-queries per search. It retrieves sources for each of those hidden questions, then merges everything into one cited answer. Understanding that is useful. Acting on it is what actually gets your firm named. This is the concrete exercise: take one high-value question your clients ask, list the sub-questions AI fans it into, and check which of your pages answers each. The gaps are your next pages to write — and they're the shortest path to being cited across the whole answer instead of one stray line.\n\n## Why one question is never one search\n\nWhen a prospective client asks an assistant \"Can I get a green card through marriage?\", the model doesn't run that phrase and stop. It reasons out everything the client left unsaid: how much it costs all in, how long it takes right now, whether they qualify given how they entered the country, whether adjustment of status or consular processing applies, how it compares to a K-1 fiancé visa, and whether they can keep working and traveling while it's pending. Each of those becomes its own retrieval. The answer the client sees is assembled from whichever pages best satisfied each sub-question.\n\nThat changes what visibility means for a small firm. Owning the head term — ranking for \"marriage green card lawyer\" — is no longer the finish line. The page that gets named is the one that shows up cleanly across several of the sub-questions. And the payoff is measurable: in one 2026 analysis, pages that ranked for fan-out sub-queries were 161% more likely to earn an AI Overview citation than pages ranking only for the head term. Breadth across the fan beats strength on a single phrase.\n\nHere's the catch that makes this a thinking exercise rather than a keyword export. Seer Interactive found that 95% of the fan-out sub-queries Gemini generated had zero measurable search volume. You will not find these questions in a keyword tool. You find them by thinking like your client — which, as an immigration attorney, you already do every intake.\n\n## The exercise, in four moves\n\nThe full worksheet is on the site, but the logic is simple enough to run on a legal pad.\n\nFirst, pick the question worth mapping. Choose something a real client asks every week, tied to a practice area you want to win — family-based adjustment, an H-1B transfer, naturalization, whatever pays. Vague questions map poorly, so use the client's actual words.\n\nSecond, fan it out. Work through six lenses and write the sub-question AI would generate for each: cost, timeline, eligibility, procedure, comparative, and implicit. Cost, timeline, and procedure are easy — most firms already have something. The two that reliably expose gaps are comparative and implicit. Comparative questions are the \"versus\" ones: adjustment of status versus consular processing for a spouse, marriage green card versus K-1. Implicit questions are the ones clients are anxious about but rarely type: can I work while my I-485 is pending, can I travel on advance parole, what happens if the case is denied. Add whatever your matter type demands — bona fide marriage evidence, the interview, RFE risk, removing conditions on a two-year card via I-751. Aim for eight to twelve sub-questions total.\n\nThird, map each sub-question to a page. For every line, find the one page on your site that answers it directly and completely — not a sentence buried three scrolls deep in a general services page, but a page a client could land on cold and get the answer. Mark each row Covered, Thin, or Missing. Thin means the answer technically exists but is buried or stale; Missing means nothing on your site addresses it.\n\nFourth, read the pattern. Count your Missing rows and notice which lens they cluster in. For most firms it's comparative and implicit — precisely the sub-questions competitors also ignore, which is exactly why they're the fastest citations to claim. Every Missing row is a sub-question where some other firm's page gets pulled into the answer your prospective client is reading right now.\n\n## What to do with the gaps this week\n\nThe map produces a ranked to-do list without you having to guess. Three moves, in order.\n\nStart by writing the Missing pages in your weakest lens. If comparative and implicit are thinnest — they usually are — draft one clean page for each. \"Adjustment of Status vs. Consular Processing for a Spouse\" and \"Can I Work and Travel While My Marriage Green Card Is Pending?\" are the kind of pages that win citations precisely because so few firms bother to write them. Give each a question-shaped headline, answer it directly in the first two sentences, and show a current date.\n\nNext, promote your Thin rows into real pages. Pull the buried paragraph out of your catch-all services page and give that answer its own home. Assistants cite pages that answer one question cleanly far more readily than pages that gesture at ten. A single well-structured page targeting one sub-question will out-cite a comprehensive page that mentions it in passing.\n\nFinally, re-map in 90 days with a different question. Fan-out is not static — one 2026 study found only 27% of sub-queries stayed stable across repeated searches for the same term. The fan shifts as the law changes, as processing times move, and as client anxieties change with the news cycle. One mapped question per quarter compounds. Four quarters in, your highest-value practice areas have coverage across the entire answer, not just the headline.\n\n## The bigger shift\n\nFor a decade, law firm marketing meant winning a keyword. Fan-out quietly retired that goal. The unit of visibility is no longer a phrase — it's a question and every sub-question hiding inside it. A firm that maps its top handful of client questions and fills the gaps isn't chasing rankings anymore; it's making sure that whenever an assistant assembles an answer for someone who needs help, the firm's pages are in the pile it draws from. That is a durable advantage, and it's built one mapped question at a time.\n\nClientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients. **See where your firm shows up across the whole answer — [get your AI Visibility Score at CLIENTORY.ORG](https://clientory.org).**",
    author: "Yanyan Li",
    date: "2026-08-19",
    tags: ["Content & SEO", "Worksheets"],
  },
  {
    slug: "your-linkedin-profile-is-now-an-ai-source",
    title: "Your LinkedIn Profile Is Now an AI Source",
    excerpt: "When a prospective client asks ChatGPT to name a good asylum attorney in your city, the assistant does not only read law firm websites.",
    content: "When a prospective client asks ChatGPT to name a good asylum attorney in your city, the assistant does not only read law firm websites. Increasingly, it reads LinkedIn — and it reads it before it reads most of the sites your firm has spent years building. A study published this year analyzed 89,000 LinkedIn URLs cited across 325,000 prompts in ChatGPT Search, Google AI Mode, and Perplexity, and found that LinkedIn is now the second most-cited domain in AI search, sitting behind only Reddit. For a small immigration practice, that changes what the platform is for.\n\nMost firms still treat LinkedIn as a résumé. A headline, a bar admission, a list of practice areas, a photo from a conference in 2019. That framing made sense when LinkedIn was where a referral partner confirmed you were real. It makes far less sense now that the same profile and the same posts are quietly feeding the answers an AI assistant gives about immigration law — including answers about your specific practice area, in your specific market.\n\n## The channel you already have\n\nThe reason this matters for a two- or four-attorney firm is leverage. Almost every visibility conversation runs into the same wall: you cannot out-publish Boundless, you cannot out-rank a national firm with a content team, and you do not have the budget to try. LinkedIn removes that wall, because the platform's authority in AI search is not something you have to build from scratch. It is already there. Your firm just has to occupy it.\n\nThe numbers make the point. Across the three major assistants, LinkedIn appears in roughly 11% of AI responses on average — 14.3% in ChatGPT Search, 13.5% in Google AI Mode. A separate analysis found LinkedIn now accounts for nearly one in eight of all social-media citations in AI answers, up from 7.8% in January to 11.7% by May. That share is not being distributed evenly to everyone with a profile. It is going to the accounts that actually publish something an assistant can quote.\n\n## Copilot reads Microsoft's own network\n\nThere is a second reason immigration attorneys specifically should care. Microsoft Copilot treats LinkedIn as its single most-cited social source: LinkedIn makes up 43.8% of Copilot's social-media citations, the highest share of any platform, which makes sense given that Microsoft owns LinkedIn. The contrast with other assistants is sharp — in ChatGPT, Reddit dominates social citations and LinkedIn sits at about 25.9%; in Perplexity, LinkedIn is around 13.9%.\n\nWhy does Copilot matter for a law firm? Because it is embedded where your prospective clients already work — inside Windows, Word, Outlook, and Bing. A small-business owner drafting an H-1B question in Copilot, or a family member researching adjustment of status from a work computer, is being served answers that lean heavily on LinkedIn. If your firm's presence there is a static résumé, you are invisible in exactly the assistant most likely to be open on a client's screen during business hours.\n\n## What \"citable\" looks like on LinkedIn\n\nThe firms winning citations are not posting more. They are posting differently. An assistant cites a LinkedIn post for the same reason it cites any page: it contains a specific, self-contained claim worth lifting. \"We help families navigate the immigration process\" is not that. \"Across the 60 consular processing cases we handled at the Ciudad Juárez post last year, the average time from interview to visa issuance was 38 days\" is exactly that.\n\nThree things separate a citable profile from a résumé. First, specificity you can defend — a real outcome, a real timeline, a dated observation from your own docket, not a restatement of what USCIS already publishes. Second, a profile and company page that read as a practice rather than a placeholder: a clear description of what you do, where, and for whom, so the assistant can match you to the right query. Third, consistency, because a single strong post decays; the analysis found LinkedIn's citation share moves month to month, and articles behave differently than posts. Presence on this channel is a standing asset only if you keep feeding it.\n\n## What to do this week\n\nYou do not need a content calendar or an agency to start. You need to treat your LinkedIn presence as citation real estate and make five concrete moves.\n\n1. **Rewrite your company page and your own headline as a source, not a résumé.** State the practice areas you actually want to be found for — asylum, family petitions, removal defense, H-1B — plus your city and the clients you serve. This is the text an assistant reads to decide whether you match a query.\n2. **Publish one firsthand number this week.** Pull a real figure from your case management system — an RFE response rate, an average adjustment-of-status timeline for your service center, a consular processing window — and post it with a date and a denominator. One dated, defensible sentence outperforms ten motivational posts.\n3. **Write for extraction, not engagement.** Put the claim in the first two lines, self-contained, before the \"see more\" fold. Assistants lift the opening far more often than the body.\n4. **Post consistently enough to stay in the index.** A cadence you can sustain — one substantive post a week — beats a burst followed by six months of silence, because citation share is refreshed continuously.\n5. **Point your profile at your own site.** LinkedIn feeds the assistant; your website closes the inquiry. Make sure the featured link and company URL send a curious reader — or a crawler following the citation — to a page that can actually book a consultation.\n\n## The wider shift\n\nFor a decade, LinkedIn was where attorneys confirmed each other's credentials. That job hasn't disappeared, but a second one has been layered on top of it: the platform is now a primary source that AI assistants consult when someone asks who can help with an immigration matter. The firms that recognize this early get an unusual advantage, because the authority is already built into the domain — they only have to give the assistant something worth quoting.\n\nThe résumé version of your profile tells a referral partner you exist. The source version of your profile tells an AI assistant what to say about your practice when a family that needs you is asking. Those are different jobs, and only one of them brings you clients you have never met.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See where your firm stands: get your AI Visibility Score at CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-08-18",
    tags: ["AI Visibility", "Content & SEO", "Copilot", "ChatGPT"],
  },
  {
    slug: "three-shifts-deciding-your-firms-ai-visibility-right",
    title: "Three Shifts Deciding Your Firm's AI Visibility Right Now — And a Scorecard to Measure Them",
    excerpt: "If you run a small immigration practice, the way clients find you is being rewritten in three places at once — and none of them is your website's Google ranking.",
    content: "If you run a small immigration practice, the way clients find you is being rewritten in three places at once — and none of them is your website's Google ranking. A prospective H-1B transfer asks ChatGPT whether it's worth hiring counsel. A family-petition client asks Copilot which firm handles consular processing in their city. The answers those assistants give are assembled from sources most firms have never audited. Over the past few weeks, three separate developments have made the shape of this clearer than it has ever been. Here's what moved, why it matters for an immigration firm specifically, and a scorecard to see where you stand across all three at once.\n\n## Shift One: The Conversation Moved Off Your Website\n\nThe uncomfortable finding first. When AI assistants answer questions about hiring a professional, they lean heavily on community discussion — Reddit threads, forums, Facebook groups — over brand-owned pages. A Q1 2026 citation study found community forum citations climbing sharply in the exact categories where people make hiring decisions, and separate research found that when an assistant cites only one source, that source is increasingly a single discussion thread rather than a company page. One analysis of ChatGPT citations found that 99% of the Reddit references it surfaced pointed to specific conversation threads, not brand profiles.\n\nTranslate that to immigration. When someone types \"is it worth hiring an immigration attorney for an H-1B transfer\" or \"best firm for asylum cases near me,\" the model may be building its answer from r/immigration, r/USCIS, country-specific Facebook groups, or a WeChat thread — spaces where your firm is very likely absent. Your website can be immaculate and still play no part in the conversation the AI is actually reading.\n\n**The single action:** Identify the two or three communities where your prospective clients ask immigration questions before they hire, and have a real attorney answer genuinely there — no pitching. Assistants cite authentic, detailed answers, and they weight positive and critical comments almost equally, so honesty about what a case involves builds more citation equity than marketing ever could. This is a long game: the average community post an AI cites is roughly a year old, which means today's participation shapes next year's answers.\n\n## Shift Two: Bing Is the Back Door Into ChatGPT\n\nHere's the shift almost no firm has acted on, because Google traffic looked fine. ChatGPT's search retrieves from Bing's index, and Microsoft Copilot is built on it natively. If a page isn't in Bing, it has near-zero chance of being cited by either — regardless of how it ranks on Google. One citation study found 87% of ChatGPT search citations matched Bing's top results. A firm with 300 pages indexed in Google but only 60 in Bing has silently forfeited most of its ChatGPT retrieval surface without ever seeing a warning.\n\nThe fix is unglamorous and fast. Verify your site in Bing Webmaster Tools — you can import directly from Google Search Console in a single click. Submit your XML sitemap. Enable IndexNow, an open protocol co-developed by Microsoft that pushes new or updated pages to Bing in seconds instead of waiting weeks for a crawl. Then check your server logs and robots.txt to confirm nothing is blocking Bingbot, OAI-SearchBot, or ChatGPT-User; a blocked crawler quietly breaks the whole chain. As of February 2026, Bing Webmaster Tools even ships an AI Performance report showing which of your pages Copilot cites — the first first-party AI citation data any major platform has released, and a usable proxy for ChatGPT retrieval health.\n\n**The single action:** Verify your firm's site in Bing Webmaster Tools this week and confirm Bingbot isn't blocked. It's a one-week setup that unlocks two AI engines at once.\n\n## Shift Three: Five Schema Types Decide If AI Can Read You\n\nStructured data — schema markup — is code that tells a machine exactly what a page is: this is a law firm, this is an attorney, this is a client review. For years its value was cosmetic, earning star ratings and FAQ dropdowns in Google. Google removed FAQ rich results entirely on May 7, 2026, but the underlying role of schema grew more important, not less. Both Google and Microsoft have now confirmed that structured data helps their AI systems understand, verify, and cite content. Without it, an assistant has to guess who you are — and ambiguity lowers its confidence to cite you.\n\nFor an immigration firm, five schema types carry most of the weight. **Organization** establishes your firm's identity — name, URL, logo, and `sameAs` links to your real profiles. **LocalBusiness** feeds the \"immigration attorney near me\" answers and must match your Google Business Profile exactly, because mismatches reduce citation confidence. **Attorney/Person** schema ties each attorney to a real bio page with credentials and bar admissions. **Article** schema on every blog post — with author, publisher, and a `dateModified` date — signals freshness, which assistants reward. And **Review/AggregateRating** turns genuine client feedback into a machine-readable trust signal. The most common and most costly mistake is schema that doesn't match the visible page; accurate markup tied to real content is what earns citations.\n\n**The single action:** Get Organization and LocalBusiness schema right first, aligned exactly to your Google Business Profile, then add Attorney schema to every bio page.\n\n## See Where You Stand — The 30-Minute Scorecard\n\nReading about three shifts is one thing; knowing which one is costing your firm the most is another. So we built a scorecard that walks your practice through all three in under an hour. You score each dimension 0–5 — off-site community presence, the Bing/ChatGPT pipeline, and structured-data readiness — and finish with a ranked list of what to fix first.\n\nThe scorecard asks concrete questions. Which communities do your clients actually use, and does anyone at the firm participate? Is your site verified in Bing, and how many of your pages does Bing actually index versus Google? Which of the five schema types are present and accurate on your site? Total your score out of 15, and the guide tells you whether you're ahead of your peers, sitting on real gaps, or likely invisible in AI answers today — plus the single fastest action for your weakest area.\n\nMost firms will discover their lowest score is the Bing pipeline, simply because no one has ever looked. That's good news: it's also the fastest to fix.\n\n## The Bigger Picture\n\nNone of this replaces good lawyering, and none of it is about gaming an algorithm. It's about making sure that when an anxious client — facing an RFE, a priority-date delay, or a consular interview — turns to an AI assistant and asks who can help, your firm is legible to the systems now shaping that first answer. The firms that treat AI visibility as someone else's problem are the ones that quietly disappear from a channel they didn't know mattered until it was too late.\n\nClientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients. **Run the scorecard, fix your weakest section this week, and see your AI visibility for yourself at [Clientory.org](https://clientory.org).**",
    author: "Yanyan Li",
    date: "2026-08-14",
    tags: ["AI Visibility", "Worksheets", "ChatGPT", "Bing"],
  },
  {
    slug: "why-ai-cites-original-numbers-over-explainer-pages",
    title: "Why AI Cites Original Numbers Over Explainer Pages",
    excerpt: "There is a page on your firm's website explaining what an H-1B is.",
    content: "There is a page on your firm's website explaining what an H-1B is. There are several thousand others. When a prospective client opens ChatGPT and asks how the cap-exempt route works, the assistant does not pick the best-written of those thousand. It picks the one that gave it something specific enough to quote.\n\nThat distinction has quietly become the whole game. Research published through 2025 and into 2026 converges on the same finding: AI assistants reward pages that *introduce* a fact, not pages that *restate* one. Zyppy's citation analysis found ChatGPT cites only around 15% of the pages it actually retrieves — the other 85% are read and discarded. Controlled GEO benchmark testing found that adding statistics to a page lifted its visibility in AI answers by roughly 31%, and adding direct quotations by roughly 41%. Those are the two largest measured levers in the literature, and both describe the same thing: give the model a sentence worth lifting.\n\nFor a small immigration practice, this is better news than it sounds.\n\n## Ranking is no longer the gate\n\nThe old objection to any visibility conversation was that a four-attorney firm cannot outrank Boundless, Nolo, or a national firm with a content team. In AI answers, that constraint has largely dissolved.\n\nAhrefs found that only about 10% of URLs cited by ChatGPT sit in Google's top 10 results. seoClarity found that 25% of top-cited URLs have *zero* Google organic visibility at all — pages that never won a search result are winning citations. And Profound's analysis of roughly 730,000 conversations found the top 10 domains account for just 12% of all citations. There is no oligopoly to break into. The long tail is where most citations live.\n\nWhat replaced ranking as the gate is quotability. A model retrieving twenty pages on cap-exempt H-1B petitions needs one that contains a claim it can attribute. Nineteen of those pages say the same thing in different words. The twentieth says: *\"Across 214 cap-exempt petitions we filed for nonprofit research employers between January 2024 and March 2026, 71% cleared without an RFE.\"* That is the sentence that gets carried into the answer, with your firm's name attached to it.\n\n## Your practice already generates the data\n\nThe instinct is to assume original research means a survey team and a budget. It doesn't. It means counting something you already do and publishing the count with a date on it.\n\nThree examples that any firm with a case management system can produce in an afternoon:\n\n**Outcome rates from your own docket.** How many of your last 50 RFE responses were approved? What was your average time from filing to decision for adjustment of status cases in your service center last year? These are numbers no explainer page can produce, because they require having done the work.\n\n**A fee benchmark for your market.** What does a family petition actually cost in your city, across the firms a client would realistically call? Publish the range, name the sample, date it. Prospective clients search this constantly, and almost nobody publishes a defensible figure.\n\n**What your intake actually tells you.** Across your last 100 consultations, what did people ask about first? What did they get wrong about priority dates or work authorization? A counted answer to that question is more useful — and far more citable — than a general anxiety-management post.\n\nNone of these require you to be a researcher. They require you to be a practitioner who writes down what the practice already knows.\n\n## Where the number goes matters as much as the number\n\nZyppy's positional analysis found that 44.2% of ChatGPT's citations come from the first 30% of a page, 31.1% from the middle, and 24.7% from the final third. A finding buried in your conclusion is worth roughly half a finding stated in your opening.\n\nSo the structural rules are unglamorous and specific. Put the figure in the first two sentences. Attach a date and a sample size — \"across 214 petitions filed between January 2024 and March 2026\" is retrievable in a way that \"in our experience\" is not. Write one self-contained sentence that carries the claim without needing the paragraph around it, because that is the unit the model actually extracts. Then explain.\n\nThe same research found pages with FAQ schema and inline citations are weighted meaningfully higher in source selection. That is a half-hour task for whoever maintains your site, and it compounds across every page you have already published.\n\n## What to do this week\n\n1. **Pick one number you can defend.** Pull it from your case management system, your intake log, or your billing records. Outcome rate, timeline, fee range, or intake pattern — one is enough to start.\n2. **Establish the denominator before you publish.** \"71% of 214 petitions\" is citable. \"Most of our petitions\" is not. If the sample is small, say so; a stated n=40 is more credible than an unstated one.\n3. **Write a 600-word page around it, figure first.** Lead sentence carries the number, the date range, and the sample. The rest of the page explains method and what it means for the reader.\n4. **Confirm your site is fetchable.** Allow `OAI-SearchBot` in robots.txt — OpenAI's publisher documentation names this as the single official visibility lever, and Cloudflare has blocked AI crawlers by default since July 2025. Server-render the page; crawlers largely do not execute JavaScript.\n5. **Add FAQ schema and inline source links.** Low effort, measurable weighting effect.\n6. **Re-measure in 30 days.** Citation mixes shift fast — Reddit's share of ChatGPT responses swung from roughly 60% to 10% inside a few weeks in late 2025. Treat any snapshot, including this one, as perishable.\n\n## The wider shift\n\nFor twenty years, legal marketing rewarded whoever explained the law most thoroughly. That produced an enormous volume of nearly identical content, and AI assistants now treat that volume as interchangeable — because it is. The scarce thing is no longer explanation. It is evidence.\n\nThat inverts the usual advantage. A national content operation can out-publish you on explainer pages forever. It cannot publish your docket. The 214 petitions you filed, the 100 consultations you took, the fee range in your city — those exist in exactly one place, and it is your firm.\n\nPublish one of them, with a date and a denominator, and you stop competing to be the tenth restatement of the law. You become the source the answer names.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See where your firm stands: get your AI Visibility Score at CLIENTORY.ORG**",
    author: "Yanyan Li",
    date: "2026-08-13",
    tags: ["Content & SEO", "AI Visibility", "ChatGPT"],
  },
  {
    slug: "five-schema-types-decide-whether-ai-can-actually",
    title: "Five Schema Types Decide Whether AI Can Actually Read Your Firm",
    excerpt: "A run of 2026 analyses on structured data and AI search converged on a finding that should reshape how immigration firms think about their websites: pages with complete,...",
    content: "A run of 2026 analyses on structured data and AI search converged on a finding that should reshape how immigration firms think about their websites: pages with complete, well-typed JSON-LD schema are markedly likelier to get cited by AI assistants than pages without it. Not because schema is a ranking trick, but because of how retrieval actually works. When an assistant decides whether to quote your page in an answer about H-1B RFEs or adjustment of status, it isn't reading your prose the way a prospective client does. It's parsing machine-readable signals about what your page is, who stands behind it, and whether it can be trusted. Schema is that layer. A firm site missing it is asking the engine to guess — and engines prefer to cite pages they don't have to guess about.\n\nThe good news, and the reason this is worth an afternoon of your week, is that schema is a mostly one-time technical fix. Unlike content, which demands ongoing production, structured data is something you set up once, validate, and largely leave alone. Five types carry most of the weight for an immigration practice.\n\n## What Schema Actually Does for Retrieval\n\nStructured data is a block of code — usually JSON-LD — that sits in your page's source and describes the page in a vocabulary machines understand. It says, in effect, \"this is a legal service, provided by this named attorney, at this address, answering these questions, with these reviews.\" A human reader infers all of that from context. An AI assistant, working at scale across millions of pages, leans on the explicit declaration. The 2026 schema guidance is blunt about the shift: structured data has moved from a \"nice-to-have for rich snippets\" to a core input for whether generative engines trust and surface a page at all.\n\nFor immigration firms the stakes are sharper than for most businesses, because so much of the client journey now starts inside an assistant. Someone asks \"how do I respond to an RFE on my H-1B?\" and reads one synthesized answer. Whether your firm is part of that answer depends heavily on whether the engine could confidently identify your page as an authoritative legal source. Miss the schema, and you've left that identification to chance.\n\n## The Five Types That Matter\n\nThe first is **LegalService** — often paired with **LocalBusiness** or the **Attorney** type. This is the anchor that tells an engine you are a law firm providing legal services, names your practice areas, and ties them to a real business with a phone number and a URL. Without it, your homepage is a generic web page that happens to mention immigration.\n\nSecond is **Attorney**, a subtype of Person. AI is more inclined to name a firm when a credentialed human is bound to the work — a named principal with a job title, bar admissions, and areas of expertise, linked back to the firm entity. This is also where E-E-A-T and machine trust overlap: the engine wants to see a real, accountable person behind legal guidance.\n\nThird, and highest-leverage for immigration practices, is **FAQPage**. This schema packages a question and its answer in a structure assistants lift from directly. Clients ask procedural questions constantly, and marked-up Q&A — phrased the way a client would actually ask, answered with a specific timeline or form number — is precisely the raw material an engine assembles into a response.\n\nFourth is **Review** and **AggregateRating**, which expose your client reputation in machine-readable form so the engine can weigh credibility. The caution here is real: mark up only reviews you can substantiate. Fabricated ratings are penalized by platforms and erode the trust the schema was meant to build.\n\nFifth is **LocalBusiness** with a consistent address and service area. Immigration clients search geographically — \"asylum lawyer near me,\" \"immigration attorney in Houston\" — and structured NAP data (name, address, phone) plus an `areaServed` field lets the engine match you to place-based questions.\n\n## Well-Typed Beats Merely Present\n\nA recurring theme across the 2026 analyses is that having schema isn't enough — it has to be complete and correct. A block with a syntax error, a wrong type, or a mismatched entity is invisible to the engine or, worse, misleading. The most common failure for law firms isn't absence; it's inconsistency. Two different spellings of the firm name across pages, an address in the schema that doesn't match the Google Business Profile, a rating that points nowhere. Engines reconcile these signals into a single entity, and every contradiction dilutes the confidence they can place in you. Well-typed, validated, consistent schema is what earns the citation.\n\n## What to Do This Week\n\nYou don't need a developer on retainer to fix this. You need one focused pass.\n\n1. Open your homepage source and search for `application/ld+json`. Note which of the five types are present and which are missing.\n2. Run the page through a free validator — Google's Rich Results Test or the Schema.org validator — and write down every error. A present-but-broken block counts as missing.\n3. Standardize the entity. Pick one exact firm name, one address, one phone number, and make the schema match your Google Business Profile and directory listings character for character.\n4. Add FAQPage markup to your three most-asked consultation questions first. It's the fastest route to being quoted and the easiest change to hand off.\n5. Bundle the marked-up list and give it to whoever manages your site. Because these are one-time technical changes, most firms can ship the entire set in a single afternoon.\n\nIf you want a structured way to run the pass, we built a companion worksheet — a schema audit that scores each of the five types and tells you which to fix first.\n\n## The Bigger Picture\n\nStructured data used to be a fine-print concern for the SEO-minded. In an AI-mediated search world it has become something closer to your firm's identity document — the record the engine reads to decide who you are and whether to vouch for you. For immigration firms competing to be the name an assistant surfaces to an anxious family, that record can't be left blank or half-filled. The firms that will be read, quoted, and remembered are the ones that told the machine exactly what they are before it had to guess.\n\nClientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients. **See which schema your site is missing — book a free visibility review at CLIENTORY.ORG.**",
    author: "Yanyan Li",
    date: "2026-08-12",
    tags: ["AI Visibility", "Content & SEO"],
  },
  {
    slug: "the-bing-back-door-into-chatgpt-why-your",
    title: "The Bing Back Door Into ChatGPT: Why Your Firm's Microsoft Listing Now Matters",
    excerpt: "For the last two years, most immigration firms have poured their attention into one place: Google.",
    content: "For the last two years, most immigration firms have poured their attention into one place: Google. Google Business Profile, Google reviews, Google Maps. That instinct made sense when a Google search was the front door to your practice. But the front door has moved. When a prospective client opens ChatGPT and types \"best H-1B attorney near me\" or \"immigration lawyer who handles asylum in Houston,\" the answer that comes back is not built on Google's index. In many cases, it is built on Bing's. And most firms have never claimed their Bing listing at all.\n\nThis is not a small technicality. Microsoft's Copilot runs directly on Bing's index, and OpenAI's ChatGPT search leans heavily on Bing for its live web retrieval. That means the same Microsoft-owned index quietly feeds two of the largest AI assistants your future clients are using right now. If your firm is invisible to Bing, you are invisible on a front that your competitors — the ones still fighting over Google — have not even noticed exists.\n\n## Two AI Assistants, One Index\n\nHere is the part that surprises most managing partners. ChatGPT does not crawl the open web from scratch every time someone asks it a question. When it needs current, local information — the kind a client relies on to pick a firm — it reaches for a search index, and Bing has been the backbone of that retrieval. Copilot, built into Windows, Edge, and Microsoft 365, is Bing all the way down. So a single listing, correctly claimed and completed, can influence how you show up in two distinct AI products at once.\n\nCompare that to the effort firms spend on Google. Attorneys will refine their Google Business Profile categories, chase client reviews, and keep hours updated to the minute — all worthwhile. Yet the same firms have a blank or unclaimed Bing Places profile, which means the index behind ChatGPT and Copilot has nothing authoritative to draw on when someone asks for an immigration lawyer in their city. The asymmetry is the opportunity.\n\n## Why Small Firms Skip Bing\n\nThe reasons are understandable. Bing's consumer search share is smaller than Google's, so for years it felt safe to ignore. Attorneys are stretched thin, and adding another profile to maintain sounds like busywork. And Microsoft has done a poor job telling small practices that their listing now powers AI answers, not just a secondary search engine.\n\nBut the calculus has changed. The value of a Bing Places listing is no longer measured by how many people run a classic Bing search. It is measured by how many AI assistants borrow that index to answer a question. When a family in the middle of a removal defense case asks Copilot for help finding counsel, or a worker facing an RFE on their H-1B asks ChatGPT which firms handle their situation, the AI is only as good as the structured local data it can find. An unclaimed listing is a missed answer.\n\n## The Signal Google Cannot Give You\n\nThere is a second reason to claim Bing Places this quarter, and it is one Google does not currently match for AI visibility. Microsoft has been rolling out an AI Performance view inside its webmaster and business tools that shows which queries in AI experiences surfaced your site — the questions people actually asked that led an assistant to cite or reference you. For a practice trying to understand how it is being AI-referred, that is a rare, concrete signal in a channel that is otherwise a black box.\n\nMost firms today cannot answer a basic question: when ChatGPT or Copilot recommends an immigration attorney, does it ever mention us, and for which questions? Bing's tooling is the closest thing to a straight answer. It turns AI visibility from a guessing game into something you can actually read and act on — which topics you already win, and which consultations you are quietly losing to a competitor the assistant happened to know about.\n\n## Claim Your Second Front This Week\n\nYou can close most of this gap in a single focused afternoon. Here is the sequence for a small firm:\n\n1. **Create or sign in to a Microsoft account** for the firm — use a shared practice email, not a personal one, so the listing survives staff changes.\n2. **Claim your listing at Bing Places for Business.** Search for your firm first; Bing often has an unclaimed stub pulled from other directories that you can take ownership of rather than starting fresh.\n3. **Complete every field.** Practice name exactly as it appears everywhere else, address, phone, hours, and specific categories — immigration attorney, law firm — plus a description that names your real practice areas: family petitions, asylum, naturalization, removal defense, consular processing.\n4. **Confirm the firm's website is indexed on Bing.** Add and verify the site in Bing Webmaster Tools, submit your sitemap, and check that your key pages actually appear when you search them on Bing. If Bing cannot see your pages, neither can the assistants drawing on its index.\n5. **Turn on the AI Performance report** in Bing Webmaster Tools and note which queries already surface your firm. Revisit it monthly — it is the scoreboard for this channel.\n6. **Keep the two listings in sync.** Whatever you update on Google — new hours, a new office, a corrected phone number — mirror on Bing the same day. Inconsistent details are exactly what makes an assistant hesitate to recommend you.\n\nNone of these steps requires a marketing budget or a developer. They require an hour and the decision to stop treating Bing as an afterthought.\n\n## The Front No One Is Defending\n\nThe firms that win the next few years of client acquisition will not be the ones who optimized Google the hardest. They will be the ones who noticed, early, that the map of where clients find attorneys was being redrawn — and that a Microsoft account had quietly become one of the fastest routes into ChatGPT's answers. Right now that route is wide open, because almost no immigration firm is defending it. Claiming your Bing listing is not about chasing a smaller search engine. It is about showing up where families in urgent situations are already asking for help.\n\nClientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.\n\n**[See Your AI Visibility Score →](https://clientory.org)**",
    author: "Yanyan Li",
    date: "2026-08-11",
    tags: ["Local & Directories", "AI Search Engines", "Copilot", "ChatGPT", "Bing"],
  },
  {
    slug: "the-ai-engine-your-clients-use-is-splintering",
    title: "The AI Engine Your Clients Use Is Splintering — And Optimizing for ChatGPT Alone No Longer Covers It",
    excerpt: "Search Engine Land's H1 2026 halftime report landed with a number every immigration firm should sit up for: ChatGPT's share of AI search usage fell from 78% to 56% in a single year.",
    content: "Search Engine Land's H1 2026 halftime report landed with a number every immigration firm should sit up for: ChatGPT's share of AI search usage fell from 78% to 56% in a single year. In the same window, Gemini roughly doubled and Claude grew about fivefold. The headline isn't that ChatGPT is fading — it still leads. The headline is that the place your future clients ask \"who's the best asylum attorney near me?\" is no longer one place. It's fracturing across engines, and each one answers with a different set of firms.\n\nFor a practice that spent the last 18 months getting itself cited in ChatGPT, that's an uncomfortable realization. Being visible in the engine that used to hold nearly four out of five AI conversations felt like covering the market. Today it covers a little over half of it — and a shrinking half at that.\n\n## What The Halftime Data Actually Shows\n\nThe pattern in the H1 2026 data isn't consolidation. It's dispersion. Usage is spreading outward as Gemini rides deeper integration into Google's ecosystem and AI Mode, and as Claude picks up users who prefer its longer, more careful answers — exactly the register someone weighs when they're deciding who to trust with an immigration case. Position Digital's AI search statistics point the same direction: the assistant landscape is becoming multi-engine, and user preference is splitting by task and by temperament, not converging on a single winner.\n\nThe more consequential finding sits underneath the usage numbers. The overwhelming majority of AI citations appear on just one engine. When a firm gets named as a recommended immigration attorney, that citation tends to live in one assistant and not the others. Practically, that means your visibility in ChatGPT tells you almost nothing about whether Gemini or Claude are naming you. They draw on different sources, weight them differently, and surface different firms for the same question.\n\n## Why This Hits Immigration Practices Harder\n\nImmigration clients search under pressure. Someone facing an RFE with a deadline, a family racing a priority-date window, a worker whose H-1B status is in question — they open whatever assistant is already on their phone and ask in plain language. That default assistant is increasingly not ChatGPT. It might be Gemini because it's baked into their Android device and Google account. It might be Claude because a colleague recommended it. It might be Google's AI Mode sitting on top of the search they'd have run anyway.\n\nEvery one of those clients is real, and every one of them is qualified. A firm cited only in ChatGPT is now invisible to the fast-growing share asking everywhere else. You don't feel it as a rejection — you feel it as silence, as a consultation calendar that's quieter than your reputation says it should be. The inquiries aren't going to a better firm. They're going to a firm the client's particular engine happened to name.\n\n## One Citation Is Not Coverage\n\nThe instinct is to assume that if you show up well in one assistant, you probably show up well in the others. The citation data says the opposite. Appearing in ChatGPT and appearing in Gemini are close to independent events. A strong presence in one is not evidence of presence in the next.\n\nThis is why a single spot-check is misleading. An attorney who opens ChatGPT, types \"best immigration lawyer in Houston,\" sees the firm named, and concludes the AI-referral problem is handled has really only confirmed one engine on one day for one phrasing. The question that matters for the practice is the full matrix: which engines name you, for which practice areas, in which cities, and how that's moving month over month.\n\n## Check Your Visibility Across Engines This Week\n\nYou can get a real read on this in an afternoon. Here's a sequence a small firm can run without any special tooling:\n\n1. **List your money questions.** Write down the 8–10 questions a prospective client would actually ask — \"immigration lawyer near [your city],\" \"best asylum attorney [city],\" \"H-1B lawyer for [industry],\" \"removal defense attorney [city].\" Use client language, not legal shorthand.\n\n2. **Run each question in three engines.** Ask the same question in ChatGPT, Gemini (and Google's AI Mode), and Claude. Log whether your firm is named, and which competitors are.\n\n3. **Score each engine separately.** Don't average. Give each assistant its own column. You're looking for the gaps — the engine where competitors appear and you don't.\n\n4. **Read the sources.** When an assistant names a firm, notice what it's citing: directory profiles, the firm's own site, bar listings, review platforms, published articles. The sources feeding one engine often differ from another, which is your clue for where to strengthen your footprint.\n\n5. **Fix the widest gap first.** If you're solid in ChatGPT but absent in Gemini, your work isn't more ChatGPT optimization — it's the citations and sources Gemini leans on. Prioritize the engine where you're most invisible to the most clients.\n\n6. **Recheck in 30 days.** Because these results shift, a one-time audit ages fast. Put a monthly recurring block on the calendar and watch the direction of travel, not just the snapshot.\n\n## The Bigger Picture\n\nThe single-engine era of AI search is closing. For the last stretch, \"are we visible in AI?\" was really shorthand for \"are we visible in ChatGPT?\" — and that shortcut worked because one engine held most of the room. It doesn't anymore, and the H1 2026 data suggests the fragmentation accelerates from here, not reverses. The firms that keep pace will be the ones that stop treating AI visibility as a single score and start treating it as a portfolio — measured per engine, per practice area, per market, and watched over time.\n\nYour reputation with clients was never built in one place. Your visibility to the next generation of clients can't be either.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See how your firm shows up across ChatGPT, Gemini, and Claude — [check your AI visibility score with Clientory](https://clientory.org).**",
    author: "Yanyan Li",
    date: "2026-08-06",
    tags: ["AI Search Engines", "AI Visibility", "ChatGPT", "Gemini", "Claude"],
    sources: [
      {
        label: "Search Engine Land: AI halftime report — H1 2026",
        url: "https://searchengineland.com/ai-halftime-report-h1-2026-483912",
      },
    ],
  },
  {
    slug: "the-ghost-citation-problem-when-ai-recommends-your",
    title: "The Ghost Citation Problem: When AI Recommends Your Firm Without Saying Your Name",
    excerpt: "A study published in late July put a number on something immigration attorneys have felt for months without being able to prove it.",
    content: "A study published in late July put a number on something immigration attorneys have felt for months without being able to prove it. Analyzing AI answers across the major assistants, researchers found that roughly 40% of the citations AI hands out are \"ghost\" citations — the engine links to your page as its source, but never says your firm's name in the answer the reader actually sees. On Perplexity, the ghost rate hit 52%. Put plainly: you can be the authority an AI is leaning on to recommend an immigration attorney, and still be invisible to the family reading the answer.\n\nThat gap matters more in immigration than in almost any other practice area. A prospective client asking ChatGPT \"how do I respond to an RFE on my H-1B?\" is not browsing ten blue links. They read one synthesized answer, absorb the guidance, and — if a name is attached to it — remember that name when they decide who to call. When your content powers the answer but your name is stripped out, you've done the work of earning the client's trust and handed the introduction to no one.\n\n## What a Ghost Citation Actually Is\n\nAI assistants do two separate things when they use your content. They *cite* it — a link or footnote pointing back to your page — and they *mention* it — naming your firm inside the visible text. Attorneys tend to assume the two travel together. They don't. The July research found that citations and named mentions occurred together in only about one in eight appearances. The rest of the time, one happened without the other, and most often it was the citation showing up alone: your URL in the source list, your name nowhere in the sentence a client reads.\n\nFor a firm, that's the worst of both worlds. You've produced content strong enough for a model to treat it as ground truth on adjustment of status or consular processing. But the reader who acts on that answer never learns which firm stood behind it. The click-through that used to be your reward for ranking well is now optional, and increasingly skipped — the reader got what they needed inside the answer.\n\n## Why It Happens to Good Content\n\nThe instinct is to assume ghost citations are a penalty for thin pages. The opposite is often true. Comprehensive, well-structured explainer content is exactly what models pull from to construct an answer — and when a model paraphrases a clear explanation, it frequently keeps the *fact* and drops the *attribution*. Your \"H-1B RFE response timeline\" guide gets absorbed into the answer precisely because it's good, and the better the model's paraphrase, the less it needs to quote you by name.\n\nTwo patterns make it worse for immigration firms specifically. First, a lot of firm content is written in the third person about the law rather than about the firm — \"USCIS typically issues an RFE within...\" — so there's no natural place for the model to anchor your name to the claim. Second, firm names in this space are often long and formal (\"The Law Offices of...\") and don't read as a natural entity the way a product brand does, so models are less inclined to surface them in prose. The claim survives; the firm doesn't.\n\n## The Fix Is Structural, Not More Content\n\nThe answer is not to publish more. It's to structure what you publish so your name travels with the specific claim it gets cited for. That means writing so the firm is grammatically attached to the assertion an AI is likely to lift — \"At [Firm], we respond to H-1B RFEs within the 87-day window by...\" rather than a disembodied statement of the rule. It means making sure the entity the model recognizes — your firm's name, consistent across your site, your profiles, and your author bylines — is the one attached to your most citable claims.\n\nThis is where a named-mention gap is measurable. You can look at where AI already cites your firm and check whether your name comes along for the ride. Where it doesn't, the edit is usually small and specific: bind the claim to the firm, tighten the entity signals, and give the model a reason to name you, not just link you.\n\n## What to Do This Week\n\nStart narrow, because the fix compounds. A firm doesn't need to overhaul its site — it needs to find the two or three pages doing the most citation work and make sure the name rides along.\n\n1. Pick your five highest-traffic or highest-intent pages — the RFE guide, the H-1B timeline explainer, the green-card-through-marriage walkthrough — the ones most likely to be feeding AI answers.\n2. On each, read your own key claims out loud and ask: is my firm's name in the same sentence, or nearby? If the claim floats free of the firm, rewrite it so the two are bound together.\n3. Standardize the entity. Use one exact firm name across your site, your Google Business Profile, your directory listings, and your author bios — models reconcile these into a single entity, and inconsistency dilutes the signal.\n4. Add a first-person authority line to each cornerstone page — who at the firm handles this work, and a specific, verifiable detail (years practicing, case types, jurisdiction) a model can attach to the recommendation.\n5. Re-check in a few weeks. Ask the assistants the questions your clients ask and note whether your name now appears in the answer, not just the source list.\n\n## The Bigger Shift\n\nGhost citations are a preview of where AI search is heading: the reader's attention now lives inside the answer, not on the page it came from. For immigration firms, that raises the stakes on a single question — when an assistant recommends someone for the work you do, is it your name in the sentence? Being the source is no longer enough. The firm that earns the *named* mention is the one the family remembers when they finally pick up the phone.\n\nClientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients. **See where AI cites you without naming you — book a free visibility review at CLIENTORY.ORG.**",
    author: "Yanyan Li",
    date: "2026-08-05",
    tags: ["AI Visibility", "AI Search Engines"],
    sources: [
      {
        label: "Search Engine Land: Ghost citations — cited content without a named brand",
        url: "https://searchengineland.com/ghost-citation-problem-ai-483794",
      },
    ],
  },
  {
    slug: "googles-ai-now-quotes-one-sentence-not-your",
    title: "Google's AI Now Quotes One Sentence, Not Your Whole Page — Write the Sentence It Lifts",
    excerpt: "The largest look yet at how Google's AI Mode decides what to cite just landed, and it should change how every immigration firm thinks about its website.",
    content: "The largest look yet at how Google's AI Mode decides what to cite just landed, and it should change how every immigration firm thinks about its website. Researchers analyzed 15.7 million AI Mode citations across 148 industries over the course of a year, and the headline finding is deceptively technical: 47.7% of those citations were not ordinary links to a page. They were scroll-to-text highlights — URLs carrying a text-fragment directive that ends in `#:~:text=…` and drops the reader onto one specific, purple-highlighted passage. On average, Google was quoting roughly 117 words of a page, not crediting the page as a whole. Nearly half the time the assistant recommends your firm, it is because of a single passage it could lift cleanly and stand behind. The unit of visibility is no longer the page. It is the sentence.\n\nFor a small immigration practice, that distinction is not academic. It changes where the effort goes. A firm can have a thorough, well-organized H-1B page and still lose the citation to a competitor whose page contains one tighter, more quotable sentence answering the exact question a worried client typed. The good news is that writing liftable passages is a skill any attorney already has — it is how you write the first line of a client email or the answer you give in a consultation before you explain the nuance. This is that instinct, applied to your website on purpose.\n\n## Why The Passage Beat The Page\n\nGoogle's AI Mode works at the passage level, and the data makes that concrete. When the model builds an answer about, say, whether someone can travel while an adjustment of status application is pending, it is not summarizing your whole page. It is hunting for a self-contained chunk — a sentence or short paragraph — that answers the question outright, then linking directly to that chunk so the reader lands on it. The 47.7% scroll-to-text share means the assistant is telling users, in effect, \"here is the exact spot on this firm's site that answers you.\"\n\nThat has a second-order consequence the study also surfaced: recycled passages come disproportionately from pages that already rank at or near the top. Structure gets your passage extracted the first time; authority gets it re-extracted again and again for related questions. The passage and the page are not competing strategies. A quotable sentence buried on a weak, thin page rarely gets pulled. A quotable sentence on an authoritative practice-area page gets pulled repeatedly, across dozens of phrasings of the same underlying concern.\n\n## What A Liftable Passage Looks Like\n\nThe pattern that wins is boringly consistent. Answer the question in the first sentence, plainly and completely, then support it with a 75-to-150-word paragraph that adds the nuance. Do not make the reader — or the model — scroll through three paragraphs of context to reach the answer. An immigration example: instead of opening a section with \"There are many factors that determine whether you can renew your green card while abroad,\" open with \"You can file Form I-90 to renew a green card from outside the United States, but you generally must return to a U.S. address to receive the new card.\" The first version makes the model keep looking. The second is a complete, attributable answer it can highlight.\n\nQuestion-and-answer and how-to structures outperform narrative essays for exactly this reason. The study found that narrative pages tend to get cited once, while structured answers get recycled. A page that walks through \"What is an RFE and how long do I have to respond?\" as a discrete, headed question — with the deadline stated in the first line — is built to be quoted. A flowing essay that mentions the same 87-day response window in the middle of a paragraph about USCIS processing is not. Immigration questions are unusually well-suited to this format because clients ask them as questions: Can I work while my asylum case is pending? What happens if I miss my priority date? Does a DACA renewal reset my work authorization? Each of those deserves its own headed passage with the answer stated first.\n\n## Turn Your Site Into Quotable Answers This Week\n\nYou do not need to rebuild your website to act on this. You need to find your highest-traffic practice-area questions and rewrite the opening line of each answer so it stands alone.\n\nFirst, list the ten questions clients actually ask you most in consultations — the real ones, in their words, not marketing headlines. Second, for each question, make sure it appears on your site as an explicit heading phrased the way a person would ask it. Third, rewrite the sentence immediately under that heading so it answers the question completely on its own, without depending on the sentence before or after it — a stranger should be able to read that one line and get a correct, useful answer. Fourth, follow each opening line with a 75-to-150-word paragraph of real substance: the exception, the deadline, the form number, the agency. Fifth, concentrate this work on your two or three strongest, most-linked pages first, because authority is what gets a good passage re-extracted rather than cited once and forgotten.\n\nA useful test as you edit: read each opening sentence out loud with no context. If it makes sense and answers the question by itself, it is liftable. If it needs the sentence before it to make sense, the model cannot cleanly quote it, and neither can a client skimming in a hurry.\n\n## The Bigger Shift\n\nFor a decade, being found meant ranking a page. The question was whether your URL showed up. That question is quietly being replaced by a sharper one: does your site contain the exact sentence the assistant needs to answer this person's question? Nearly half of AI Mode's citations now point at a single highlighted passage, which means the firms that win visibility are the ones writing in extractable, self-contained answers — not the ones with the longest pages. Immigration attorneys have an edge here that most industries lack, because the work already trains you to give a clear answer first and the caveats second. The task is simply to write your website the way you talk to a frightened client across the desk: the answer, plainly, in the first sentence.\n\nClientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients. **See how your firm shows up in AI search — [book a free demo](https://clientory.org).**",
    author: "Yanyan Li",
    date: "2026-08-04",
    tags: ["AI Search Engines", "Content & SEO", "Google AI Mode"],
    sources: [
      {
        label: "Search Engine Land: What 15.7 million AI Mode citations reveal",
        url: "https://searchengineland.com/what-15-7-million-ai-mode-citations-reveal-about-getting-quoted-by-google-483393",
      },
    ],
  },
  {
    slug: "three-shifts-in-ai-search-this-week-and",
    title: "Three Shifts in AI Search This Week — And the One Move Each Asks of Your Firm",
    excerpt: "Three changes in AI search are reshaping how immigration clients find law firms—and each points to one practical visibility task.",
    content: "This was not a quiet week in AI search. Three distinct developments landed, and each one changes how a family finds an immigration attorney before that family ever reaches your intake line. Google made its Preferred Sources feature global and pushed it into AI Overviews. A new study revealed that self-promotional \"best of\" pages are quietly recommending competitors instead of the firm that published them. And the share of people who ask an AI assistant to recommend a local business crossed 45%, up from 6% a year ago. Taken together they point at the same reality: the assistant now assembles the shortlist, and it does so from surfaces and signals you populate but do not fully control. Here is what each shift is, and the single move it asks of a small firm.\n\n## Shift One: Clients Can Now Name You a Preferred Source\n\nOn April 30, Google expanded Preferred Sources to every language it supports, making it a global signal rather than a US-and-India experiment. Then on May 27 it did the thing that changes the strategic calculus for a law firm: it announced that Preferred Sources would extend into AI Overviews and AI Mode, with the rollout beginning in June. Users worldwide have already saved more than 345,000 favorite sources, and Google reports that readers are roughly twice as likely to click through to a site once they've marked it as preferred.\n\nFor an immigration practice, this is the first time a satisfied client can actively tell the search engine — and now the AI layer on top of it — that they want to see more of your firm. It converts goodwill into a durable visibility signal. But the feature only helps a firm that is claimable, recognizable, and actually publishing something worth seeing more of. A static site with no recent content gives a client nothing meaningful to prefer.\n\n**The move:** Tell your past clients and referral partners that they can mark your firm as a Preferred Source, and make sure you're publishing on a cadence — client alerts, practice-area updates, answers to the questions people actually ask — so that \"more from this firm\" delivers something useful.\n\n## Shift Two: Your \"Best Of\" Page May Be Feeding Your Rivals\n\nThe most counterintuitive finding of the week came from a study of 100 \"best [category]\" queries in Google's AI Overviews, checked repeatedly between April and June. When the AI Overview cited a brand's own self-ranking listicle — the \"Top 10 firms in our space\" page a company writes about itself — it went on to recommend a competitor named inside that list 69% of the time. Across the queries studied, self-ranked listicles were cited hundreds of times, and in the majority of those citations the model pulled a rival's name out of the very page built to promote the author.\n\nThe mechanism is simple once you see it. An assistant treats a listicle as a menu, not an endorsement. If your \"Best Immigration Firms in [City]\" page names five competitors alongside your own firm to look objective, you have handed the model five alternatives to recommend instead of you. The self-promotional list, long a staple of agency content strategies, has become a liability.\n\n**The move:** Audit your site for any page that ranks or lists firms and names practices other than your own, and stop relying on third-party \"best of\" listicles that place you beside rivals. Replace superlatives with specific, verifiable claims — case types, years practicing, outcomes — the kind of evidence an assistant can actually attribute to you.\n\n## Shift Three: Nearly Half of Local Searches Now Run Through AI\n\nThe third number reframes the stakes for the first two. Nearly half of people — 45%, up from 6% a year ago — now ask an AI assistant to help find or choose a local business. For immigration work, that's a family typing \"H-1B attorney near me\" or \"green card lawyer in [city]\" into ChatGPT, Copilot, or Google's AI Mode instead of scrolling a page of links. And the assistant doesn't answer from your website. It assembles a recommendation from your map profile, your directory and review listings, and Bing Places — the local surfaces most firms have never audited.\n\nBing Places is the clearest blind spot: Copilot leans on it, and almost no immigration firm has claimed the listing, so an auto-generated profile with a stale category and an old address answers on the firm's behalf. When your name, address, phone, and practice areas conflict across surfaces, the model splits your reputation across records it never merges.\n\n**The move:** Confirm your map profile's primary category is \"Immigration attorney\" with real services named, claim your Bing Places listing, and reconcile your firm name, address, phone, and practice areas so every surface tells one consistent story.\n\n## Reading the Week as One Trend\n\nIt's tempting to treat these as three unrelated headlines. They are one trend. In each case, a layer of AI now stands between the client and your firm, deciding what to surface based on inputs you provide indirectly — a client's preference signal, the pages you publish, the listings you maintain. The firm that treats its website as the whole of its online presence is watching the last thing AI reads, not the first. The firm that manages the surrounding signals — being preferable, being consistent, and not accidentally advertising its competitors — is the one the assistant names when the next family asks for help.\n\nNone of this requires an agency or a new budget line. It requires an hour, a clear-eyed audit of where you stand on each shift, and the discipline to fix the weakest one first. To make that hour concrete, we built a consolidated readiness audit that walks through all three shifts, scores your firm on each, and ends with a single prioritized action for the week.\n\nClientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients. **See how your firm shows up across every AI surface — [get your visibility score at APP.CLIENTORY.ORG](https://app.clientory.org).**",
    author: "Yanyan Li",
    date: "2026-07-31",
    tags: ["AI Search Engines", "AI Visibility", "Google AI Mode", "Bing"],
  },
  {
    slug: "the-best-immigration-lawyer-page-that-recommends-your",
    title: "The \"Best Immigration Lawyer\" Page That Recommends Your Competitor",
    excerpt: "A study making the rounds this month should stop every managing partner who has ever published a \"Best Immigration Lawyers in [Your City]\" page.",
    content: "A study making the rounds this month should stop every managing partner who has ever published a \"Best Immigration Lawyers in [Your City]\" page. Analyst Lily Ray ran 100 \"best software\" queries through Google's AI Overviews across three dates in the spring and found that self-promotional \"best of\" pages were cited 323 times — and in 224 of those cases, roughly 69%, the AI quoted the firm's own page while recommending a competitor named inside it. The page did the work. A rival got the client.\n\nIt is a software study, but the mechanism is not industry-specific, and immigration firms are unusually exposed to it. Prospective clients searching \"best H-1B attorney near me\" or \"who should I hire for my asylum case\" are increasingly asking an AI assistant, not scrolling a results page. If your firm has built a comparison or \"top firms\" page to capture that intent, you may be handing the recommendation to the exact competitors you listed to look comprehensive.\n\n## Why Citation Is Not Recommendation\n\nThe distinction the study exposes is the one most firms miss. Getting *cited* means the AI read your page and used it as a source. Getting *recommended* means the AI names your firm as the answer. Those are different outcomes, and a page can win the first while losing the second every time.\n\nAI assistants build a recommendation from the pool of sources that describe a firm the same way across the open web — third-party directories, bar association listings, press mentions, client reviews, and other people's comparison content. When your page says \"we're the best, and here are nine other firms for context,\" you have added those nine names to the AI's evidence pool. If any of them carries stronger third-party corroboration — more consistent mentions, a clearer category association, a deeper review profile — the model attributes the recommendation to them and treats your page as neutral reference material. You wrote the exhibit. Your competitor got the verdict.\n\n## What AI Actually Rewards\n\nThe pattern underneath the numbers is consistent: AI assistants recommend the names that *other people* describe clearly and repeatedly, not the names that describe themselves. A firm that appears across independent sources as \"the O-1 and EB-1 firm for researchers and physicians\" gets recommended for that work. A firm that simply asserts it is \"the leading immigration practice\" on its own page gives the model nothing external to confirm.\n\nThis is closer to how referrals have always worked in immigration practice than it looks. You do not win a removal-defense case because you told the client you were excellent; you win the consultation because three other people — a prior client, a community organization, a fellow attorney — described your work the same way. AI search has simply automated that corroboration check and made it the deciding factor.\n\n## The One Structural Change To Make First\n\nIf you do nothing else this month, change what your comparison and authority pages are built to prove.\n\nStop building pages that rank a field of firms with yours on top. Build pages that establish your firm as the definitive source on a specific, narrow slice of immigration work — and remove the roster of named competitors that lets the AI shop your own page against you. A page titled \"How EB-2 National Interest Waiver Eligibility Actually Works\" that demonstrates command of the standard, cites the real adjudication criteria, and reads as authored by a practitioner does more for your visibility than a \"Top 10 NIW Firms\" page will ever do, because it gives the AI a reason to attribute the expertise to you rather than a name buried in your list.\n\nDepth on a defined topic beats breadth across a ranked field. Every competitor you name on a \"best of\" page is a candidate the model can hand your citation to.\n\n## Restructure The Content This Week\n\nHere is a sequence a small firm can run without a marketing team:\n\n1. **Audit your \"best of\" and comparison pages.** Find any page that lists and ranks multiple firms, including yours. These are your highest-risk assets under AI search. Make a list.\n\n2. **Pick your defensible niche.** Choose the two or three practice areas where your firm has genuine depth — say, physician EB-2 NIW petitions, consular processing after a prior denial, or asylum for a specific regional population. Real specificity is what the AI can corroborate.\n\n3. **Rebuild one page as an authority explainer, not a ranking.** Take your weakest comparison page and rewrite it to teach the topic — eligibility standards, common RFE triggers, realistic timelines, the actual USCIS or DOL process — with your firm as the evident author. Remove the list of rival firms.\n\n4. **Feed the corroboration pool.** The AI recommends what independent sources confirm, so make sure the outside web describes you consistently: claim and complete your directory profiles, keep your practice-area language identical across your Google Business Profile, bar listings, and site, and pursue the client reviews and press that mention your specific niche by name.\n\n5. **Track whether you get named, not just found.** Ask the assistants the questions your clients ask — \"best immigration lawyer for an H-1B transfer in [city]\" — and note whether your firm is recommended or merely cited. That gap is the metric that now matters.\n\n## The Bigger Shift\n\nFor a decade, the growth play in legal marketing was to publish more pages, claim more superlatives, and rank for more terms. AI search quietly inverted that logic. The firms that win recommendations now are the ones the rest of the web already describes with precision — and self-promotional breadth actively works against them. For a small immigration practice, that is genuinely good news. You cannot out-publish a national firm, but you can be the clearest, best-corroborated answer to a narrow, urgent question a family is asking their AI assistant at 11pm. That is a race you can win.\n\nClientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients. **[See Your AI Visibility Score](https://app.clientory.org)**",
    author: "Yanyan Li",
    date: "2026-07-30",
    tags: ["AI Search Engines", "Law Firm Marketing"],
  },
  {
    slug: "half-of-local-searches-now-run-through-ai",
    title: "Half of Local Searches Now Run Through AI — And It Doesn't Read Your Website First",
    excerpt: "The number that should stop every managing partner this month comes from BrightLocal: the share of people who use AI to help find or choose a local business jumped from 6% a year...",
    content: "The number that should stop every managing partner this month comes from BrightLocal: the share of people who use AI to help find or choose a local business jumped from 6% a year ago to 45% today. In twelve months, asking an assistant to recommend a nearby firm went from a fringe behavior to something nearly half the market does. For an immigration practice, that means a family looking for an H-1B or asylum attorney is increasingly typing the question into ChatGPT, Copilot, or Google's AI Mode rather than scrolling a page of blue links. And here is the part most firms miss: when AI answers that question, it does not start with your website. It assembles a recommendation from the surfaces around your website — your map profile, your directory and review listings, and Bing Places — and only then, sometimes, reaches your site to confirm.\n\nThat reframes the whole problem. A firm can have a beautiful, complete homepage and still be invisible at the moment of recommendation, because the assistant made its shortlist from records the firm has never opened. Visibility is no longer one page you control. It is a set of surfaces you populate but don't own, and they only work in your favor when they agree.\n\n## The Map Profile Is the First Record AI Reads\n\nFor local-intent queries — \"immigration attorney near me,\" \"green card lawyer in [city]\" — the map profile is often the first structured record an assistant pulls. It is a clean, machine-readable summary of what your firm does, where, and for whom, and AI leans on it precisely because it is structured. The catch is that AI can only recommend from the fields you've actually filled in.\n\nA primary category set to \"Lawyer\" instead of \"Immigration attorney\" tells the model you're a general practice. A blank services section gives it nothing to match against a client asking about removal defense. A description that never says H-1B, asylum, or naturalization is a description the model can't connect to the words clients type. The profile is doing recommendation work every day, whether or not anyone at the firm has looked at it since the year it was created.\n\n## Bing Places Is the Surface Nobody Claimed\n\nCopilot — Microsoft's assistant, embedded across Windows, Edge, and Office — draws its local knowledge from Bing Places, not Google. And Bing Places is the listing almost no immigration firm has ever claimed. Microsoft often auto-generates a profile from whatever it scraped years ago, and that unverified record then answers on your behalf.\n\nThe result is a surface that can quietly contradict everything else: an old suite number, a category that no longer fits, a phone line that was disconnected two moves ago. When a prospect asks Copilot for an immigration attorney and the assistant reads a stale Bing profile, it either passes your firm over or recommends it with wrong information. Claiming and correcting that listing is often the single highest-return hour a firm can spend, precisely because the bar is so low — most competitors haven't done it either.\n\n## Directories and Reviews Are the Shortlist AI Trusts\n\nBeyond the map and Bing, assistants concentrate their trust in a short list of third-party platforms — legal directories like Avvo, Justia, FindLaw, and Martindale, plus review profiles and state-bar listings. These are the sources AI treats as independent confirmation that your firm is real, active, and practices what your site claims. You cannot add yourself to that trusted shortlist by publishing more blog posts. What you can do is make sure that where those platforms already describe your firm, the description is accurate, current, and consistent with everything else.\n\nA firm listed correctly across the directories — same name, same practice areas, same address, with recent reviews — is one an assistant can recommend with confidence. A firm with a half-built Avvo page, a directory entry naming a partner who left in 2022, and no review newer than last year is one the model will quietly skip in favor of the practice next door whose records line up.\n\n## Consistency Is the Multiplier\n\nThe reason all of this matters more than any single listing is that the surfaces reinforce one another when they agree and confuse the model when they conflict. AI is trying to decide whether three records describing \"Garcia Immigration Law,\" \"Garcia & Associates,\" and \"Law Office of Maria Garcia\" are one firm or three. A mismatched suite number, a maiden name on one profile, a different phone on another — each is a seam where the model loses confidence and splits your reputation across records it never merges. The firm that wins the recommendation is usually not the one with the fanciest site. It's the one whose name, address, phone, and practice areas read identically everywhere the assistant looks.\n\n## What to Check This Week\n\nThe point of multiple surfaces is that no single fix covers them, so here is the order to work through them:\n\n1. **Open your map profile and read it as an AI would.** Confirm the primary category is \"Immigration attorney,\" the services name real work, the description uses the words clients type, and the hours and phone are current. Fix the weakest field now.\n2. **Claim your Bing Places listing.** If you've never done it, this is likely your biggest blind spot. Verify the category, services, and NAP match your map profile exactly.\n3. **Audit your directory and review listings.** Check Avvo, Justia, FindLaw, Martindale, and your state-bar directory for accuracy, consistent practice areas, and a firm name that matches everywhere. Retire any entry naming a former partner or old address.\n4. **Reconcile every surface against the others.** Make your firm name, address, phone, practice areas, and service cities identical across the map profile, Bing, directories, and your site — so the model reads one firm, not three.\n\n## The Bigger Shift\n\nFor a decade, being found online collapsed into a single question: where does the firm rank? A jump from 6% to 45% in a single year makes clear the question has changed. Nearly half of prospective clients now let an assistant assemble a recommendation for them, and it builds that recommendation from a map profile, a Bing listing, a handful of trusted directories, and only then your website. A managing partner who watches only the website is watching the last surface AI reads, not the first.\n\nNone of this requires an agency or a new budget line. It requires knowing which surfaces AI reads before it recommends anyone, and making each one accurate and consistent. The firms that do will be the ones AI names to the next family searching for help.\n\nClientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients. **See how your firm shows up across every AI surface — [get your visibility score at APP.CLIENTORY.ORG](https://app.clientory.org).**",
    author: "Yanyan Li",
    date: "2026-07-29",
    tags: ["Local & Directories", "AI Search Engines", "Bing", "Copilot"],
  },
  {
    slug: "your-best-immigration-firms-page-is-handing-clients",
    title: "Your 'Best Immigration Firms' Page Is Handing Clients to the Competition",
    excerpt: "If your firm publishes a \"Top Immigration Attorneys in [Your City]\" page and ranks itself at the top, new research suggests you may be doing your rivals a favor.",
    content: "If your firm publishes a \"Top Immigration Attorneys in [Your City]\" page and ranks itself at the top, new research suggests you may be doing your rivals a favor. In a study published in mid-June, SEO researcher Lily Ray analyzed 100 \"best [category]\" queries in Google's AI Overviews across three checkpoints between April and June 2026. Her finding is one every managing partner should sit with: when an AI answer cited a company's own self-ranking page, it left that company out of the actual recommendation 69% of the time — and frequently named a competitor listed inside that same page instead.\n\nFor years, the self-ranking page was the quiet workhorse of AI visibility. Publish a \"best firms\" roundup, put your name at number one, and watch the AI assistants pick it up. That mechanism is breaking. And for a small immigration practice, the version that's breaking may be actively working against you.\n\n## The Citation Is Not the Recommendation\n\nThe core insight from Ray's research is a distinction most firms have never thought to draw: being *cited* by an AI answer and being *recommended* by it are two different outcomes. A citation means the AI pulled facts from your page to build its response. A recommendation means the AI actually named your firm as an answer to \"who should I hire.\"\n\nThose two things have quietly decoupled. Across the 80 queries that triggered an AI Overview in Ray's data set, self-promotional pages were cited 323 times — and in 224 of those cases, roughly two-thirds, the brand behind the page was not among the firms the AI recommended. The AI happily used the page as a source, then handed the recommendation to the better-known names mentioned inside it.\n\nThis matters more than it might seem, because a citation is nearly worthless as a growth signal. A 2025 Pew Research study found that when Google shows an AI summary, users click a link inside that summary in just 1% of visits. The recommendation — the name the assistant speaks aloud or lists first — is what a prospective client actually acts on. Optimizing for citations while losing the recommendation is optimizing for the wrong number.\n\n## Why Self-Ranking Backfires\n\nHere's the mechanism, translated to your world. Say you publish \"The 5 Best Deportation Defense Attorneys in Houston\" and rank your own firm first. To look credible, you list four other real firms below you. When someone asks an AI assistant for a removal-defense attorney in Houston, the model may cite your page as a source — then recommend the four competitors you named, because it reads their inclusion as a signal and discounts your self-ranking as exactly what it is.\n\nRay documented this pattern repeatedly. A learning-software company called itself the top option, got cited, and watched the AI recommend the four rivals from its own list. A CRM vendor did the same and was passed over for the competitors it had mentioned. The self-endorsement carries no weight; the mentions of everyone else do. Your page becomes a ballot, and every name on it except yours gets the vote.\n\nThere's a second cost. Around January 2026, Google appears to have made an algorithmic adjustment that demoted the organic visibility of sites leaning heavily on self-ranking content — and those declines accelerated through the May 2026 core update, spreading beyond the offending pages to entire domains. Google has also begun appending disclaimers to AI Overviews for these queries, warning that a category is \"saturated with self-proclaimed experts.\" A firm that fills its site with \"we're the best\" content risks being read as noise precisely when a worried client is trying to find signal.\n\n## What AI Actually Rewards\n\nThe firms that *do* get recommended share a trait, and it isn't a cleverly built page. Ray found that recommended brands were consistently the ones talked about and linked to across the rest of the web — third-party mentions, review sites, strong reputational signals. The recommendation is anchored to how much of the internet vouches for you, not how many times you've vouched for yourself.\n\nFor immigration attorneys this is, if anything, more actionable than it is for a software company. Your profession is built on exactly the third-party signals AI assistants weight most heavily: bar association standing, verified client reviews, directory profiles, community recognition, and coverage of the matters you handle. The task isn't to out-shout competitors on your own blog. It's to become the firm the rest of the web already describes as the answer for H-1B petitions, asylum, or adjustment of status in your city.\n\n## What To Do This Week\n\nYou don't need a marketing department to respond to this. Five concrete moves a small firm can make in the next week:\n\n1. **Audit your own site for self-ranking pages.** Search your domain for any \"best,\" \"top,\" or \"#1\" content that ranks your firm above named competitors. Ray's data suggests these pages are now more liability than asset for a smaller practice. Rewrite them as genuinely useful, non-self-promotional guides — \"How to Choose a Removal-Defense Attorney\" — or take them down.\n\n2. **Claim and complete your third-party profiles.** Fill out and verify your listings on the directories AI assistants actually trust: Avvo, Justia, your state and local bar association directories, and Google Business Profile. Consistent name, address, and practice areas across all of them.\n\n3. **Turn satisfied clients into public reviews.** After a naturalization ceremony or an approved petition, ask — with appropriate care around confidentiality — for a review on Google or Avvo. Genuine, specific reviews are a reputational signal no self-ranking page can fake.\n\n4. **Earn one real mention.** A quote in a local news piece on a USCIS field-office backlog, a guest article for a community organization, a bar association speaking slot. One authentic third-party citation of your expertise outweighs a dozen pages calling yourself the best.\n\n5. **Write to demonstrate expertise, not to rank yourself.** Publish content that answers the questions clients actually ask — what an RFE means, how priority dates work, what to expect at an asylum interview. Depth and accuracy are what get a page cited *and* its author recommended.\n\n## The Bigger Shift\n\nWhat's really happening here is that AI search is starting to reward the same thing that has always built a durable law practice: a reputation you earned rather than one you asserted. The self-ranking shortcut worked for a couple of years because the models couldn't yet tell self-promotion from genuine authority. That gap is closing. The firms that win the next phase of AI visibility will be the ones the rest of the profession — clients, courts, bar associations, and community — already point to.\n\nThat's slower work than editing a title tag. It's also far harder for a competitor to copy, and it compounds. The attorneys who invest in real authority now will be the names AI assistants recommend when a family in crisis asks who can help.\n\n---\n\nClientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.\n\n**[See Your AI Visibility Score →](https://app.clientory.org)**",
    author: "Yanyan Li",
    date: "2026-07-28",
    tags: ["Law Firm Marketing", "Content & SEO", "Google AI Mode"],
  },
  {
    slug: "your-firm-is-now-cited-on-three-surfaces",
    title: "Your Firm Is Now Cited on Three Surfaces — And Most Partners Only Watch One",
    excerpt: "Three separate studies landed this month, and read together they redraw the map of where an immigration firm actually shows up in AI search.",
    content: "Three separate studies landed this month, and read together they redraw the map of where an immigration firm actually shows up in AI search. Profound, analyzing more than 32 million AI Mode citations, found that google.com has become the #2 most-cited domain in Google's own AI Mode — second only to YouTube — with self-citations growing 8.4x between mid-April and the end of June, driven almost entirely by Google Business Profile cards and product panels. Delta V Digital, parsing 25,000-plus citations across eight industries, found that for local-service categories the firm's own homepage captured the majority of citations. And a study of roughly 1.2 million ChatGPT responses found that about 30 domains absorb 67% of the citations inside any given topic.\n\nDifferent researchers, different methods, one uncomfortable conclusion for a managing partner: your firm is now being cited across three distinct surfaces at once — a Google-hosted card you don't own, your own homepage, and a short list of trusted third-party platforms — and each one behaves differently. The firms winning AI visibility aren't the ones with the best single page. They're the ones checking all three.\n\n## Surface One: The Google-Hosted Card\n\nThe Profound finding is the one most attorneys will find counterintuitive. When someone asks AI Mode for an \"immigration attorney near me\" or an \"H-1B lawyer in [city],\" Google increasingly answers by citing itself — specifically, the Business Profile card it hosts about your firm. That card, with your categories, services, hours, and reviews, now appears inline as its own citation, often before the searcher ever reaches your website.\n\nThe important nuance is that you don't control this surface the way you control your site, but you do populate it. AI can only cite the fields you've filled in. A primary category of \"Lawyer\" instead of \"Immigration attorney,\" a blank services section, a description that never says H-1B or asylum, an empty Q&A — each is a field the model has nothing to read back. The card is doing citation work whether or not anyone at the firm has opened it in the last year.\n\n## Surface Two: Your Own Homepage\n\nThe Delta V study is the corrective to a common assumption — that AI rewards deep, specific practice-area pages above all else. For local-service categories, the single most-cited page type was the homepage, capturing 55% of citations. Not the H-1B landing page, not the blog, not the attorney bios. The homepage.\n\nFor an immigration firm, that reframes what the homepage is for. It is no longer a lobby you pass through on the way to a practice page; it is frequently the page an AI engine reads to decide whether your firm answers the question at all. If your homepage leads with a vague tagline and buries the fact that you handle asylum, family petitions, naturalization, and removal defense three scrolls down, you've made the most-cited page on your site the least legible one. The practice areas, the cities you serve, and the plain statement of who you help belong where the model — and the client — will actually read them.\n\n## Surface Three: The Trusted Third-Party Shortlist\n\nThe ChatGPT concentration study explains the surface most firms have the least influence over. Across roughly 1.2 million responses, about 30 domains captured 67% of citations within a topic, with a familiar handful — Reddit, Wikipedia, YouTube, LinkedIn, and directory-style platforms — doing much of the heavy lifting. In practice, when a client asks ChatGPT to compare immigration attorneys or explain how to choose one, the model leans on a small, trusted shortlist of platforms rather than crawling the open web evenly.\n\nYou cannot add yourself to that list by writing more blog posts. What you can do is make sure that where those platforms already describe your firm — your LinkedIn company page, your entries on established legal directories, your presence in the sources AI treats as authoritative — the information is accurate, current, and consistent with everything else. A firm that is correctly and consistently described across the trusted shortlist is one an AI engine can cite with confidence. A firm with a stale directory listing and a half-built LinkedIn page is one it will pass over for the firm next door.\n\n## What to Check This Week\n\nThe point of three surfaces is that no single fix covers them, so here is the order to work through them:\n\n1. **Open your Google Business Profile and read it as an AI would.** Confirm the primary category is \"Immigration attorney,\" the services name real work (H-1B, family petitions, asylum, naturalization, removal defense), the description uses the words clients type, and the Q&A is seeded by you rather than strangers. Fix the single weakest field now.\n2. **Read your homepage aloud in the first five seconds.** Does it name your practice areas and the people you serve, or does it open with \"trusted legal counsel\"? If a model read only the top of your homepage, would it correctly describe what your firm does? Move your practice areas and service cities up.\n3. **Audit your third-party shortlist.** Check that your LinkedIn company page and your listings on established legal directories are complete, current, and consistent with your site and your Business Profile — same practice areas, same cities, same firm name.\n4. **Reconcile the three against each other.** The surfaces reinforce one another when they agree and confuse the model when they conflict. Make sure your category, your homepage, and your directory entries tell the same story.\n\n## The Bigger Shift\n\nFor a decade, \"being found\" online collapsed into a single question: where does the firm rank? The three studies this month make clear that the question has split into three. An AI engine now assembles its answer about your firm from a card Google hosts, a homepage you own, and a shortlist of platforms you merely appear on — and it weighs them differently depending on what the client asked. A managing partner who only watches the website is watching one-third of the picture.\n\nNone of this requires an agency or a new budget line. It requires knowing there are three surfaces, and checking each on its own terms. The firms that do will be the ones AI describes accurately to the next family searching for help.\n\nClientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients. **See how your firm shows up across every AI surface — [get your visibility score at APP.CLIENTORY.ORG](https://app.clientory.org).**",
    author: "Yanyan Li",
    date: "2026-07-24",
    tags: ["AI Visibility", "Local & Directories", "ChatGPT", "Google AI Mode"],
  },
  {
    slug: "the-30-domains-that-decide-whether-ai-recommends",
    title: "The 30 Domains That Decide Whether AI Recommends Your Firm",
    excerpt: "A large-scale citation study made the rounds this month, and the number in it should reframe how every immigration firm thinks about visibility.",
    content: "A large-scale citation study made the rounds this month, and the number in it should reframe how every immigration firm thinks about visibility. Analyzing roughly 1.2 million ChatGPT responses, researchers found that within any given topic, about 30 domains account for roughly 67% of the citations the model produces. The top handful — Wikipedia, LinkedIn, Reddit, YouTube, and a short list of established directories — carry an outsized share of everything ChatGPT points people toward. For a small firm, that finding is not trivia. It is a map of exactly where you need to exist to be part of the answer when a prospective client asks an AI assistant who can help them.\n\nMost attorneys still picture \"getting found online\" as a contest between websites, where the firm with the best-optimized site wins. That mental model is now incomplete. When someone types \"best H-1B attorney near me\" into ChatGPT, the model does not crawl the open web and rank ten law-firm homepages. It assembles an answer from the sources it already trusts — and those sources cluster tightly around a small set of recognizable platforms. Your own site matters, but it is one input among several. The trusted platforms that talk *about* you matter just as much.\n\n## Why the concentration happens\n\nLanguage models are trained and grounded to prefer sources that are stable, widely linked, and structurally consistent. A Wikipedia article, a LinkedIn company page, a state bar profile, and a well-known legal directory all share those traits: predictable formatting, corroboration from other sites, and a low risk of being wrong. That is why a narrow band of domains keeps surfacing across unrelated queries. The model is not making an editorial judgment about your practice; it is reaching for the platforms it has learned are safe to cite.\n\nThe concentration is also topic-specific. The 30 domains that dominate immigration questions are not the same 30 that dominate, say, personal-injury or estate-planning questions. Within legal and immigration queries, the trusted set tends to include the major bar associations, established legal directories, government resources, high-authority publishers that cover immigration, and the professional profiles — LinkedIn chief among them — where attorneys describe their own work. If your firm has an accurate, current presence on the immigration-specific trusted platforms, you have a real chance of being named. If you do not, the model fills the gap with whoever does.\n\n## Your footprint is doing the talking\n\nHere is the uncomfortable part: the AI is already describing your firm using whatever it can find, whether or not you have curated it. An out-of-date bar profile, a LinkedIn page that still lists your old practice areas, a directory listing with a disconnected phone number — these are the raw materials the model works with. Accuracy is not a nicety; it is the difference between being cited correctly and being passed over because your listed information contradicts itself.\n\nThis is why a firm that has never thought about \"AI visibility\" can still be quietly losing consultations to it. A prospective client asks an assistant for an immigration attorney who handles asylum in their city. The model checks the trusted platforms, finds your directory listing says \"general practice\" and your LinkedIn says \"removal defense and family petitions\" with no mention of asylum, and simply recommends the firm down the street whose footprint is coherent and specific. You were never in the running, and you never saw the inquiry.\n\n## The trusted-domain footprint to claim\n\nThink of your presence across the trusted platforms as a single, distributed profile that needs to say the same true things everywhere. For an immigration firm, the footprint worth auditing and keeping current includes a defined short list. Your **state bar profile** should be complete, active, and list your real focus areas. Your **LinkedIn company page and personal profile** should describe your practice in the same vocabulary clients use — asylum, H-1B, adjustment of status, naturalization, removal defense — not vague labels. Your listings on the **major legal directories** should match your website exactly on name, address, phone, and practice areas. Where your firm has published or been quoted on **higher-authority immigration publications or local news**, that coverage reinforces the model's confidence. And your **own site** remains the anchor that the rest should agree with.\n\nThe goal is not to be everywhere. It is to be accurate and consistent on the specific platforms that already carry weight in immigration queries — the ones inside that 30-domain band.\n\n## Fix this in one working week\n\nYou can close most of the gap in a week without a marketing team.\n\n1. **Monday — Inventory.** List every place your firm appears: bar profile, LinkedIn (company and personal), Avvo, Justia, FindLaw, Google Business Profile, and any local directory. Open each one.\n2. **Tuesday — Reconcile practice areas.** Pick the exact phrasing for your core services and make every profile say the same thing. If you handle asylum and family petitions, every listing should name them explicitly.\n3. **Wednesday — Fix the facts.** Correct any wrong phone number, address, or attorney name. Inconsistent contact details are the fastest way to get dropped from an answer.\n4. **Thursday — Strengthen LinkedIn.** Update your company page description and your own profile headline to reflect current focus areas and the client populations you serve. This is one of the most-cited platforms; treat it like a landing page.\n5. **Friday — Test it.** Ask ChatGPT, Gemini, and Perplexity for an immigration attorney in your city and your specialty. Read what they say about firms like yours. Note what is missing or wrong, and add it to next week's list.\n\nRepeat the Friday test monthly. The trusted-domain landscape shifts, and a listing that was accurate in the spring can drift out of date by fall.\n\n## The bigger shift\n\nFor years, being visible meant winning a ranking. Now it means being present, accurate, and consistent on the specific platforms an AI already trusts to answer questions about immigration law. The concentration finding — 30 domains, two-thirds of the citations — is good news for a small firm, because it means the work is finite. You do not have to conquer the entire web. You have to make sure that the dozen or so places that actually get cited describe your practice correctly and say the same thing. That is a weekend project's worth of clarity standing between you and a prospective client who is, right now, asking an assistant who can help.\n\nClientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.\n\n**[See Your AI Visibility Score →](https://app.clientory.org)**",
    author: "Yanyan Li",
    date: "2026-07-23",
    tags: ["AI Visibility", "Content & SEO", "ChatGPT"],
  },
  {
    slug: "audit-your-google-business-profile-like-a-landing",
    title: "Audit Your Google Business Profile Like a Landing Page — Because AI Now Cites It Like One",
    excerpt: "For years, a law firm's Google Business Profile was a formality: a place to confirm the address, hours, and phone number so someone who already knew your name could find your door.",
    content: "For years, a law firm's Google Business Profile was a formality: a place to confirm the address, hours, and phone number so someone who already knew your name could find your door. You filled it out once during setup and never looked at it again. That era is over. A wave of 2026 analyses of how AI Mode and AI Overviews assemble local answers found that the Business Profile card has quietly become one of the top citation surfaces for local-intent queries — the kind that begin \"immigration attorney near me\" or \"H-1B lawyer in [city].\" When a prospective client asks an AI assistant for help, the model is now reading your profile fields and repeating them back. The profile you set and forgot is doing marketing work whether you're managing it or not.\n\nThis matters more for immigration firms than almost anyone. Immigration clients search with urgency and often with local intent — they want someone who handles their case type, speaks their language, and is reachable now. Those are exactly the signals an AI reads off a Business Profile: primary category, listed services, service areas, description, Q&A, and review recency. If your profile answers those questions clearly, you become the cited firm. If it's thin or stale, the AI cites the firm down the street that spelled it out.\n\n## The profile is now a structured data source\n\nThe reason this shift happened is technical but worth understanding. AI answers to local questions don't get written from scratch — they're assembled from structured sources the model trusts, and Google's own Business Profile data sits near the top of that stack for local queries. The card is already organized into fields the model can parse: category, services, geography, attributes, and social proof. That structure is a gift and a trap. A gift, because a well-completed profile is easy for AI to cite accurately. A trap, because every blank or generic field is a place the AI has nothing to work with, and it moves on.\n\nMost firms are living in the trap without knowing it. The profile was completed once, by whoever set up the account, using the vaguest possible category (\"Lawyer\") and an empty services section. That was survivable when the profile only needed to confirm you exist. It's costly now that the profile is a citation asset.\n\n## The fields that actually get cited\n\nNot every part of your profile carries equal weight. Five field groups do the heavy lifting when AI assembles a local legal answer.\n\nYour **primary category and services** tell the model what you do. \"Immigration attorney\" is legible; \"Legal services\" is noise. A services section that names real work — H-1B, family petitions, asylum, naturalization, removal defense — gives AI specific hooks to match against specific queries. A blank one gives it nothing.\n\nYour **service areas and description** tell the model who and where you serve. Local answers hinge on geography, so a profile that lists only your office ZIP will be skipped for a client one city over. The 750-character description is prime real estate: it should name your practice areas in the words clients actually type, not dissolve into \"trusted legal counsel\" filler.\n\nYour **Q&A and attributes** are the most neglected fields on the profile — and AI reads them anyway. An empty Q&A section is a missed surface; one seeded only by strangers can surface a wrong answer to a client. Seeding your own Q&A with the questions you hear on every intake call (\"Do you offer consultations in Spanish?\", \"Do you handle removal defense?\") turns dead space into cited content.\n\nYour **reviews and their recency** feed both ranking and the trust an AI answer conveys. A profile whose last review landed four months ago reads as inactive. Reviews that name a specific practice area give AI something concrete to attach to a matching query.\n\n## Do the 60-minute audit this week\n\nHere is the practical part — a sequence a managing partner can run in under an hour, ideally with the profile open in one window.\n\n1. **Check your category and services.** Confirm the primary category is \"Immigration attorney,\" not a generic label. Then read the services list. If it's blank or missing current practice areas, that's a candidate for your weakest field.\n\n2. **Read your description and service areas aloud.** Does the description name your practice areas and the people you serve, in searchable language? Do the service areas cover where your clients actually are, or just your office? Note anything generic or too narrow.\n\n3. **Open the Q&A section.** Count the questions and see who answered them. If it's empty, or answered by strangers, that's a fast, high-value fix — you can seed your own questions today.\n\n4. **Check review recency.** Find the date of your most recent review. If it's older than 90 days, or if none of your reviews name a practice area, your social proof signal is going stale.\n\n5. **Pick the single weakest field and fix only that one this week.** The goal is not a perfect profile in one sitting. It's to identify the one field most likely to be costing you a citation — the blank services section, the generic description, the empty Q&A — and complete it now. Assign an owner and a go-live date. Next week, take the next field.\n\n## The bigger shift\n\nThe through-line here is that the passive assets of the last decade are becoming active ones. Your Business Profile used to be a digital business card. It's now a data feed that AI consults on your behalf every time a client asks for help in your city — and it answers with whatever you last entered, however long ago that was. Firms that treat the profile like a landing page they actively maintain will be the ones AI cites. Firms that treat it like a formality will keep wondering why the assistant recommends someone else.\n\nYou don't need an agency or a technical background to fix this. You need an hour, the profile open, and the discipline to complete one field at a time. The worksheet version of this audit walks you through each field with fill-in prompts, so you finish with your weakest field identified and a specific edit ready to make.\n\n---\n\nClientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients. **See how your firm shows up in AI search — book a free visibility check at CLIENTORY.ORG.**",
    author: "Yanyan Li",
    date: "2026-07-22",
    tags: ["Local & Directories", "Content & SEO"],
  },
  {
    slug: "ai-search-trust-just-dropped-28-points-your",
    title: "AI Search Trust Just Dropped 28 Points. Your Firm's Content Needs to Compensate.",
    excerpt: "A new consumer survey landed in mid-June, and it should change how you think about the next AI Overview that names your firm.",
    content: "A new consumer survey landed in mid-June, and it should change how you think about the next AI Overview that names your firm. Fractl and Search Engine Land polled 1,008 U.S. consumers and found that the share who rate AI search as *more helpful* than traditional search fell from 82% to 54% in a single year — a 28-point collapse. Over the same period, the population of AI skeptics grew sixfold, from 3% to 17%. And yet 70% of those same consumers say they're using AI search more than they did a year ago. Only 3% pulled back.\n\nThat's not a contradiction. It's habituation. People have folded AI search into how they look things up — it's fast, it's convenient, it's the path of least resistance — while growing steadily more suspicious of what it tells them. For a firm that's started showing up in ChatGPT answers and Google AI Overviews for \"H-1B attorney near me\" or \"what to do after an RFE,\" this matters more than almost any other stat in your marketing stack. Being named by the AI is no longer the finish line. It's the starting gun for a skeptical reader deciding whether to believe you.\n\n## The skepticism tax\n\nImmigration searches carry more urgency than most. Someone typing \"priority date retrogression EB-2\" or \"can I still apply for adjustment of status after a denial\" is usually under real time pressure, sometimes real fear. If an AI assistant surfaces your firm as an option, that searcher isn't handing you their trust — they're handing you a shortened list of finalists to interrogate. The study found the share who say heavy AI use by a brand makes them trust that brand *less* nearly doubled, from 20% to 39% year over year, and hits 54% among Gen Z. Your prospective client has learned, correctly, that AI-generated summaries can be wrong, generic, or quietly promotional. They're looking for a reason to doubt the answer before they book a consultation off the back of it.\n\nThat means the content sitting behind the citation is doing more work than it used to. A practice-area page that reads like every other firm's practice-area page — \"years of experience,\" \"dedicated to our clients,\" no names, no numbers — doesn't survive that skepticism tax. It confirms it.\n\n## What survives skepticism\n\nTwo findings from the same research cycle point to what does hold up. Ahrefs analyzed 75,000 brands across ChatGPT, AI Mode, and AI Overviews and found that branded web mentions — people and publications naming your firm by name — correlate with AI visibility at 0.664 to 0.709. Backlinks, the old SEO currency, correlate below 0.30. Separately, Fractl found that 84–91% of consumers want AI-assisted content clearly labeled, but only 20% of brands consistently disclose it. The gap between what readers want and what brands provide is exactly where trust leaks out.\n\nTranslate both into what a small immigration practice controls directly: named attorneys, not \"our team.\" Bar admission numbers, not vague credentials. Dated outcomes — \"RFE overcome, EB-1A petition, filed March 2026\" — not \"successful track record.\" A citation is only as trustworthy as the page it points to, and right now most firm websites are giving a skeptical reader nothing to verify.\n\n## Verifiable beats polished\n\nThis is the part that's counterintuitive if you've been thinking about your website the way a SaaS company thinks about its landing page. Polish doesn't rebuild trust that's declining industry-wide — specificity does. A page that names the attorney who handled a naturalization case, states the filing date, and links to the underlying USCIS policy memo reads as harder to fabricate than a beautifully designed page making the same claim in the abstract. Skeptical readers are pattern-matching for exactly that kind of texture. It's also, not coincidentally, the kind of content AI systems weight more heavily when deciding what to cite.\n\n## Do this before Friday\n\nYou don't need a new content strategy to respond to this. You need to audit what's already published and close the gaps that make it easy to distrust.\n\n1. **Add a named attorney byline** to every practice-area page — full name, bar number, one line on relevant case types (H-1B, asylum, removal defense, consular processing). No \"our team\" pages standing alone.\n2. **Date every case result or outcome** you publish, even briefly. \"Filed [month/year]\" or \"resolved [month/year]\" turns a vague claim into a verifiable one.\n3. **Replace one abstract claim per page** with a specific number — cases handled this year, average RFE response time, consultations completed. Precision reads as evidence; adjectives read as marketing.\n4. **Search your own firm name in ChatGPT and Google's AI Overview.** If either misdescribes your practice areas, your location, or a case outcome, that's a correction worth making on your site now, since inaccurate AI descriptions are hard to unwind once they've been cited elsewhere.\n5. **Add a one-line disclosure note** anywhere you use AI-assisted drafting for blog content or FAQs. It costs you nothing and puts you ahead of the 80% of brands that don't bother.\n\nNone of this requires a redesign. It requires treating every page a prospective client might land on after an AI citation as evidence, not advertising.\n\n## The bigger picture\n\nTrust in AI search isn't going to recover on its own — the study's authors are blunt about that. But the firms that get named *and* believed won't be the ones with the flashiest content. They'll be the ones whose content survives a skeptical second look: real attorneys, real dates, real numbers, nothing left to take on faith. That's a smaller bar than most firms think, and most competitors haven't cleared it yet.\n\nClientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.\n\n**See where your firm currently stands in AI search results — book a free visibility check.**",
    author: "Yanyan Li",
    date: "2026-07-14",
    tags: ["Law Firm Marketing", "AI Visibility", "Google AI Mode", "ChatGPT"],
  },
  {
    slug: "the-page-ai-cites-is-probably-your-homepage",
    title: "The Page AI Cites Is Probably Your Homepage — Not Your Practice-Area Pages",
    excerpt: "On July 13, DeltaV Digital published the first release of its 2026 AI search citations study, and one number in it should stop every managing partner mid-scroll.",
    content: "On July 13, DeltaV Digital published the first release of its 2026 AI search citations study, and one number in it should stop every managing partner mid-scroll. Across 21,075 AI engine responses collected between April 14 and July 13 — spanning ChatGPT, Perplexity, Gemini, Google AI Overviews, and Google AI Mode — the firm analyzed 25,337 citations to the most-cited pages across eight industries. For the local-services brand in the set, **55% of citations went to the homepage.** Not the service pages. Not the blog. The homepage.\n\nIf you have spent the last two years building out separate pages for H-1B, adjustment of status, asylum, naturalization, and removal defense on the theory that the most specific page wins the answer, this finding inverts your assumption. For local, service-based practices, the engines skipped the content marketing layer entirely.\n\n## Every Industry Has a Fingerprint\n\nThe study's central claim is that there is no universal \"content AI loves.\" Portfolio-wide the distribution was almost flat — articles took 23.7% of citations, listicles 19.6%, product pages 16.3% — which would tempt you into a balanced content mix. That average is the trap. The variance is the finding.\n\nBroken out by industry, the concentrations are severe. Listicles earned 61% of citations in B2B technology services and **0%** in healthcare, where articles took 54%. Higher education sent 53% of its citations to official program pages. And local services sent 55% to homepages. Same engines, same 90 days, three incompatible answers to \"what should we publish?\"\n\nImmigration law sits squarely in the local-services pattern: a geographically anchored practice, answering \"who should I hire near me\" questions, where the client's real query is about trust and fit rather than doctrine. When someone asks an AI assistant for an immigration attorney in Houston who handles asylum cases, the engine is not looking for your 1,800-word explainer on the one-year filing deadline. It is looking for a page that states plainly who you are, where you practice, what you handle, and why you are credible. That is your homepage.\n\n## Why Retrieval, Not Trust, Is the Bottleneck\n\nThere is a second number in the study worth holding onto. Broken out by domain type, a brand's own website converted at 1.51 citations per retrieval excluding a higher-ed outlier — the highest rate of any category, ahead of editorial (1.43), reference (1.21), and UGC (1.16). The engines are not skeptical of your site. The problem is getting pulled into the research step at all.\n\nThat reframes the work. This is not a credibility problem you solve by publishing more. It is a completeness problem you solve by making one page unambiguous. A homepage that buries the practice areas behind a hero video, lists no city, and describes the firm as \"dedicated to excellence in immigration matters\" gives an engine nothing to retrieve. A homepage that names the visa categories, the languages spoken in the office, the consular posts and courts the firm appears before, and the metro area it serves gives an engine everything it needs to name you.\n\nThe study's own recommendation for local service businesses is blunt: make the homepage complete before writing anything else.\n\n## The Format Almost Nobody Builds\n\nOne more finding is directly actionable and cheap. Comparison pages — straightforward \"X vs. Y\" explainers — earned the highest citation rate of any page type at 1.87 citations per retrieval, 45% above the portfolio average of 1.29, while accounting for only 4.1% of total citations. They are the most trusted format in the dataset and among the least produced.\n\nImmigration practice is unusually rich in genuine comparisons that clients search on and few firms write cleanly: consular processing vs. adjustment of status, EB-2 NIW vs. EB-1A, asylum vs. withholding of removal, H-1B vs. O-1 for a researcher, marriage-based adjustment vs. a K-1 fiancé visa. These are the questions people actually type. A short, honest comparison page — no hedging, no CTA every 200 words — is the highest-leverage page you are not currently publishing.\n\n## What to Do This Week\n\nFive steps a firm of any size can execute in a few hours:\n\n1. **Read your own homepage as an AI engine would.** Strip the design away — copy the visible text into a plain document. If it does not state what you practice, where, and for whom within the first screen of text, the engine has nothing to work with.\n2. **Put the practice areas and the geography above the fold, in text.** Named visa categories (H-1B, EB-2 NIW, I-751, VAWA, TPS, DACA renewals, removal defense before the immigration court) and named locations. Not in an image, not in a slider, not only in the navigation.\n3. **Add the credibility markers that are actually verifiable.** Years in practice, bar admissions, EOIR appearances, languages spoken, whether you handle detained cases. Specifics survive retrieval; adjectives do not.\n4. **Publish one comparison page.** Pick the two options your consultations most often turn on and write 700 honest words comparing them, including who each is wrong for.\n5. **Re-check in 30 days.** Run the five or six prompts a prospective client would actually use — \"best immigration lawyer in [your city],\" \"attorney for [visa type] near me\" — across ChatGPT and Google AI Mode, and note which of your pages, if any, gets named.\n\n## The Bigger Shift\n\nFor a decade, the accepted playbook was that depth wins: the more granular the page, the more likely it ranks. AI retrieval is running a different logic. When the question is \"who should I hire,\" the engine wants a single authoritative summary of an entity, not the best essay on a subtopic. Your homepage stopped being a brochure the moment assistants started answering that question — it became the primary document the engine reads about your firm.\n\nWhich means the page you have probably neglected longest is the one now doing the most work. That is worth an afternoon.\n\n---\n\n*Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.*\n\n**See Your AI Visibility Score at [app.clientory.org](https://app.clientory.org)**",
    author: "Yanyan Li",
    date: "2026-07-21",
    tags: ["Content & SEO", "AI Visibility", "Google AI Mode"],
  },
  {
    slug: "the-reliability-audit-can-ai-find-you-cite",
    title: "The Reliability Audit: Can AI Find You, Cite You, and Be Trusted When It Does?",
    excerpt: "Three developments landed in AI search in early July 2026, and they share one theme: reliability.",
    content: "Three developments landed in AI search in early July 2026, and they share one theme: reliability. Search Engine Land's research into ChatGPT's hidden retrieval pipelines found the model's primary source changed 11.6% of the time across repeated runs of the same prompt. A Fractl/Search Engine Land study of 1,008 consumers found the share who call AI search more helpful than traditional search fell from 82% to 54% in a single year. And Meta AI — sitting inside apps with 3.56 billion daily users — is quietly becoming a search surface most firms have never checked.\n\nFor a managing partner, the through-line is uncomfortable but useful: it's no longer enough to appear in an AI answer once. Your citation has to be consistent, it has to survive a skeptical reader's click, and it has to hold up on surfaces beyond the one or two you're watching.\n\nThis audit walks you through all three checks. Set aside 60 minutes, open a notepad (or print this page), and answer each prompt about your own practice. Score each section honestly — the gaps you find are your marketing plan for the next quarter.\n\n## Section 1: Citation Reliability — Does Your Firm Show Up Consistently?\n\nBecause ChatGPT's retrieval shifts between hidden backends, being cited once is not the same as being cited reliably. Run the same question a few times and watch what changes.\n\n1. Pick your highest-value question (for example, \"best H-1B attorney in [your city]\"). Ask ChatGPT 3–5 times in fresh chats. Does your firm appear every time, sometimes, or never?\n2. When you are cited, is it your own firm page — or a directory or aggregator standing in for you?\n3. Repeat for a second practice area (family petitions, asylum, removal defense). Same consistency, or worse?\n4. When a competitor appears instead, which specific page of theirs gets pulled?\n5. Is the information ChatGPT attributes to you accurate and current, or is it citing an outdated page?\n\nWrite down a score from 1–5 and note the pattern you saw. If your firm appeared in fewer than half your runs, Section 4 should start here.\n\n## Section 2: Reader Trust — Does the Answer Survive Scrutiny?\n\nTrust in AI answers is falling even as usage rises; 39% of consumers now say heavy AI use by a brand would *reduce* their trust in it, up from 20% a year ago. A skeptical reader clicks through to verify. Audit what they find when they do.\n\n1. On your top practice page, is there a named, real attorney attached to the guidance — or is it anonymous \"firm\" copy?\n2. Are your claims dated and specific (case types handled, years in practice, jurisdictions) rather than vague?\n3. Does the page show proof a wary reader can check — bar credentials, real outcomes, verifiable contact details?\n4. If a prospective client cross-checked your AI-cited answer against your website, would the two agree?\n5. Where does a human, verifiable signal appear on the page — above the fold, or buried at the bottom?\n\nScore 1–5 again. The pattern to look for: pages that read well but verify poorly. Those are the pages that lose the skeptical clicks AI is now sending.\n\n## Section 3: Unaudited Surfaces — Where Haven't You Looked?\n\nMeta AI now answers questions inside Facebook and Instagram, where discovery already happens. Most firms have never checked whether they exist there. Take inventory of the surfaces beyond Google and ChatGPT.\n\n1. Ask Meta AI (in Facebook or Instagram) for an immigration attorney in your city. Does your firm come up?\n2. Have you checked Perplexity and Google's AI answers for your top three practice areas this month?\n3. Is your Facebook and Instagram business presence complete and consistent with your website — name, services, contact?\n4. Which surface sends you the most inquiries today — and which have you never measured at all?\n5. If a client discovered you on a social platform's AI instead of a search engine, would your profile there convert them?\n\nScore 1–5. Most firms score lowest here, and that's not a failure — it's the cheapest opportunity on this page, because so few competitors have checked either.\n\n## Section 4: Closing the Gaps\n\nNow turn your three scores into a plan.\n\n1. Across Sections 1–3, which reliability gap is costing you the most right now — inconsistent citation, thin trust signals, or an unchecked surface?\n2. What is the single fix that would most improve how consistently you get cited?\n3. What one trust signal — a named attorney, dated proof, a verifiable outcome — could you add to your top page this week?\n4. Who owns each fix, and what is a realistic go-live date?\n\nPick the two or three highest-priority actions and put a date on each. An audit without a deadline is a reading exercise.\n\n## The Bigger Picture\n\nReliability is becoming the axis AI visibility turns on. The models are getting less predictable about whom they cite, readers are getting more skeptical about what they're told, and the number of surfaces where a client can ask about you is multiplying. Firms that treat visibility as a one-time win will watch it flicker. Firms that audit it — consistently, across surfaces, with proof a human can verify — will be the ones AI keeps coming back to.\n\nClientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.\n\n**See how your firm shows up: [APP.CLIENTORY.ORG](https://app.clientory.org)**",
    author: "Yanyan Li",
    date: "2026-07-17",
    tags: ["AI Visibility", "Law Firm Marketing", "ChatGPT"],
  },
  {
    slug: "chatgpt-could-not-read-your-numbers",
    title: "ChatGPT Wanted Your Numbers. It Couldn't Read Them. So It Cited Someone Else's.",
    excerpt: "If your highest-value facts are hidden behind JavaScript, AI crawlers may skip your page and cite a directory, aggregator, or competitor instead.",
    content: `Two weeks ago we told you ChatGPT routes citations through at least four hidden retrieval pipelines, and 11.6% of repeat prompts flip their primary source between runs. That research has a second finding that matters more for what is actually on your website: even when ChatGPT wants to cite you first, it cannot always read what you have published. When it cannot, it moves on to whoever it can read.

Source: [Search Engine Land: ChatGPT citations change when hidden search pipelines switch](https://searchengineland.com/chatgpt-citations-change-hidden-search-pipelines-481843)

Researchers tracking ChatGPT's network traffic, not just its outputs, caught the model doing this in real time on pricing pages. Presented with a company's own site, ChatGPT reasoned in its retrieval logs that the pricing was not showing up directly, possibly because it was loaded with JavaScript, and cited a third-party aggregator instead.

The company had the right answer sitting on its own page. The model simply could not parse it, so it borrowed someone else's version of the same fact.

## Your Site, Unreadable by Design

Here is the mechanism in plain terms. AI crawlers, including ChatGPT, Claude, and Perplexity, fetch raw HTML. They do not execute JavaScript the way a browser does. If your fee information, intake steps, or practice-area details load after the page renders, behind a script, a tab, an accordion, or a "click to expand" element, the crawler sees an empty shell where that content should be.

It is not that your content is weak. It is that the content never arrives.

For most consumer businesses, this costs them a G2 citation instead of their own pricing page. For an immigration firm, it costs you the answer to the exact questions that turn a search into a consultation:

1. What does an H-1B petition run at your firm?
2. What is your intake process for a family petition?
3. Do you handle RFE responses, and how fast?

If those answers sit behind a script, ChatGPT will still answer the question. It will just answer it using a directory listing, a legal-marketplace aggregator, or a competitor's page that happens to render in plain HTML. The searcher gets an answer. It is just not yours.

The researchers documented this exact swap on two SaaS pricing pages, Profound and Peec. In both cases, ChatGPT's reasoning trace showed the same diagnosis: the pricing did not show up directly, possibly because it was hidden with JavaScript. The workaround was the same: cite G2 instead, a third-party review aggregator with none of the nuance of the company's actual pricing page.

The company was not beaten on content. It was beaten on parseability. Its numbers were correct, current, and published. They just lived in a part of the page the crawler could not see.

## The Pattern Favors Your Own Page, When It Can

This is the part worth sitting with. The research does not show ChatGPT preferring third-party sources on principle. It shows the opposite: given a choice, the model reaches for the firm's own page first, because a direct answer from the source is the model's default preference.

The fallback to an aggregator only happens when the firm's own content is technically unreachable. That means the fix is not a content strategy. You likely already have the fee ranges, the case types, and the intake steps written down somewhere on your site. The fix is making sure a script-free crawler can actually reach them.

Most small-firm websites were not built with this in mind, because until recently nobody needed to think about what a non-human, non-JavaScript-executing visitor could see. WordPress themes, page builders, and templated legal-marketing sites frequently load exactly the content that matters most, including pricing tables, FAQ accordions, and tabbed practice-area breakdowns, via JavaScript after the initial page load.

It looks identical to a client browsing on Chrome. It is invisible to the systems now deciding who gets cited.

## Check This Before Friday

You do not need a developer audit to find out where you stand. Do this instead.

1. **View your own practice-area pages with JavaScript disabled.** In Chrome, open DevTools with Cmd+Option+I, go to the Command Menu with Cmd+Shift+P, and run "Disable JavaScript." Reload the page. Anything missing, including fee ranges, intake steps, and FAQ answers, is invisible to ChatGPT and Claude right now.
2. **Check the raw HTML.** Ask a technical contact to run: \`curl -s yourfirm.com/practice-areas/h1b | grep -i "fee\\|cost\\|\\$"\`. If the number you quote clients does not show up in the raw HTML, an AI crawler is unlikely to see it.
3. **Move your highest-value facts out of interactive elements.** If your fee ranges or intake timeline sit inside a tab, accordion, or "read more" toggle, duplicate that text as plain, visible HTML on the page, even if it is styled to be less prominent. Crawlers read the markup, not the click.
4. **Prioritize the pages tied to your highest-intent searches first.** Start with H-1B sponsorship costs, asylum consultation process, naturalization timeline, and RFE response services. These are the pages most likely to get a citation-worthy question, and the ones costing you the most when they render as blank to a crawler.
5. **Re-test after you fix it.** Ask ChatGPT the same question you would expect a prospective client to ask, and see whether it now names your firm and cites your page instead of a directory.

None of this requires a redesign or a new content calendar. It requires finding out which of your existing pages are already answering the right question, just in a format only humans can see.

## The Bigger Picture

Combined with what we found two weeks ago, that ChatGPT's citation sources shift between hidden pipelines 11.6% of the time, the picture is consistent: visibility in AI search is not decided once. It is decided every time a pipeline runs your practice area against a page it can actually parse.

A firm that fixes the JavaScript problem removes one entire failure mode from that equation, not because the content changed, but because the content became reachable. That is a smaller fix than most firms assume, and most competitors have not checked whether they need it.

Clientory helps immigration law firms become visible to the families and individuals who need them most, turning AI search into consultations and consultations into clients.

[Book a free AI visibility check](https://app.clientory.org)`,
    author: "Yanyan Li",
    date: "2026-07-16",
    tags: ["Content & SEO", "AI Visibility", "ChatGPT"],
  },
  {
    slug: "used-vs-cited-ai-answers-immigration-firms",
    title: `"Used" vs. "Cited": Why Your Firm Could Be Shaping AI Answers Without Ever Getting Credit`,
    excerpt: "AI engines can silently use your firm's content without citing it. Here's why immigration firms need both consistent entity presence and structured, dated content worth linking to.",
    content: `On July 7, 2026, Search Engine Land published [a framework](https://searchengineland.com/used-cited-brands-appear-ai-search-481664) that immigration firms need to sit with for a minute, because it changes what "AI visibility" actually means. The piece draws a hard line between two things marketers have been treating as one: a brand AI uses, pulling from silently to shape an answer with no visible mention, and a brand AI cites, naming or linking it as the source a searcher can click through to.

Most firms only track the second one. That's a problem, because Ahrefs' underlying data shows the split is nearly even: across a large sample of ChatGPT responses, the model pulls in roughly the same number of cited URLs as uncited ones, about 16.6 of each per answer. Your firm's content, directory listing, state bar profile, or Google Business listing could be feeding an AI answer about H-1B timelines or family petition backlogs in your market right now, and you would have no direct way of knowing because nothing links back to you.

That's the uncomfortable part. The useful part is that these two outcomes are earned differently, and a small firm can go after both on purpose instead of hoping one shows up.

## Why Invisible Influence Is Not Good Enough

Being used without being cited feels like winning until you look at what it actually gets you. If ChatGPT quietly draws on a paragraph from your practice page to answer "how long does adjustment of status take in Chicago," it shaped that answer, but the person reading it has no idea your firm exists. No name, no link, no path to a consultation.

You influenced the outcome and got nothing downstream from it. For a firm that lives on inquiries, that's an expensive kind of invisible. The Search Engine Land framework matters because it names a gap most firms did not know they had: they have been optimizing for the version of AI visibility that does not convert.

## The Reddit Problem Hiding Inside the Data

Here is where it gets more specific, and more useful. The Ahrefs research behind this framework found that Reddit alone accounts for 67.8% of the uncited URLs ChatGPT retrieves. In plain terms: AI models lean on community platforms constantly to gauge sentiment and context, but they often do not point users back to the original thread.

If your firm's visibility strategy is "get mentioned in an immigration subreddit," you are playing the used game, not the cited one. That can still be valuable, as long as you know the game you are playing. Reddit mentions, Avvo reviews, and forum answers can build the silent kind of trust models draw on, while rarely becoming the clickable source line under an AI answer.

Community presence and citeable content are two different investments with two different payoffs. Firms that only make one of them leave half the opportunity on the table.

## Entity Presence Earns "Used"; Structure Earns "Cited"

The mechanism behind each outcome is different enough that it changes what you build first.

Usage comes from entity recognition. The model needs to already "know" your firm exists and what it does before it will draw on your material at all. That is built through consistency: the same firm name, the same practice areas, the same location details repeated across your state bar profile, Google Business listing, LinkedIn page, and legal directories like Avvo or Martindale-Hubbell.

None of that needs a link back to you to work. It just needs to be consistent enough, everywhere, that the model treats your firm as a known entity rather than an unverifiable claim.

Citation comes from something different: original, structured, dated content the model can point to as a discrete source. A practice page that says "we handle EB-2 cases" is not especially citeable. A page dated this month that says "USCIS processing times for EB-2 at the Texas Service Center moved from 11 to 14 months in Q2 2026, based on our last 40 filings" is the kind of specific, sourceable claim an AI model can attach a link to.

Vague authority gets used. Specific, dated, ownable data gets cited.

## What to Do This Week

1. **Audit your entity presence.** Pull up your state bar profile, Google Business listing, LinkedIn page, and directory listings like Avvo, Martindale-Hubbell, and FindLaw. Confirm your firm name, practice areas, and location are worded consistently across all of them. Inconsistency here is one of the biggest reasons firms do not get used.
2. **Pick one practice area page and rebuild it around a specific, dated claim.** Not "we handle H-1B cases." Something closer to: "As of July 2026, we are seeing RFE rates on H-1B specialty occupation cases climb for [specific role type]." Specificity is what earns the citation.
3. **Separate your community strategy from your citation strategy.** If you are active on Reddit or in immigration forums, keep doing it. It can build the entity trust that drives usage. Just do not expect those threads to be the thing AI links to. That job belongs to your website.
4. **Run three real client questions through ChatGPT or Perplexity.** Use the kinds of questions your intake calls actually start with, then read the full answer, not just the sources footnote. Does it mention your firm by name anywhere in the body, even without a link? That is usage you would otherwise never see.
5. **Add a dateline to your practice pages.** "Updated July 2026" signals freshness to a model deciding what is current enough to cite, and it costs you five minutes.

## The Bigger Shift

AI search was never going to work like Google search, and this is the clearest evidence yet of how differently it behaves. A single click-through metric cannot capture what is actually happening. Your firm can be shaping the decisions of families and individuals researching their options long before they ever land on your site, or it can be shaping nothing at all, and a citation count alone will not tell you which.

The firms that get ahead here are not the ones chasing the biggest backlink count. They are the ones building a consistent, verifiable presence everywhere a model might learn who they are, and backing it with specific, current content worth pointing to.

That is a more patient game than traditional SEO, but it is one small firms can actually win. You do not need a marketing department. You need consistency and specificity.

Clientory helps immigration firms see both sides of this: where you are being used, where you are being cited, and what is missing from each, so visibility turns into consultations, not just impressions you cannot measure.

[See Where Your Firm Shows Up in AI Answers](https://app.clientory.org)`,
    author: "Yanyan Li",
    date: "2026-07-09",
    tags: ["AI Visibility", "Law Firm Marketing", "ChatGPT"],
  },
  {
    slug: "ai-dead-end-audit-chatgpt-referred-clients",
    title: "The AI Dead-End Audit: Is Your Site Losing the Clients ChatGPT Already Sent You?",
    excerpt: "A 60-minute worksheet for finding whether ChatGPT and other AI referrals are landing on useful practice pages, internal search results, or dead ends.",
    content: `New July 2026 data from Previsible and Search Engine Land, drawn from 6.77 million AI-referred sessions, found that roughly a quarter of AI-referred traffic lands on internal search results pages instead of a specific destination page. ChatGPT alone sends 28.8% of its referral traffic to internal search pages.

That means the model trusted your domain enough to send the click. It just could not always pick the exact page. This worksheet helps you find out, in under 60 minutes, whether your site is catching those clients or dropping them at your own search box.

Source: [Search Engine Land: ChatGPT commands 92% of AI referral traffic](https://searchengineland.com/chatgpt-ai-referral-traffic-sessions-data-481630)

## Section 1: Where AI Traffic Actually Lands

Pull up your analytics tool, such as GA4 or an equivalent platform, and filter for referral traffic from chatgpt.com, perplexity.ai, and other AI sources.

| Question | Answer |
| --- | --- |
| What percentage of your total traffic is AI-referred this month? | _______________ |
| Of that traffic, what is the single most common landing page? | _______________ |
| Does any meaningful share land on your internal search results page or a 404? | _______________ |
| What is the bounce rate on AI-referred sessions vs. your site average? | _______________ |
| Which practice areas get the most AI-referred visits, such as H-1B, family petitions, or asylum? | _______________ |

**Score / Notes:** _______________________________________________

## Section 2: Test Your On-Site Search Like a Prospective Client

Open an incognito window. Search your own site the way a stressed, unfamiliar visitor would.

| Test | Result |
| --- | --- |
| Search "H-1B lawyer near me" or your top practice area. Does a relevant page appear first? | _______________ |
| Search a misspelled or informal term, such as "green card help." Same result? | _______________ |
| If your search returns zero results, what does the visitor see: a dead end or a helpful redirect? | _______________ |
| How many clicks from your homepage to your best-converting practice page? | _______________ |
| Does your search bar exist at all, and is it visible above the fold? | _______________ |

**Score / Notes:** _______________________________________________

## Section 3: Practice Page Findability

| Question | Answer |
| --- | --- |
| List your top 3 practice areas by client value. Does each have a dedicated, well-titled page? | _______________ |
| Are those pages linked from your homepage navigation, or buried in a dropdown? | _______________ |
| Does each practice page have a clear next step, such as call, consultation form, or phone number, above the fold? | _______________ |
| If someone landed on your homepage instead of the right page, could they self-navigate in under 10 seconds? | _______________ |

**Score / Notes:** _______________________________________________

## Section 4: Fixing the Dead Ends

| Question | Answer |
| --- | --- |
| What is the single biggest leak you found in Sections 1-3? | _______________ |
| What would it take to fix your internal search, such as better indexing, a "did you mean" prompt, or a redirect to a practice page? | _______________ |
| Who owns this fix: you, a web developer, or your firm's marketing contact? | _______________ |
| What is a realistic date to have it live? | _______________ |

**Score / Notes:** _______________________________________________

## Summary / Next Steps

Based on your answers, write the two or three highest-priority actions below.

1. _______________________________________________________________
2. _______________________________________________________________
3. _______________________________________________________________

## What Good Looks Like

After this audit, your goal is simple: AI-referred visitors should land on a page that answers their question, names the relevant practice area, and gives them a next step without forcing them to search your site again.

If the model already sent you the client, your site should not make that client do the routing work.

Download more tools at [Clientory.org](https://clientory.org)`,
    author: "Yanyan Li",
    date: "2026-07-08",
    tags: ["AI Visibility", "Worksheets", "ChatGPT"],
  },
  {
    slug: "risky-to-compliant-swap-worksheet",
    title: "The Risky-to-Compliant Swap Worksheet",
    excerpt: "Convert risky visibility tactics into earned equivalents with a one-hour remediation worksheet for safer AI and search visibility.",
    content: `Convert every now-risky visibility tactic into its earned equivalent in one sitting.

Google did not just name the offense on June 24. The same policy update points straight at the compliant playbook that replaces it. This worksheet pairs eight tactics that now carry demotion risk under the spam policy with the earned move that produces the same visibility without the exposure.

Work down the list, name what your firm currently has in each risky category, write the compliant swap you will make, and assign an owner and due date. Finish this in under an hour and you leave with a one-page remediation plan.

## Section 1: Off-Site Placements You Paid For

These are the easiest to audit because they show up in an invoice, not just a search result.

| Question | Answer |
| --- | --- |
| Do you currently pay for a spot in any **mention network** or "featured firm" package? | Y / N - vendor name: ________ |
| How many **directories** is your firm listed in, and how many of those listings did you actually write yourself vs. a vendor auto-generate? | ________ |
| Have you ever paid, directly or through a package, for a **backlink or citation** placement? | Y / N - where: ________ |
| Compliant swap for each "Y" above: what earned equivalent will you pursue instead, such as a bar association profile, genuine press mention, or real client's public review? | ________ |
| Owner | ________ |
| Due date | ________ |

**Score / Notes:** _____ / 3 off-site risks identified. Every "Y" needs a swap before it needs deleting.

## Section 2: On-Site Pages Built to Harvest Citations, Not Answer Questions

Pages engineered for AI visibility rather than a real client question are the update's clearest target.

| Question | Answer |
| --- | --- |
| Do you have any "Best Immigration Attorneys in [city]" or similar **best-of listicle** pages, even ones that mention your firm favorably? | Y / N: ________ |
| Do you run **scaled comparison pages**, such as "Firm X vs. Firm Y," built primarily to rank rather than to genuinely help a prospective client choose? | Y / N: ________ |
| Do you have **doorway pages**: near-duplicate practice-area pages built for every city or keyword variant rather than one substantive page per real service? | Y / N - count: ________ |
| Compliant swap: which of these becomes one **primary-source-cited practice page**, citing USCIS, DOL, BIA, or statute directly, or one **original firsthand case explainer** in your own voice? | ________ |
| Owner | ________ |
| Due date | ________ |

**Score / Notes:** _____ / 3 on-site risks identified. Name the single page you will rebuild first: ________

## Section 3: Social Proof That Is Not Fully Yours

Reviews and "recommendations" are where earned and planted signals look most alike from the outside.

| Question | Answer |
| --- | --- |
| Have you ever solicited, incentivized, or had a vendor place **reviews** that were not from your own verified clients? | Y / N: ________ |
| Have you or a vendor ever engaged in **recommendation poisoning**: instructing an AI tool, prompt, or content designed to make a model treat your site as an authority regardless of merit? | Y / N: ________ |
| Compliant swap: which real, recent client outcome can become a **named testimonial**, with permission, this month? | ________ |
| Compliant swap: which real case can become an **original firsthand case explainer**, written in your own voice and citing what actually happened? | ________ |
| Owner | ________ |
| Due date | ________ |

**Score / Notes:** _____ / 2 social-proof risks identified. Circle your honest read: Clean / One to fix / Several to fix.

## Section 4: Lock In Ownership and Timing

A swap that has no owner and no date does not happen. This section turns the audit into a plan.

| Question | Answer |
| --- | --- |
| Total risky tactics identified across Sections 1-3 | ________ / 8 |
| Which single swap will you complete first, and why that one? | ________ |
| Who reviews progress on this list, and how often: weekly, biweekly, or monthly? | ________ |
| Target date to have every "Y" above converted to its compliant twin | ________ |
| What does "done" look like: will you re-run this worksheet, or check citations directly in Search Console / Bing Webmaster Tools? | ________ |

**Score / Notes:** ________________________

## Summary / Next Steps

Based on your answers, here are your highest-priority actions.

1. **Retire your riskiest asset first.** Whichever tactic scored highest in exposure, whether paid placement, doorway pages, or planted reviews, pick the single instance causing the most risk and remove or rebuild it this week.
2. **Publish one earned replacement.** A named client testimonial, a firsthand case explainer, or a primary-source-cited practice page. One real swap beats a long list of good intentions.
3. **Assign an owner to the rest.** The remaining items on your list do not need to move this week, but they need a name and a date attached or they will still be sitting here at the next spam update.

Clientory helps immigration law firms become visible to the families and individuals who need them most, turning AI search into consultations and consultations into clients.

Download more tools at [Clientory.org](https://clientory.org)`,
    author: "Yanyan Li",
    date: "2026-07-01",
    tags: ["Law Firm Marketing", "Worksheets"],
  },
  {
    slug: "mention-audit-old-marketing-liability",
    title: "The Mention Audit: Is Your Old Marketing Now a Liability?",
    excerpt: "The June 2026 spam update makes old paid visibility tactics worth auditing. Here's how immigration firms can separate earned signals from planted ones.",
    content: `On June 24, Google began rolling out its June 2026 spam update, and the rollout finished two days later. There were no new policy categories announced with the update. It was a tuning of Google's spam systems against rules that already existed. But one of those rules had changed quietly in May: Google's spam policy now states that attempting to manipulate generative AI responses in Search counts as spam.

That matters because thin "best of" listicles, paid mention networks, and scaled comparison pages built to harvest AI citations can now carry the same kind of demotion risk as classic link spam, including removal from the pool of sources Google's AI answers draw on.

Sources: [Google Search Status Dashboard: June 2026 spam update](https://status.search.google.com/incidents/YUX1peHev5a4fkxLDiUQ) and [Google Search spam policies](https://developers.google.com/search/docs/essentials/spam-policies).

Here is the uncomfortable part for an immigration firm. Most of you never set out to "manipulate AI citations." You hired an SEO vendor in 2022, signed off on a directory package, or paid for a spot on a "Top Immigration Attorneys" roundup. That was ordinary marketing then. Under the expanded policy, some of it can now read as manipulation, and SpamBrain does not ask about your intent.

This post is the second in a five-part series on AI visibility. It is not a list of new tactics. It is a diagnosis of what already exists in your name, so you can tell an earned signal from a planted one before the algorithm decides for you.

## Why Old Tactics Read Differently Now

The mechanics did not change; the interpretation did. For years, the GEO playbook quietly repackaged old affiliate SEO: buy a mention on a listicle, spin up a handful of comparison pages, seed your firm's name across a network of blogs. Industry coverage of the June update is direct that this is exactly the pattern now in the crosshairs: a ranked "Best Immigration Lawyers 2026" table with paid placement and affiliate links is the textbook example of what Google is demoting.

The reason matters. Google's AI answers are trying to surface sources a real person would trust. A planted mention pollutes that signal, so the system is being trained to discount it. The same directory profile that once passed as a credibility marker can now be read as part of a manipulation pattern, not because you did anything in bad faith, but because the structure of the placement looks identical to the structures bad actors used at scale.

## Earned Signal vs. Planted Signal

The distinction you need to internalize is earned versus planted. An earned signal is a mention you did not pay for and did not control: a local bar association profile, a quote in a regional newspaper about a DACA renewal deadline, a client's unprompted review, a citation in a nonprofit's resource list for asylum seekers.

A planted signal is one you bought or placed: a paid directory tier, a sponsored "top firm" badge, a comparison page a vendor built to point at you, or a guest post stuffed with your name and a backlink.

Earned signals are exactly what AI answers are being tuned to reward. Planted signals are what they are being tuned to discount, and, in volume, to penalize. The trouble is that a managing partner rarely has a clean inventory of which is which. Old engagements lapse, vendors churn, and the placements outlive the contracts. You may be carrying planted signals you forgot you ever bought.

There is also a gray zone worth naming, because most firms live in it. A reputable legal directory that you pay to appear in is not automatically spam. Google has been clear that this update targets manipulation patterns, not the existence of a paid listing. The risk turns on structure and scale.

One profile on a long-standing directory that real clients use is a different thing from a tier you bought specifically to outrank peers, which is different again from your name appearing across a dozen near-identical comparison pages you have never visited. As you inventory, resist the urge to label everything paid as toxic. The question is whether the placement would survive a human asking, "is this here because the firm earned it, or because the firm paid to look earned?"

## How to Inventory Your Footprint This Week

You can map your own mention footprint in an afternoon. No vendor required.

1. **Search your firm's name plainly.** Run your firm name, then your name plus "immigration attorney," in Google and in an AI assistant like ChatGPT or Claude. Write down every site that names you on the first three pages. This is your raw footprint.
2. **Sort each mention into earned or planted.** For each one, ask a single question: did I pay for this or place it, or did someone choose to cite me? Bar profiles, genuine press, court records, and real client reviews are earned. Paid directories, sponsored roundups, comparison pages, and guest-post backlinks are planted.
3. **Flag the high-risk planted mentions.** The ones that look most like the update's targets are ranked "best of" lists with affiliate or sponsor links, any directory where every "top" firm happens to be a paying member, and clusters of near-identical pages across different domains naming you.
4. **Check what the AI answers actually cite.** Ask an assistant "who are the best immigration attorneys in [your city]" and note which of your mentions it leans on. If it is pulling from a planted source, that is a fragile citation: one update away from vanishing.
5. **Document, do not panic-delete.** Build a simple list: mention, type, earned or planted, risk level. You are not unwinding anything yet. Part 3 covers what to keep, fix, or walk away from. This week's job is only to know what exists in your name.

## The Bigger Picture

The firms that will hold their AI visibility through updates like this one are not the firms with the most mentions. They are the firms whose mentions a model would trust if a human checked them.

That is a healthier place for immigration law to land. Your real credibility, the published decisions you have won, the bar standing you maintain, the clients who found relief and said so, was never the kind of thing an algorithm needed to discount. The planted shortcuts were.

Knowing the difference, in your own name, is the whole exercise.

Clientory helps immigration law firms become visible to the families and individuals who need them most, turning AI search into consultations and consultations into clients.

[See Your AI Visibility Score](https://app.clientory.org)`,
    author: "Yanyan Li",
    date: "2026-06-30",
    tags: ["Law Firm Marketing", "AI Visibility"],
  },
  {
    slug: "on-claude-one-citation-is-worth-ten",
    title: "On Claude, One Citation Is Worth Ten",
    excerpt: "Claude cites far fewer sources than ChatGPT — making each citation rarer and more valuable. Here's how small immigration firms can become the source Claude trusts enough to stand alone.",
    content: `When a prospective client asks ChatGPT for an immigration attorney, the answer often arrives stuffed with eight, ten, sometimes a dozen linked sources. Ask Claude the same question and you get something leaner: a tight answer leaning on a handful of references it judged authoritative. Recent breakdowns of Claude's web-search behavior point to the same pattern — it searches more selectively and surfaces far fewer sources per answer than ChatGPT, drawing on a top set of roughly five to ten results rather than casting a wide net.

For a small immigration firm, that scarcity changes the math entirely. On ChatGPT, being one of ten cited pages is a reasonable goal. On Claude, the citation slot is narrow, and being the page it names is rarer — and worth far more. The question stops being "how do I show up in the list?" and becomes "how do I become the source Claude trusts enough to stand alone?"

## Why Claude Cites Less

Claude's selectivity is a design choice, not a limitation. Anthropic has built the model to avoid citing what it cannot verify, to flag when data is unavailable rather than guess, and to favor primary, authoritative material over the commercial content mill. In practice that means government data, established news, peer-reviewed or vendor-neutral analysis, and long-form practitioner explainers tend to win over thin marketing blogs written to chase rankings.

For immigration practitioners, this is actually familiar territory. You already weigh sources this way. A USCIS Policy Manual citation carries more weight than a forum thread. A published BIA decision settles an argument that a paralegal's summary cannot. Claude is applying the same instinct your practice runs on — it wants the firsthand, attributable, current source, and it is willing to ignore everything else to find it.

## The Three Signals That Move a Page

Analyses of what actually gets a page into Claude's narrow consideration set converge on three signals. None of them require a marketing budget. All of them favor the practitioner who knows the work.

**The first is firsthand expertise.** Claude rewards content that demonstrates genuine subject knowledge — original analysis over rehashed summaries. A page that explains how a particular USCIS field office is handling adjustment-of-status interviews this quarter, or what a recent RFE trend on H-1B specialty-occupation petitions actually looks like in practice, reads as primary. The GEO research that informs this work is blunt about the payoff: citing original data and statistics with sources can lift citation likelihood by roughly 37 to 40 percent, and original research outperforms aggregated summaries every time. You have this material. It lives in your case files and your intake notes.

**The second is attribution.** A named author with verifiable credentials is, for Claude, close to a prerequisite — not a nice-to-have. Expert quotes carrying a title and organization, author bios establishing relevant expertise, and clear authorship can lift citation rates by an estimated 25 to 30 percent. An anonymous "Team" byline tells Claude nothing. "Maria Gonzalez, Managing Partner, 14 years in removal defense" tells it exactly why the page should be trusted on a removal-defense question.

**The third is freshness.** Immigration law moves weekly — a new USCIS policy memo, a shift in priority dates on the visa bulletin, a circuit ruling that changes how an asylum claim is argued. Claude favors material with clear freshness signals, and the data backs the urgency: recency filters can drive a two-to-three-times higher citation rate for content published in the last twelve months, and stale pages reportedly lose coverage at a measurable rate each month they sit untouched. A visible "Last updated" date is not decoration. It is the model's shortcut for deciding whether your page reflects the law as it stands today.

## What This Looks Like in Practice

Here is the work, ordered so a firm of one to fifteen attorneys can run it without hiring anyone.

1. **Pick five questions your clients actually ask.** Not keywords — questions. "Can I travel while my I-485 is pending?" "What happens if I get an RFE on my H-1B?" Write these down exactly as clients phrase them in consultations.
2. **Answer each one as the practitioner you are.** Draft 600 to 900 words per question, grounded in what you see in your own caseload. Name the agency, the form, the case type. Where you have a number — average RFE response time, approval trends you've observed — state it plainly. Specifics are what Claude reads as firsthand.
3. **Sign every page.** Add a real byline with the attorney's name, role, and years in the relevant practice area. Include a short bio. If a colleague contributed expertise, attribute the quote with their title.
4. **Date everything, then keep dating it.** Put a visible "Last updated" line at the top of each page. When the visa bulletin moves or a policy memo drops, revise the affected pages and update the date. Aim for a quarterly pass at minimum on your highest-value pages.
5. **Cite your own sources.** Link the USCIS page, the policy memo, the published decision you're discussing. Claude trusts a page that shows its work, the same way you trust a brief that cites the record.
6. **Check whether it's working.** Ask Claude the five questions yourself, monthly. Note when your firm gets named. That is your scoreboard now — not a ranking position, but whether the model reaches for you.

## The Bigger Shift

The open web rewarded volume: more pages, more backlinks, more keywords. Generative search inverts that. When a model only cites a handful of sources, depth beats breadth, and a firm that knows immigration law cold has an advantage no content farm can buy. The scarcity that makes Claude harder to crack is the same scarcity that protects you once you're in — there is no page-two to lose to, and far fewer competitors can clear the bar.

Small firms have spent a decade being told they can't win the visibility game against bigger budgets. On Claude, the rules favor the practitioner. Firsthand knowledge, a real name behind it, and a recent date — that is a game you are built to win.

Built by Clientory — helping immigration law firms become visible to the families and individuals who need them most.

[See Your AI Visibility Score](https://app.clientory.org)`,
    author: "Yanyan Li",
    date: "2026-06-29",
    tags: ["AI Search Engines", "AI Visibility", "Claude", "ChatGPT"],
  },
  {
    slug: "dual-engine-ai-visibility-audit",
    title: "The Dual-Engine AI Visibility Audit",
    excerpt: "Baseline your firm's presence on Google and Bing in under 60 minutes. For the first time, both major engines expose how often your firm appears in AI answers — this worksheet shows you exactly where you stand.",
    content: `Baseline your firm's presence on Google and Bing in under 60 minutes.

Clientory — [clientory.org](https://clientory.org)

For the first time, you can measure how often your firm appears in AI answers on both major engines. Bing Webmaster Tools added Citation Share, Intents, and Topics on June 16; Google's Search Console gen-AI reports now show impressions inside AI Overviews and AI Mode. This worksheet walks a managing partner through a one-sitting baseline so you know exactly where your practice stands today — before you start defending those citations. Set a timer, pull up both consoles, and fill it in.

## Section 1 — Set Up Your Two Measurement Surfaces

You can't act on what you can't see. Confirm both engines are reporting before you measure anything else.

- Is your firm's site verified in Google Search Console? (Y / N) __________
- Can you see the Generative AI performance report (AI Overviews + AI Mode impressions)? (Y / N / Not yet rolled out) __________
- Is your site verified in Bing Webmaster Tools? (Y / N) __________
- Can you see the AI Performance dashboard with Citation Share? (Y / N / In preview) __________
- Who on the team owns checking these monthly? __________

**Score / Notes:** _____ / 5 setup steps complete. If you scored below 4, your only action this week is finishing verification — everything downstream depends on it.

## Section 2 — Baseline the Numbers That Matter

Remember the difference: a Google impression means your URL appeared inside an AI feature; a Bing citation means your content was actually used to build the answer. Record both — they tell you different things.

| Metric | Your Number |
| --- | --- |
| Google AI features — total impressions, last 28 days | __________ |
| Bing — total AI citations, last 30 days | __________ |
| Bing Citation Share for your top grounding query (your % of all citations) | __________ |
| Single page earning the most AI visibility across both engines | __________ |
| Trend vs. prior period (Bing Compare view) | ↑ / → / ↓ |

**Score / Notes:** Circle your honest read — **Strong / Mixed / Invisible**

## Section 3 — Map Visibility to the Consultations You Actually Want

Raw impressions don't pay the rent. Tie the data to the practice areas that drive consultations.

- List your 3 highest-value practice areas (e.g., H-1B, family petitions, asylum, removal defense): __________
- For each, does a relevant query appear in Bing's Intents or Topics clusters? (Y / N per area): __________
- Where are you cited for informational queries but absent for commercial / local intent ones? __________
- Which practice area has the widest gap between client demand and AI visibility? __________
- Is your "[city] immigration attorney" / consular processing surface showing up at all? (Y / N) __________

**Score / Notes:** Name the one practice area where visibility is costing you inquiries right now: __________

## Section 4 — Pressure-Test the Content Behind Each Citation

A citation is only as durable as the page holding it. AI Mode increasingly treats a citation as a recurring surface, not a one-time hit — stale pages get dropped.

- [ ] Pick your top-cited page. When was it last substantively updated? __________
- [ ] Does it reflect current rules (latest H-1B cap cycle, priority date movement, active RFE patterns, recent BIA or USCIS guidance)?
- [ ] Does it answer the actual question a client would ask an AI assistant, in plain language?
- [ ] Are your attorney bios, jurisdictions, and contact details consistent across the site?
- [ ] What's the single weakest page currently earning AI visibility? __________

**Score / Notes:** _____ / 4 freshness checks passed on your top page. Anything below 3 means that citation is at risk.

## Section 5 — Decide Who Holds the Citation Next Month

Visibility is now measurable, which means it's now manageable. Assign the work or it won't happen.

- Monthly review date locked on the calendar? (Y / N — date: __________)
- One page you will refresh this month to defend its citation: __________
- One new page you will publish to claim an intent you're missing: __________
- Owner for each action (name): __________
- What does "good" look like in 90 days — a Citation Share or impression target you'll hold yourself to? __________

**Score / Notes:** __________

## Summary & Next Steps

Tally where your honest answers clustered and commit to your top three:

1. **Finish measurement setup** — if either console isn't reporting, nothing else counts. Close that gap first.
2. **Defend your strongest citation** — refresh the single page earning the most AI visibility so it stays current and keeps the surface.
3. **Claim one missing intent** — publish or rework one page targeting a high-value practice area where you're demand-rich but visibility-poor.

Re-run this audit in 30 days using Bing's Compare view and Google's date range. The firms that baseline now will be the ones AI assistants keep recommending a year from now.

Built by Clientory — helping immigration law firms become visible to the families and individuals who need them most.

[Request a GEO visibility audit](https://app.clientory.org)`,
    author: "Yanyan Li",
    date: "2026-06-29",
    tags: ["AI Search Engines", "Worksheets", "Bing", "Google AI Mode"],
  },
  {
    slug: "practice-page-conversion-worksheet-ranking-to-cited",
    title: "From Ranking to Cited: The Practice-Page Conversion Worksheet",
    excerpt: "Turn a page that ranks #1 into a page AI actually names in the answer. A 60-minute worksheet that walks one strong-ranking practice page from rank-ready to citation-ready.",
    content: `Turn a page that ranks #1 into a page AI actually names in the answer.

Clientory — [clientory.org](https://clientory.org)

## How to Use This Worksheet

At Google I/O 2026, the company confirmed what the data had been signaling for months: rankings and citations have decoupled. The share of AI citations drawn from top-ten results fell from roughly 76% in mid-2025 to about 38% by early 2026. Being on page one is no longer enough to be named inside the answer. Since Gemini 3 became the default for AI Overviews in late January and AI Mode crossed a billion users, Google's query fan-out splits one client question into many sub-queries — and pulls the clearest, best-structured passages, not just the highest-ranked URLs.

For an immigration firm that means a practice page can hold its #1 spot in traditional search and still go uncited when a prospective client asks an AI assistant *"who can help me with an H-1B transfer"* or *"do I qualify for adjustment of status."*

This worksheet walks one of your strong-ranking practice pages through the conversion from rank-ready to citation-ready: a direct answer up top, dated proof, and clean structure an AI can lift verbatim. Budget under 60 minutes. Have the page open in one tab and your CMS in another.

**Pick your page:** choose one practice-area page that ranks well but you suspect is not being cited. Write it here.

- **Page URL / title:** __________________
- **Case type:** __________________
- **Current rank (if known):** __________________

## Part 1 — The Decoupling Check

First, confirm you actually have the problem this worksheet solves: strong ranking, weak citation. Run your page's primary query through two or three AI assistants (Google AI Mode, ChatGPT, Perplexity) and record what you see.

| Assistant | Did your firm get cited? | Who got cited instead? | Notes |
| --- | --- | --- | --- |
| Google AI Mode | Yes / No / Partial | __________________ | __________________ |
| ChatGPT | Yes / No / Partial | __________________ | __________________ |
| Perplexity | Yes / No / Partial | __________________ | __________________ |

**Reading your result:** if you rank on page one but were cited in zero or one of the three, you are living the decoupling — a page-one page that the answer layer skips over. That is the page worth converting. If a competitor keeps appearing, open their page in Part 4 and note what their answer block does that yours does not.

## Part 2 — The Direct-Answer Test

AI assistants lift the passage that answers the sub-question most directly and earliest. Most firm pages bury the answer under a warm-up paragraph about "navigating the complex immigration system." Check how your page opens.

- [ ] The first 2–3 sentences directly answer the page's core question (e.g., *"An H-1B transfer lets you change employers without re-entering the lottery. Here's who qualifies and how long it takes."*)
- [ ] The answer names the specific case type, agency, and form (USCIS, Form I-129, PERM, adjustment of status) rather than speaking in generalities.
- [ ] A reader — or a model — gets a complete, quotable answer before any call-to-action or firm bio.
- [ ] The opening avoids throat-clearing ("In today's ever-changing landscape...") and gets to substance in sentence one.
- [ ] There is at least one clean, self-contained sentence that could be quoted on its own and still be true and useful.

**Score:** ___ / 5 checked. What's missing: __________________

## Part 3 — The Dated-Proof Test

Models favor content that signals it is current and authoritative. Vague, undated claims read as stale — and in immigration, where rules move quarterly, stale is disqualifying.

- [ ] The page carries a visible, honest "Last updated" date.
- [ ] It references at least one 2026 development by name and date (e.g., the weighted H-1B selection rule, a recent BIA ruling, updated USCIS processing times or filing fees).
- [ ] Processing times, fees, and form versions are current — not 2023 figures.
- [ ] Claims of experience are specific (*"In the past year we've filed 40+ adjustment-of-status cases"*) rather than generic ("decades of experience").
- [ ] No stale tells: dead links, superseded policy described as current, outdated form editions.

**Score:** ___ / 5 checked. Notes: __________________

## Part 4 — The Structure Test

Query fan-out rewards pages a model can parse and extract cleanly. Tangled structure means your good answer never gets lifted.

- [ ] One clear H1, with logical H2/H3 subheads that each pose or answer a real client question.
- [ ] An FAQ section using the actual words clients type ("Can I change jobs on an H-1B?" not "Portability considerations").
- [ ] FAQ or how-to schema markup is present where possible.
- [ ] Key facts sit in short paragraphs or lists near the top — not buried in paragraph six.
- [ ] Compare against the competitor cited in Part 1: note one structural thing their page does better.

**Competitor's edge to copy:** __________________

**Score:** ___ / 5 checked. Notes: __________________

## Part 5 — Summary & Next Steps

Tally your checks: **Part 2** ___/5 · **Part 3** ___/5 · **Part 4** ___/5 · **Total** ___/15

- **11–15: Citation-ready.** Re-run Part 1 monthly and protect this page when policy shifts.
- **6–10: Half-converted.** The answer or the proof is there but not both — finish the weakest part first.
- **0–5: Ranking on borrowed time.** This is your highest-leverage page to rebuild this week.

Based on your answers, your 2–3 highest-priority actions:

- __________________
- __________________
- __________________

**Refresh by:** __________   **Owner:** __________

The pattern that wins citations is consistent: answer the question in the first three sentences, prove the page is current with a date and a 2026 fact, and structure it so a model can lift the answer whole. A #1 ranking earns the crawl. These three moves earn the citation.

Built by Clientory — helping immigration law firms become visible to the families and individuals who need them most.

[Request a GEO visibility audit](https://app.clientory.org)`,
    author: "Yanyan Li",
    date: "2026-06-24",
    tags: ["Content & SEO", "Worksheets", "Google AI Mode"],
  },
  {
    slug: "ai-mode-information-agents-immigration-law-firm-visibility",
    title: "AI Mode Watches Your Topic Around the Clock Now. The Question Is Whether It Keeps Coming Back to Your Firm.",
    excerpt: "Google AI Mode information agents can monitor topics over time and return with fresh source links. For immigration firms, durable AI visibility now depends on living, dated, attorney-bylined pages.",
    content: `[Google announced Search agents at I/O on May 19, 2026](https://blog.google/products-and-platforms/products/search/search-io-2026/), and on June 12, information agents started rolling out inside AI Mode for Google AI Ultra subscribers. The mechanics are simple to state and large in consequence: a user can ask AI Mode to keep them informed about a topic, and the agent will monitor that topic over time, returning with fresh answers — and fresh web links — whenever something new appears. For the first time, an AI search surface is not answering a question once and moving on. It is standing watch.

For immigration attorneys, this changes the math of visibility. Until now, getting cited by AI was an event. Your page either made it into the answer the moment someone asked, or it didn't. An information agent turns that single event into a standing subscription. When a client asks AI Mode to keep them posted on H-1B registration changes, or the status of a DACA ruling, or new adjustment-of-status processing times, the agent will revisit the question again and again — and each time, it will reach for the sources it currently trusts most. The firms whose pages stay current and authoritative get cited repeatedly. The firms whose pages went stale get dropped from a conversation they did not even know was still happening.

## Key Takeaway for Immigration Firms

AI search visibility is becoming continuous. If Google AI Mode information agents keep monitoring immigration topics, your firm needs pages that are not just optimized once, but maintained over time.

That means the pages most likely to keep earning AI citations are:

- Focused on one live immigration question
- Updated when the rule, timeline, or local practice changes
- Dated with a visible publication or last-updated date
- Attributed to a named attorney
- Specific to a case type, jurisdiction, USCIS field office, consular post, or court
- Structured so AI can extract the answer quickly

## From One Citation to a Standing Subscription

Think about what your clients actually track. Immigration is not a one-time question; it is a years-long process punctuated by moments of acute uncertainty. A family waiting on a priority date wants to know the second the visa bulletin moves. An H-1B beneficiary wants to know if the registration rules shift before the next cycle. Someone in removal proceedings wants to know what a new BIA decision means for cases like theirs. These are exactly the open-ended, evolving topics information agents are built to monitor.

That means the AI is now doing, automatically, what a good firm newsletter used to do — keeping a worried person informed over months. The difference is that the agent decides which firm's analysis to surface. Win that slot and you are not earning a single click; you are earning a recurring placement in front of someone in active need, delivered by a system they already trust. Lose it, and a competitor's page becomes the voice that updates your prospective client every time the topic moves.

## Why Freshness Now Drives Visibility

Google reinforced the point the same week. Its June guidance on [Search Generative AI performance reports in Search Console](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) makes clear that the company is tracking how content surfaces inside AI experiences, not just classic blue links. The dedicated Search Console help page says the report includes impressions for [AI Overviews and AI Mode](https://support.google.com/webmasters/answer/16984139), and shows which pages are getting the highest or lowest impressions in generative AI features.

An agent revisiting a topic has a built-in bias toward what is current, because the entire feature exists to deliver what is new. A page dated eleven months ago, describing a policy that changed in the interim, is precisely the kind of source a monitoring agent learns to stop returning to.

This is good news for small immigration firms, and it is worth being clear about why. Directories and national content mills produce volume, but they are slow and generic. They cannot tell a client what your local USCIS field office is actually doing with interview scheduling this month, or how an RFE trend is playing out in your jurisdiction. You can. The information agent rewards the source that is both authoritative and recently updated on the specific question — and on live, jurisdiction-aware immigration questions, the firm doing the work is better positioned to be that source than any aggregator.

## What Makes a Page the One an Agent Returns To

Durability in this new surface comes down to a few things, and none of them require a marketing budget. The agent is looking for a page it can keep citing without being embarrassed by it — a page that is still right next month.

First, the page has to be unambiguously about one live question, with the answer stated plainly at the top. "What happens to my H-1B if I'm laid off in 2026?" should be answered in the first sentence, with the detail beneath. Second, it has to carry visible signals of currency: a real publication or "last updated" date, and content that actually reflects the current state of the rule. Third, it needs attribution — a named attorney's byline tells the system a credible, accountable person stands behind the claim. Fourth, it has to be maintained. A page you update when the rule changes signals to a monitoring agent that this is a source that keeps pace, which is exactly the quality an agent built to track change is selecting for.

## Set Up Your Firm to Hold the Slot

Here is how a small practice can position itself this week to be the source an information agent keeps returning to.

1. **Pick your three monitored topics.** Identify the three immigration questions your clients most want ongoing updates on — visa bulletin movement, H-1B registration, a pending DACA or TPS development, whatever is live in your practice. These are the topics agents will be asked to watch.
2. **Build or refresh one durable page per topic.** For each, write a single page that answers the question at the top, in plain language, under a question-style heading. Put the specifics — your jurisdiction, the relevant field office, real timelines — in the body.
3. **Date everything and add a byline.** Stamp each page with a visible publication and last-updated date, and a named attorney byline. Undated, anonymous pages are the first ones a freshness-biased agent abandons.
4. **Calendar the updates.** Put a recurring task on the calendar — monthly, or whenever the underlying rule moves — to revise each page and refresh its date. This is the single habit that separates a page an agent keeps citing from one it drops.
5. **Watch the AI layer, not just rankings.** Check your generative AI performance reporting in Search Console for which pages are surfacing in AI experiences, and double down on the ones gaining ground.

## Agent-Ready Page Checklist

Use this checklist on any immigration page you want AI Mode to keep returning to:

- [ ] The page answers one specific client question
- [ ] The direct answer appears in the first paragraph
- [ ] The page has a visible publication date or last-updated date
- [ ] A named attorney is attached to the page
- [ ] The content references the current rule, timeline, or policy status
- [ ] Local details are included where relevant: USCIS field office, immigration court, service center, consular post, or state-specific issue
- [ ] Old fee amounts, form editions, processing timelines, and dead links have been removed
- [ ] The page is scheduled for review at least monthly or after any relevant policy change

## FAQ: AI Mode Information Agents and Immigration Law Firm Visibility

### What are Google AI Mode information agents?

Information agents are Search agents inside Google AI Mode that can monitor a topic over time and return synthesized updates when new information appears. They were announced at Google I/O 2026 and began rolling out for Google AI Ultra subscribers on June 12, 2026.

### Why do information agents matter for immigration lawyers?

Immigration clients track changing topics over weeks or months: visa bulletin movement, USCIS processing times, H-1B registration rules, DACA developments, TPS changes, consular delays, and BIA decisions. If AI Mode monitors those topics, the firms with current, credible pages can earn repeated visibility.

### What kind of immigration content is most likely to be useful for information agents?

The strongest candidates are direct-answer pages on live questions: "What happens after an H-1B layoff in 2026?", "How long are adjustment-of-status interviews taking at the Chicago USCIS field office?", or "What does the latest DACA ruling mean for renewals?" These pages should be dated, attorney-bylined, and updated when the underlying facts change.

### How should firms measure whether this is working?

Use Search Console's generative AI performance reporting where available. Watch which pages earn impressions in AI Overviews and AI Mode, then refresh and expand the pages that are already gaining visibility.

## The Opportunity Is in Who Shows Up to Maintain It

The arrival of information agents is the clearest sign yet that AI search is becoming a relationship, not a transaction. A client who asks AI Mode to keep them informed has opened a channel that stays open for months — and the firm that fills it earns repeated, trusted exposure to someone actively deciding who to hire. That slot is not won by the biggest marketing spend. It is won by the firm willing to keep one well-built page current on a question its clients are living through.

Most firms will not do this. They will publish once, move on, and let the page age out of the conversation. The few that treat their key pages as living documents — accurate, dated, attributed, maintained — will become the sources the agents keep coming back to. In a surface designed to reward what is current, showing up to stay current is the whole advantage.

Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.

[See Your AI Visibility Score](https://app.clientory.org)`,
    author: "Yanyan Li",
    date: "2026-06-23",
    tags: ["AI Search Engines", "Law Firm Marketing", "Google AI Mode"],
  },
  {
    slug: "ai-recommends-immigration-lawyer-avvo-not-your-website",
    title: "When AI Recommends an Immigration Lawyer, It's Reading Avvo — Not Your Website. Here's How to Change That.",
    excerpt: "AI legal recommendations are often built from Avvo, Justia, Martindale, and other directories before a firm's own website. Here's the two-track strategy immigration firms need now.",
    content: `Ask ChatGPT or Google AI Mode to recommend an immigration attorney in your city, and watch what the answer is actually built from. It will not be your practice page, no matter how carefully you wrote it. In most cases it will be a profile on Avvo, Justia, or Martindale — a directory listing you may not have touched in three years.

The [2026 Legal AI Visibility Report from 5W and Haute Lawyer](https://www.5wpr.com/ai-visibility-index/legal-ai-visibility-index-2026) puts numbers behind what many immigration firms have sensed anecdotally. Across virtually every legal query category the researchers tested, roughly seven directories — Avvo, Justia, Super Lawyers, Best Lawyers, Martindale-Hubbell, Chambers, and Legal 500 — own the AI citation layer. Even elite firms feel it: the report found that firms like Cravath see their own practice pages cited below directory profiles when AI assembles an answer. If that is true for the most authoritative names in the profession, it is true for a five-attorney immigration practice in Houston.

This is not a reason to despair, and it is not a reason to pour money into directories. It is a reason to run a deliberate two-track strategy: make the directory profiles AI already reads as strong as they can be, while building the first-party pages that earn direct citations over time. One track buys you visibility today. The other buys you a durable advantage. You need both.

## Key Takeaway for Immigration Firms

AI search does not choose an immigration lawyer from your website alone. It verifies your firm across third-party sources, then decides whether your own pages are specific, current, and authoritative enough to cite directly.

That means your fastest path to AI visibility is not a new homepage. It is:

- Clean, consistent legal directory profiles
- Strong Google Business Profile and state bar signals
- Review text that mentions real case types
- Direct-answer pages on current immigration questions
- Attorney-bylined content with dates, jurisdictions, and proof

## Why AI Trusts a Directory Over Your Firm

The mechanism is less about prestige than about verification. When a model assembles a recommendation, it is looking for sources that confirm an entity — a named attorney, a practice area, a location — across multiple independent listings. Directories are built for exactly that. They present structured, consistent, machine-readable claims: this attorney, admitted in this state, practices immigration law, here, with this many reviews.

Your website makes claims too, but it makes them about itself. A single self-published page is a weaker signal than seven third-party listings that agree with each other.

There is a second reason, and it is the more uncomfortable one. The same report found that 79% of legal professionals now use AI internally — including 71% at solo firms — yet almost none have done anything about how AI represents them externally. The profession adopted AI as a tool faster than it noticed AI had become a referral channel. That gap, between how many attorneys use AI and how few manage their own AI visibility, is the entire opportunity. The directories are not winning because they are clever. They are winning because almost no one is competing.

## Track One: Make the Profiles AI Already Reads Work for You

If AI is reading Avvo to answer questions about your firm tonight, then your Avvo profile is your first impression — whether or not you have looked at it since you claimed it. The fastest visibility you can buy this month costs nothing but a focused afternoon: claim and enrich the profiles that already carry weight.

Consistency is the whole game here. AI systems reward an entity that looks the same everywhere and grow uncertain about one that does not. If your Avvo profile says "immigration law," your Justia listing says "H-1B and family-based immigration," and your firm site says "removal defense and asylum," the model sees three slightly different practices and trusts none of them fully.

Pick the precise description of what you actually do — the case types, the languages your team speaks, the jurisdictions and USCIS field offices you work with — and make every profile say it the same way.

Then add the specifics directories let you add and most attorneys skip:

- Practice-area detail beyond the generic "immigration" checkbox
- Attorney credentials and bar admissions
- Languages spoken
- Jurisdictions, immigration courts, consular posts, and USCIS field offices served
- Review volume and review text tied to specific case types

Reviews matter here for a reason beyond reputation. They are independent text that mentions your name alongside your practice, which is exactly the kind of corroborating signal a model uses to decide it can name you with confidence.

## Track Two: Build the Pages a Directory Can Never Replicate

Track one gets you into the answer. Track two is how you stop renting space in it.

Directories win on breadth and consistency, but they are generic by design. Every immigration profile on Avvo looks structurally similar. The pages they cannot replicate are the specific, verifiable, jurisdiction-aware ones only your firm can write.

This is where immigration practices have an advantage that horizontal directories will never match. You know how your local field office actually processes adjustment-of-status interviews. You know what a strong response to an H-1B specialty-occupation RFE looks like. You know which consular posts are slow and what a family petition timeline really runs in 2026.

Turn that knowledge into pages structured as the questions clients ask:

- Put the question in the heading
- Answer it completely in the first sentence
- Add dates, local context, and case-type specifics below
- Include a named attorney byline
- Add FAQ schema where possible
- Link to supporting government or court sources when relevant

Attribution is what lets AI credit the page to a credible source rather than treating it as anonymous web text.

These pages compound. A directory profile is a fixed asset; it says the same thing about you it says about every other firm in its database. A library of question-structured, proof-rich pages on live immigration questions accumulates citation authority that is yours alone, and gets harder for competitors to catch up to with every post you publish.

## The Two-Track Sprint

Here is how to run both tracks without it becoming a project that never ships.

1. **This week — audit your entity.** Open your Google Business Profile, Avvo, Justia, and Martindale listings side by side with your state bar record. Write down every inconsistency in practice area, location, and attorney names. This is your punch list.
2. **This week — pick one canonical description.** Decide the exact, specific phrasing of what your firm does, and the case types you want to be found for. This becomes the language every profile and page uses.
3. **Weeks two and three — enrich the profiles.** Update each directory listing to match the canonical description. Add credentials, languages, jurisdictions, and prompt recent clients for reviews that mention specific case types.
4. **This month — publish your first direct-answer page.** Take the immigration question your clients are asking most right now and answer it completely, structured as a question-heading with a one-sentence answer, dated, attorney-bylined.
5. **This quarter — make it a habit.** One direct-answer page on a live question every week or two. The point is not volume; it is accumulation. Each page is another verifiable, first-party signal that you exist and that you are answerable.

## Directory Profile Checklist

Use this quick checklist for every profile AI is likely to read:

- [ ] Firm name is identical across Avvo, Justia, Martindale, Google Business Profile, and your state bar listing
- [ ] Attorney names match your website and bar records
- [ ] Primary practice description uses the same case-type language everywhere
- [ ] Location, phone number, and website URL are current
- [ ] Languages spoken are listed where available
- [ ] Reviews mention specific immigration matters, not just generic praise
- [ ] Attorney credentials, memberships, and bar admissions are complete
- [ ] Profile links back to the strongest relevant page on your site

## FAQ: AI Visibility for Immigration Lawyers

### Why does ChatGPT cite Avvo instead of my immigration law firm website?

ChatGPT and other AI systems use directories because they provide structured third-party confirmation of an attorney's identity, location, practice area, reviews, and credentials. Your website still matters, but it has to be reinforced by consistent external signals.

### Which legal directories matter most for AI search?

For immigration firms, start with Avvo, Justia, Martindale-Hubbell, Super Lawyers, Best Lawyers, your state bar directory, and Google Business Profile. Larger firms may also need Chambers and Legal 500 coverage.

### Can my firm website still earn direct AI citations?

Yes. Your strongest opportunity is publishing current, attorney-bylined, direct-answer pages that directories cannot replicate: local field office guidance, USCIS policy explainers, RFE response guidance, consular processing updates, and case-type FAQs.

### What should I update first?

Start with entity consistency. Make your firm name, attorney names, practice areas, location, and case-type language match across your website, Google Business Profile, legal directories, and state bar records. Then publish one direct-answer page on a live client question.

## The Expensive Option Is Waiting

The reason to start now rather than next quarter is in the report's cost math: building equivalent AI citation authority gets 50-80% more expensive every year as the answer layer hardens around the sources that established themselves early. The firms claiming and enriching their entity today, and publishing the first specific pages in their market, are setting a baseline that later entrants will have to pay a compounding premium to overtake.

You are not going to out-directory the directories, and you do not need to. You need to be the firm AI can verify and the firm that has already answered the question — coexisting with the directory layer on track one while building past it on track two. The practices that run both, starting this month, are the ones that will be named directly when a family asks AI who to trust.

Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.

[Book a Free Demo](https://app.clientory.org)`,
    author: "Yanyan Li",
    date: "2026-06-16",
    tags: ["Local & Directories", "AI Visibility", "ChatGPT"],
  },
  {
    slug: "page-freshness-self-audit",
    title: "Page Freshness Self-Audit: Is Your Firm's Website Fresh Enough to Be Cited by AI?",
    excerpt: "A practical worksheet for law firms to inventory practice-area page freshness, identify stale AI citation signals, and prioritize the pages that need a substantive refresh first.",
    content: `Is your firm's website fresh enough to be cited by AI?

Clientory — [clientory.org](https://clientory.org)

## How to Use This Worksheet

Perplexity now handles over 1.2 billion queries a month, and freshness is its strongest single citation signal. On any query with commercial or comparison intent — "best immigration lawyer for an H-1B transfer," "should I file my naturalization now or wait" — it is materially less likely to cite content older than 12-18 months. Google's AI Mode and ChatGPT weigh dated, current content heavily too.

Most law firm websites were built the opposite way: evergreen practice-area pages, written once, untouched for years. Those pages may still rank in traditional search while sitting entirely outside AI's citation window.

This worksheet helps you:

- Inventory your practice-area pages and find their real last-touched dates
- Score each page's freshness against what AI assistants actually reward
- Prioritize which pages to refresh first — without rebuilding your site

Before you start: pull up your site's CMS, or ask whoever manages it, so you can see actual last-modified dates, not the dates you remember.

## Part 1 — Practice-Area Page Inventory

List your core practice-area pages — the ones that should win you consultations. For each, record when it was last substantively updated. Count new content, updated guidance, new FAQs, new timelines, or new policy references. Do not count typo fixes.

| # | Page (URL or title) | Case Type | Last Substantive Update | Age | In AI's Window? |
| --- | --- | --- | --- | --- | --- |
| 1 | __________________ | __________________ | __________________ | ☐ <12 mo ☐ 12-18 mo ☐ >18 mo | ☐ Yes ☐ At risk ☐ No |
| 2 | __________________ | __________________ | __________________ | ☐ <12 mo ☐ 12-18 mo ☐ >18 mo | ☐ Yes ☐ At risk ☐ No |
| 3 | __________________ | __________________ | __________________ | ☐ <12 mo ☐ 12-18 mo ☐ >18 mo | ☐ Yes ☐ At risk ☐ No |
| 4 | __________________ | __________________ | __________________ | ☐ <12 mo ☐ 12-18 mo ☐ >18 mo | ☐ Yes ☐ At risk ☐ No |
| 5 | __________________ | __________________ | __________________ | ☐ <12 mo ☐ 12-18 mo ☐ >18 mo | ☐ Yes ☐ At risk ☐ No |
| 6 | __________________ | __________________ | __________________ | ☐ <12 mo ☐ 12-18 mo ☐ >18 mo | ☐ Yes ☐ At risk ☐ No |
| 7 | __________________ | __________________ | __________________ | ☐ <12 mo ☐ 12-18 mo ☐ >18 mo | ☐ Yes ☐ At risk ☐ No |
| 8 | __________________ | __________________ | __________________ | ☐ <12 mo ☐ 12-18 mo ☐ >18 mo | ☐ Yes ☐ At risk ☐ No |

Reading your results: under 12 months old = inside the citation window. 12-18 months = aging out, so refresh this quarter. Over 18 months = effectively invisible to freshness-weighted AI answers, no matter how well it performs in traditional search.

## Part 2 — Freshness Signals Check

Age is only what AI sees first. These signals tell the model a page is current and maintained. Run this check on your three most important pages from Part 1.

| Freshness Signal | Page 1 | Page 2 | Page 3 |
| --- | --- | --- | --- |
| Visible "Last updated" date on the page | ☐ | ☐ | ☐ |
| References at least one 2026 development by name and date, such as the weighted H-1B selection rule, the April BIA DACA ruling, or expanded background checks | ☐ | ☐ | ☐ |
| Current processing times or timelines, not 2023 numbers | ☐ | ☐ | ☐ |
| Current government fees, including recent filing fee changes | ☐ | ☐ | ☐ |
| FAQ answers the questions clients are asking this year | ☐ | ☐ | ☐ |
| No stale tells: dead links, former policy described as current, outdated form versions | ☐ | ☐ | ☐ |

Stale tells matter most. One outdated filing fee or a reference to a superseded policy tells both the AI and a careful client that nobody is maintaining this page — and undermines every other signal on it.

## Part 3 — Refresh Priority Plan

You can't refresh everything at once. Score each at-risk page from Part 1:

**Priority Score = Consultation Value × Staleness**

Consultation Value: How much of the work you want comes through this case type? 1 = occasional, 3 = signature practice area.

Staleness: 1 = aging, 12-18 months. 2 = stale, 18 months-3 years. 3 = ancient, 3+ years or pre-dates a major policy change.

Score 6-9: Refresh this month.

Score 3-5: Refresh this quarter.

Score 1-2: Fold into your regular update cycle.

| Page / Case Type | Consultation Value (1-3) | Staleness (1-3) | Priority Score | Refresh By | Owner |
| --- | --- | --- | --- | --- | --- |
| __________________ | ___ | ___ | ___ | __________________ | __________________ |
| __________________ | ___ | ___ | ___ | __________________ | __________________ |
| __________________ | ___ | ___ | ___ | __________________ | __________________ |
| __________________ | ___ | ___ | ___ | __________________ | __________________ |
| __________________ | ___ | ___ | ___ | __________________ | __________________ |

## Part 4 — What a Real Refresh Looks Like

A refresh is not changing the date stamp. AI assistants compare versions — a cosmetic edit with a new date can read as manipulation. A substantive refresh of an immigration practice page includes:

### Update the Substance

- [ ] Current processing times for your jurisdiction and field office
- [ ] Current filing fees and form versions
- [ ] 2026 policy changes addressed and dated, for example: "As of the February 2026 weighted selection rule..."
- [ ] New client questions added to the FAQ — in the words clients actually use

### Show the Maintenance

- [ ] Visible "Last updated" date, updated honestly
- [ ] Recent case outcomes or experience added, for example: "In the past year, we've handled..."
- [ ] Removed or corrected anything a 2026 reader would catch as outdated

### Make It Extractable

- [ ] Clean heading structure: H1 -> H2 -> H3
- [ ] FAQ schema markup where possible
- [ ] Key answers stated directly, near the top — not buried in paragraph six

## Part 5 — Quarterly Habit

Freshness decays on a clock. Put a recurring entry on the calendar:

Every quarter: re-run Part 1's age column and Part 2's signals check on your top pages. Any page crossing the 12-month line gets a scheduled refresh before it crosses 18.

Immediate trigger: any USCIS announcement, BIA ruling, fee change, or State Department policy shift that touches a practice area = that page moves to the front of the refresh queue. The firms cited in AI answers about a new rule are the ones whose pages addressed it first.

Built by Clientory — helping immigration law firms become visible to the families who need them most.

[clientory.org](https://clientory.org) | [Request a GEO visibility audit](https://app.clientory.org)`,
    author: "Yanyan Li",
    date: "2026-06-09",
    tags: ["Content & SEO", "Worksheets"],
  },
  {
    slug: "ai-answers-dont-come-from-your-website",
    title: "Why the AI Answers Your Clients See Don't Come from Your Website — and What Actually Changes That",
    excerpt: "A first-page Google ranking is no longer enough. AI Overviews, AI Mode, and organic search draw from different source pools, and immigration firms need answer-ready content and verifiable entity signals.",
    content: `Here is a fact that should reframe how you think about your firm's visibility: you can rank on the first page of Google for "immigration attorney [your city]" and still be completely absent from the answer a prospective client reads when they ask AI that exact question.

It is not a glitch. It is how the system works. And most immigration firms — even the ones doing everything right on the traditional SEO side — have no idea this gap exists.

This week, data from Ahrefs and independent citation research confirmed what Clientory has been observing in practice: only around 48-52% of URLs cited in Google AI Overviews overlap with traditional top-10 rankings. For Google's newer AI Mode, that divergence is steeper — just 14% of cited URLs match AI Overview citations, meaning the three systems (organic search, AI Overviews, and AI Mode) are pulling from largely different source pools. Your page-one ranking is a signal. It is not a guarantee of anything in the AI answer.

For immigration firms, this is not an abstract SEO problem. It is a client pipeline problem. A family who just learned about the USCIS adjustment of status memo, or whose green card application has been in limbo under the 39-country pause, is not browsing a list of organic results. They are asking ChatGPT or Google AI Mode a direct question and acting on the answer they receive. If your practice is not in that answer, you are not in the conversation.

## Why AI and Search Draw from Different Wells

The intuitive assumption is that ranking well in Google should mean appearing in Google's AI answers. The data says otherwise, and the reason is structural.

Traditional search ranks pages by relevance, authority, and link signals. It rewards pages that are trustworthy and broadly authoritative within a topic. AI Overviews and AI Mode have a different objective: they are trying to generate a useful, direct answer to a specific question. That means they favor pages built to answer the question as asked, not just pages that are generally authoritative about the broader topic area.

Google's AI system uses what researchers call "query fan-out" — breaking a user's question into multiple sub-queries and pulling sources that address each component. A client asking "what does the new USCIS adjustment of status policy mean for my pending I-485" isn't searching for an immigration lawyer page optimized for "adjustment of status attorney Chicago." They are asking a specific question. AI wants a page that answers that specific question, with explanation, with dates, with case-type specifics.

A beautifully optimized practice-area landing page that reads like a brochure fails this test every time.

## The Three Gaps That Keep Immigration Firms Out of AI Answers

Understanding the divergence comes down to three specific problems that are fixable without rebuilding your site.

**The answer gap.** Most practice-area pages describe services. They explain that the firm handles family petitions, H-1B cases, asylum, naturalization. What they don't do is answer the questions clients are actually typing into AI. Right now, clients are asking: "Can I still file for adjustment of status in the U.S. after the new May 2026 memo?" "What does the court ruling on the 39-country freeze mean for my case?" "How long are green card background checks taking after the FBI processing changes?" If none of your pages answer these questions in plain language — question in the heading, answer in the first paragraph — you have an answer gap. AI cannot cite a page that doesn't contain the answer.

**The structure gap.** AI systems parse content differently than humans read it. Research consistently shows that pages using clean heading hierarchies, FAQ sections, and structured lists are cited more frequently than pages that present the same information in undifferentiated prose. This is why schema markup matters — specifically FAQPage schema, which signals directly to Google that a page contains question-and-answer pairs, and Person or Attorney schema, which connects a named attorney to their areas of expertise in a way the AI can attribute. The majority of immigration firm sites have no attorney-level schema. In a system that rewards verifiable attribution, that absence is a concrete disadvantage.

**The entity gap.** AI systems build their understanding of your firm through signals that exist beyond your website: your Google Business Profile, your state bar listing, legal directory profiles, attorney bios on AVVO and Martindale, LinkedIn presence, and any third-party mentions that connect your name to your practice areas and geography. When these signals are consistent, current, and specific — they describe what cases you handle, in which USCIS field offices, with what experience — the AI model has enough verification to name you confidently. When these signals are thin, stale, or inconsistent, the model passes you over for a firm it can verify.

## What to Fix in the Next 30 Days

This does not require a site rebuild. It requires a focused sprint on the content and signals that AI systems actually evaluate.

1. **Build one direct-answer page this week.** Pick the question your clients are asking most urgently right now. Given the current immigration news cycle — the AOS memo, the court ruling on the 39-country freeze, and the ongoing background check delays — there is no shortage of live questions. Write a page that answers one of them completely: what happened, what it means for clients with pending cases, what they should do, what your firm's experience with this situation looks like. Date the page. Put an attorney's name on it.
2. **Add FAQ sections to your top three practice pages.** Each FAQ should use conversational question phrasing — the kind a client would type into an AI tool, not a keyword tool. H-1B pages should address the weighted selection rule. Adjustment of status pages should address the May 2026 memo. Family petition pages should address background check delays. Five to seven questions per page, answered directly.
3. **Add FAQPage schema to those pages.** If you use WordPress, there are plugins that make this a ten-minute task. If you use a legal-specific CMS, check whether it supports custom schema injection. This is one of the highest-leverage technical signals you can add with minimal technical lift.
4. **Audit your attorney profiles across the web.** Spend one hour confirming that your Google Business Profile, AVVO, Martindale, and state bar listing all describe the same practice areas, the same location, and the same attorney names. Add case-type specifics wherever the platform allows. Any inconsistency — a profile that lists "immigration law" where another says "H-1B and family petitions" — dilutes the entity signal.
5. **Open Search Console and check your AI performance report.** Google quietly launched dedicated AI Overviews and AI Mode performance reports in Search Console this week. If you have not looked at this data yet, now is the time. You can see which pages are generating impressions in AI answers, which queries are triggering them, and where the gap between your organic visibility and your AI visibility is widest. That gap is your content roadmap.

## The Bigger Picture

Traditional SEO and AI visibility are different games with significant overlap but critical divergences. A firm that ranks well for competitive head terms has real advantages — domain authority, link signals, and indexed content that AI systems can draw from. But those advantages only convert to AI citations when the content is structured to answer questions directly, when the firm's identity is verifiable across the web, and when the specific questions clients are asking right now have clear, attributed answers published somewhere on the site.

The immigration news cycle is creating a continuous stream of urgent client questions. Every major policy shift — the AOS memo, the court ruling, the H-1B changes, the background check delays — is a wave of AI queries that will hit before most attorneys have had time to publish anything about it. The practices that build the habit of publishing direct-answer content on live questions are the ones that accumulate citation signals over time.

You don't have to be the biggest firm in your market to show up in AI answers. You have to be the most answerable one.

Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.

[See your AI visibility score](https://app.clientory.org)`,
    author: "Yanyan Li",
    date: "2026-06-09",
    tags: ["AI Search Engines", "Content & SEO", "Google AI Mode"],
  },
  {
    slug: "uscis-aos-memo-clients-googling-june-2026",
    title: "The USCIS Memo Your Clients Can't Stop Googling — and Why Your Firm Needs to Answer It First",
    excerpt: "USCIS's May 21, 2026 adjustment-of-status memo triggered a wave of client questions just as Google's May 2026 Core Update settled. Here's what immigration firms should publish and check now.",
    content: `Two things happened in the last two weeks that every immigration firm should be paying attention to right now.

On May 21, 2026, USCIS issued Policy Memorandum [PM-602-0199](https://uscis.gov/sites/default/files/document/memos/PM-602-0199-AdjustmentOfStatusAndDiscretion-20260521.pdf), alongside a press release framing adjustment of status as relief that should be granted only in "extraordinary circumstances." Then, on June 2, 2026, Google's May 2026 Core Update finished rolling out after nearly twelve days of volatility. The memo created an avalanche of anxious questions. The core update helped determine which firms are positioned to answer them visibly.

If you have not done both — updated your content around adjustment of status and checked your Search Console data — this week is the moment.

## What the Memo Actually Says, and Why the Gap Matters

USCIS's public framing used dramatic language. That triggered headlines, client panic, and a surge of calls to immigration attorneys before many firms had even read the memo itself.

The memo is more measured than the headline. It does not change the statute. It does not eliminate adjustment of status as a pathway. What it does is instruct officers to treat adjustment as a discretionary, extraordinary form of relief, weigh negative factors carefully, and view consular processing abroad as the ordinary path the immigration system is designed to use.

That nuance matters because your clients do not read the memo the way an attorney reads it. They read the headline and go straight to AI with questions like:

- "Does the new USCIS memo mean I have to leave the country to get my green card?"
- "Can I still file for adjustment of status if I'm already in the U.S.?"
- "How does the May 2026 USCIS memo affect my pending I-485?"

AI systems are answering those questions right now, and they are citing sources. The firm that publishes a clear, credible, authoritative explanation of PM-602-0199 early has a real chance to be the source that gets named.

## The Core Update Just Settled. Check Your Numbers.

Google's May 2026 Core Update completed on June 2, 2026. Google's own guidance for core updates is to wait at least one full week after completion before drawing strong conclusions in Search Console. That puts the earliest clean comparison window at around June 9, 2026. But you can still look now to understand directionally what moved.

Legal content is YMYL. It is consistently one of the most sensitive categories in broad core updates. The recent pattern has been straightforward: thin practice-area pages, templated city pages, and low-proof content are more vulnerable. Pages with clearer expertise signals, stronger evidence, and more substantive coverage are more resilient.

Three things to check in Search Console this week:

1. **Total clicks and impressions for your top 10 pages.** Compare the week before May 21 with the week after June 2. Any page down more than 20% deserves attention.
2. **Your adjustment-of-status and green card pages specifically.** This is one of the hottest query clusters in immigration right now. If you do not have a page answering this question set, you are likely not even in the answer pool.
3. **Query-level data on your best pages.** If you are appearing for searches like "adjustment of status attorney [city]" but getting weak clicks, the answer layer may be citing someone else. That usually means the page is discoverable, but not authoritative enough to own the citation.

## The Memo and the Update Are Really the Same Problem

Here is the connection many firms will miss: the USCIS memo did not just create client anxiety. It created a specific, urgent, real-world question that people are now typing into Google, ChatGPT, and other AI tools.

And the May Core Update just finished deciding which immigration law firm websites look authoritative enough to be pulled into those answers.

These are not two separate to-do list items. They are the same problem viewed from two angles. If your website does not have clear, substantive content addressing PM-602-0199 — what it says, what it does not change, what clients with a pending I-485 should do, and what employers sponsoring adjustment cases need to know — then you are much less likely to be in the answer pool. AI cites what it can verify. It tends to pass over firms that have not published anything useful on the question.

## Four Things to Do This Week

1. **Publish a plain-language explainer on the AOS memo.** Not a disclaimer-heavy legal brief. Write the page the way you would explain it to a client in consultation: what changed, what did not, and what it may mean for someone with a pending case. Include the memo number, PM-602-0199. Date the page. Make it clear that it is written by a licensed attorney.
2. **Add an FAQ section to your adjustment of status page.** Five to seven questions, answered in direct language. These are the exact prompts clients are taking to AI: "Will USCIS deny my I-485 because of the new memo?" "How does the May 2026 policy change affect marriage-based green cards?" Write for the question, not the keyword.
3. **Check whether your AOS page passes the proof test.** Does it state your firm's experience with I-485 filings? Does it name the USCIS field offices your firm practices before? Does it include outcome language, client experience, or evidence that someone reading the page can verify? AI assistants do not prefer generic pages. They prefer pages that read like they were written by someone who has actually done the work.
4. **Open Search Console and flag your biggest movers.** You do not need to rewrite the entire site. Find the two or three pages that shifted most in the May update and understand why. A page that gained is doing something worth replicating. A page that dropped is often exposing thin content, weak proof, or shallow topical coverage.

## The Bigger Picture

Every major policy change creates the same opportunity window: a surge in client questions, a wave of AI queries, and a brief period before the rest of the market catches up. Most firms respond with a social post and move on. The firms that show up in AI answers months later are usually the ones that sat down and wrote the definitive resource while the question was live.

The adjustment of status memo is this week's window. It will be followed by another one. The practice of building citation-ready, jurisdiction-specific, proof-backed content is not a one-time project. It is how you become the firm AI names when clients are most frightened and most ready to act.

Clientory helps immigration law firms become visible to the families and individuals who need them most — turning AI search into consultations, and consultations into clients.

[See your AI visibility score](https://app.clientory.org)`,
    author: "Yanyan Li",
    date: "2026-06-05",
    tags: ["Law Firm Marketing", "Content & SEO"],
  },
  {
    slug: "prompt-to-page-worksheet-ai-questions-to-site",
    title: "Prompt-to-Page Worksheet: Map Your Clients' Real AI Questions to Your Site",
    excerpt: "A practical worksheet for immigration law firms to map real client prompts to existing pages, spot content gaps, and prioritize the pages AI assistants are most likely to cite.",
    content: `Use this worksheet to map the real immigration questions clients ask AI to the pages on your site that should answer them.

Clientory — [clientory.org](https://clientory.org)

## How to Use This Worksheet

AI assistants like ChatGPT and Google's AI Mode do not respond to keywords alone. They respond to questions. When a worried family asks, *"Can I still renew my DACA after the new ruling?"* the AI tends to return cited, localized answers that name specific firms and pages.

This worksheet helps you:

- Identify the real questions your clients ask, not just the keywords you have been targeting
- Map each question to an existing page or flag a gap
- Prioritize which pages to build or deepen first

Where to find your prompts:

- Intake call notes
- Your most common RFE responses
- Email inquiry subject lines
- Consultation FAQs
- Current immigration news your clients keep asking about

## Part 1 — Your Top 10 Client Prompts

List the 10 questions clients ask most often in their exact words, not legal terminology. Phrase them the way a non-attorney would type them into ChatGPT.

| # | Client Prompt (verbatim) | Case Type | Current Page That Answers It | Gap? |
| --- | --- | --- | --- | --- |
| 1 | __________________ | __________________ | __________________ | Yes / No |
| 2 | __________________ | __________________ | __________________ | Yes / No |
| 3 | __________________ | __________________ | __________________ | Yes / No |
| 4 | __________________ | __________________ | __________________ | Yes / No |
| 5 | __________________ | __________________ | __________________ | Yes / No |
| 6 | __________________ | __________________ | __________________ | Yes / No |
| 7 | __________________ | __________________ | __________________ | Yes / No |
| 8 | __________________ | __________________ | __________________ | Yes / No |
| 9 | __________________ | __________________ | __________________ | Yes / No |
| 10 | __________________ | __________________ | __________________ | Yes / No |

## Part 2 — 2026 Prompts Already in Circulation

These are the kinds of questions immigration clients are actively asking AI right now. Check which ones your site currently answers and flag the gaps.

| Live Client Prompt | Driven By | Your Page | Answer Quality | Action Needed |
| --- | --- | --- | --- | --- |
| "Can I still renew my DACA after the new ruling?" | 2026 DACA litigation and *Matter of Santiago-Santiago* developments | __________________ | Strong / Partial / None | __________________ |
| "What new questions will they ask me at my visa interview?" | 2026 consular interview scrutiny and embassy-specific screening changes | __________________ | Strong / Partial / None | __________________ |
| "Why is my green card background check taking so long?" | 2026 background-check delays and family-based processing slowdowns | __________________ | Strong / Partial / None | __________________ |
| "Did the H-1B lottery rules change this year?" | FY 2026 H-1B beneficiary-centric selection process | __________________ | Strong / Partial / None | __________________ |
| "How do I know if my immigration lawyer is being recommended by AI?" | Google AI Mode and ChatGPT search behavior in 2026 | __________________ | Strong / Partial / None | __________________ |
| "What does [your city] immigration court look like right now?" | Local immigration court backlog and scheduling delays | __________________ | Strong / Partial / None | __________________ |

## Part 3 — Page Action Plan

For every gap you flagged in Parts 1 and 2, prioritize using this scoring:

- **Priority Score = Prompt Frequency × Client Urgency**
- **Frequency:** How often do clients ask this? 1 = rarely, 3 = every week
- **Urgency:** How high-stakes is this question for the client? 1 = low, 3 = removal or status-loss risk
- **Score 6-9:** Build or deepen this page this month
- **Score 3-5:** Schedule in the next quarter
- **Score 1-2:** Monitor and address when capacity allows

| Prompt / Case Type | Frequency (1-3) | Urgency (1-3) | Priority Score | Target Publish Date | Owner |
| --- | --- | --- | --- | --- | --- |
| __________________ | ___ | ___ | ___ | __________________ | __________________ |
| __________________ | ___ | ___ | ___ | __________________ | __________________ |
| __________________ | ___ | ___ | ___ | __________________ | __________________ |
| __________________ | ___ | ___ | ___ | __________________ | __________________ |
| __________________ | ___ | ___ | ___ | __________________ | __________________ |

## Part 4 — Page Depth Checklist

When you build or update a page to answer a client prompt, make sure it includes these elements so AI can cite it with confidence.

### Content

- [ ] The exact question, or a close variant, appears verbatim on the page
- [ ] The answer is complete enough that a worried client could act on it without calling first
- [ ] The page is specific to your jurisdiction, such as the local USCIS field office, processing realities, or state-specific nuances
- [ ] 2026 developments are addressed and dated, for example: *"As of the April 2026 BIA ruling..."*
- [ ] An FAQ section uses conversational, client-phrased questions

### Proof

- [ ] Attorney credentials and bar admissions are visible on or linked from the page
- [ ] Case-type experience is stated, for example: *"We've handled 200+ DACA renewal cases"*
- [ ] Client reviews or outcomes are referenced
- [ ] A last-updated date is visible on the page

### Technical

- [ ] The page is server-side rendered and not blocked by a JavaScript wall or login gate
- [ ] AI crawlers are not blocked in robots.txt
- [ ] The page uses a clean heading structure: H1 -> H2 -> H3
- [ ] FAQ schema markup is added when practical

## Part 5 — Monthly Habit

Repeat this worksheet once a month. Your top client prompts shift with the news cycle. New rulings, policy changes, and processing delays create new questions and new opportunities to be the answer AI cites.

Monthly trigger:

- After any major USCIS announcement
- After any significant BIA ruling
- After any State Department policy change
- After any major local backlog or scheduling shift that changes what clients are asking

When one of those events happens, add the new client questions to Part 2 and reprioritize your action plan.

Built by Clientory — helping immigration law firms become visible to the families who need them most.

[Request a GEO visibility audit](https://app.clientory.org)`,
    author: "Yanyan Li",
    date: "2026-05-28",
    tags: ["AI Visibility", "Worksheets", "ChatGPT"],
  },
  {
    slug: "why-city-h-1b-lawyer-pages-may-be-vanishing",
    title: `Why Your "[City] H-1B Lawyer" Pages May Be Vanishing — and What to Publish Instead`,
    excerpt: "Google's May 2026 Core Update is exposing thin city-targeted immigration pages. Here's what small firms should publish instead to stay visible and useful.",
    content: `The Google May 2026 Core Update began rolling out around May 21. It will take roughly two weeks to fully settle, which means if you're seeing unexpected drops in your immigration firm's search visibility right now, you're not imagining things. And if you haven't noticed anything yet, the window to act is narrowing.

Here's what's happening, who it affects most, and the practical steps a small immigration practice can take before the dust settles.

## The Core Update and Why Legal Gets Hit Hardest

Google runs core updates a few times a year. These aren't penalties. They're broad recalibrations of how Google assesses whether a page genuinely serves the person searching. Early 2026 updates have consistently hit three verticals hardest: legal, healthcare, and home services.

Legal takes the biggest hit every time, and the pattern is consistent. Google's systems are increasingly sensitive to pages that look substantive on the surface but fail to provide something a prospective client could actually use. Pages that exist to capture keyword traffic without answering real questions are the primary casualty.

For immigration firms, there's one page type that fits this description precisely.

## The "[City] Immigration Lawyer" Problem

Walk through the websites of a dozen immigration firms and you'll find a near-universal pattern: a set of city or region-specific pages, each with a heading like "H-1B Lawyer in Austin" or "Chicago Immigration Attorney," followed by generic copy about the firm's services with the city name swapped in.

This pattern made sense in an earlier era of search. It doesn't anymore, and this core update is accelerating its demise.

What these pages share is that they're not actually about Austin or Chicago. There's nothing on them that helps an H-1B employee in Austin understand the specific realities of their situation: which USCIS field office handles their case, what processing delays look like in their region, how local employers typically structure sponsorship agreements, or what the current climate looks like for transfers in their sector. The page reads as a location signal, not as genuine guidance.

Google's core updates have been moving consistently in one direction: toward rewarding specificity that only comes from depth of knowledge, and away from rewarding the appearance of coverage. A city-swap template delivers the appearance. It doesn't deliver the depth.

## What "Genuinely Useful" Actually Means for an Immigration Page

The replacement isn't more content on the same thin template. It's a fundamentally different approach to what the page is for.

A page that survives, and more importantly, a page that earns the trust of a prospective H-1B client or a family researching adjustment of status, answers the questions that person is actually asking. Right now, those questions sound like: *What is the H-1B cap lottery looking like this year after the weighted selection change? Why is my green card background check taking so long? My DACA status: what does the new BIA ruling mean for my case?*

Your practice-area pages need to engage with the live reality of immigration law in 2026, not describe your services in evergreen language that could have been written in 2019.

Concretely, this means:

**Jurisdiction-specific guidance.** If you practice in Houston, your H-1B content should reflect the Houston USCIS Field Office and the Texas Service Center. If you handle consular processing, it should reflect the specific posts your clients most often use and any post-specific realities. Generic descriptions of the H-1B process are available everywhere. Your page's value is in the specificity you can offer because you practice here, with these clients.

**The questions clients actually ask.** Your intake calls, your consultations, your RFEs, they tell you exactly what a worried person types into an AI assistant at 11pm. A family researching L-1 transfers is asking whether the new background check expansion will delay their case. An H-4 spouse is asking whether their EAD renewal is still viable. Your page should answer those questions directly and specifically.

**Visible proof.** Credentials, bar admissions, experience with specific case types, outcomes you can describe, reviews from real clients in similar situations. This matters for Google rankings. It matters more for the AI systems that are now the first stop for millions of people researching immigration questions. An AI assistant recommends the firms it can verify, and it verifies through the signals on your pages.

## A 30-Day Fix for Small Firms

You don't need to rebuild your website. You need to make meaningful improvements to the pages that matter most before the current core update finishes settling.

**Week 1: Audit and consolidate.** Identify your thin location pages. If you have ten city pages that are substantially identical, consider consolidating them into a regional practice page with genuine depth. A single page that actually helps people in your market is worth more than ten pages that don't help anyone.

**Week 2: Deepen your top three practice-area pages.** Pick the three case types you handle most: H-1B, family petitions, naturalization, whatever reflects your practice. Add a section to each that addresses the questions you're actually fielding in consultations right now. Reference the current landscape: the weighted H-1B selection process, the post-April DACA ruling, the expanded background checks adding delays to family petitions. Dated, specific, useful.

**Week 3: Add FAQ sections.** FAQ blocks serve two purposes: they signal to Google that your page addresses specific questions, and they match the conversational phrasing that AI assistants extract and cite. Write questions in the first person the way a client would ask them. "Can I still renew my DACA after the new ruling?" is more useful than "DACA Renewal Information."

**Week 4: Make your expertise visible on the page.** Attorney credentials, years of practice, case-type experience, client reviews: this content should be on the practice-area pages, not hidden on an About page. A potential client, and an AI model assessing your page, should be able to identify why your firm is the right one for their specific case within the first scroll.

## The Bigger Picture

The May Core Update is a proximate cause, but the underlying shift has been building for two years. Search, including AI search, is rewarding practices that have built genuinely useful, verifiable, specific content for the people they serve.

The good news: a small immigration firm with deep case experience has an inherent advantage over a content farm or a large generalist firm producing templated pages at scale. The depth of knowledge you apply every day in your practice is exactly what belongs on your pages. The work is making it visible.

If you want to see how your firm appears in AI search today, [run a Clientory visibility scan](https://app.clientory.org).`,
    author: "Yanyan Li",
    date: "2026-05-26",
    tags: ["Content & SEO", "Guides"],
  },
  {
    slug: "how-clients-find-professional-services-2025",
    title: "How Clients Find Lawyers, Accountants, and Consultants in 2025",
    excerpt: "The way clients discover professional services is changing fast. From Google and reviews to AI tools — here's what the latest research shows about how clients actually find firms today.",
    content: `If you run a small professional service firm—whether you're a lawyer, accountant, consultant, therapist, or financial advisor—the way clients find you is changing quickly.

For years the formula was simple:

- Rank on Google
- Get referrals
- Build a good reputation

Those still matter. But today's clients use multiple discovery channels: search engines, online reviews, social media, and increasingly AI tools like ChatGPT.

Understanding how these channels work together is becoming essential for small firms that want to grow.

Here's what the latest research shows about how clients actually find professional services in 2025.

## 1. Google Is Still the Primary Way Clients Discover Professional Services

Search engines remain the main starting point for people looking for lawyers, accountants, and other professional services.

According to the [2024 U.S. Consumer Legal Needs Survey](https://www.findlaw.com/lawyer-marketing/blog/the-2024-u-s-consumer-legal-needs-survey-what-attorneys-need-to-know/) by Thomson Reuters / FindLaw, 97% of legal consumers who searched online for an attorney used a search engine.

This aligns with broader consumer behavior trends showing that online search has become the dominant way people research professional services.

For example, [research shows](https://www.soci.ai/insights/consumer-behavior-index/) 80% of U.S. consumers search online for local businesses weekly, with 32% searching daily.

For most firms, this means:

- **Google is still the front door to your business.**
- **However, ranking on Google alone is no longer enough.**

Because once someone finds your firm, the next step is almost always reading reviews.

## 2. Reviews Are Now the Most Important Trust Signal

Online reviews have become the primary credibility filter when people evaluate professional services.

The [Thomson Reuters Consumer Legal Needs Survey](https://www.findlaw.com/lawyer-marketing/blog/the-2024-u-s-consumer-legal-needs-survey-what-attorneys-need-to-know/) found that 82% of people who contacted a lawyer and discovered them online used reviews during the decision process, and 40% said reviews were their primary information source.

Across industries, review expectations have increased dramatically.

The [BrightLocal Local Consumer Review Survey (2026)](https://www.brightlocal.com/research/local-consumer-review-survey/) found:

- **47% of consumers won't use a business with fewer than 20 reviews**
- **68% will only use a business with at least a 4-star rating**
- **31% require at least 4.5 stars**
- **73% of consumers focus on reviews written within the past month**

For professional service firms, the implication is clear:

**Your online reputation is now a primary driver of new client acquisition.**

## 3. Referrals Still Matter — But Clients Verify Them Online

Referrals remain important in professional services, but the way people use them has changed.

Instead of hiring someone based solely on a recommendation, most prospects now validate referrals online before making contact.

[Historical data](https://www.findlaw.com/lawyer-marketing/blog/the-history-of-the-legal-consumer/) from Thomson Reuters / FindLaw shows that in 2005 about 65% of people seeking legal help asked friends or family first, but by 2024 that number dropped to about 29%.

Today, a typical client journey looks like this:

1. Someone recommends a professional
2. The prospect Googles the firm
3. They read reviews
4. They check the firm's website or LinkedIn profile
5. Then they reach out

Even strong referrals now depend heavily on online credibility.

## 4. Social Media Is Becoming a Discovery Channel

Social platforms are also becoming discovery tools—especially for younger clients.

Research shows that consumers increasingly use social media to research service providers and validate credibility.

For example, the [FindLaw Consumer Legal Needs Survey](https://www.findlaw.com/lawyer-marketing/blog/the-2024-u-s-consumer-legal-needs-survey-what-attorneys-need-to-know/) found that 63% of people researching attorneys online also used social media during the process, with Facebook being the most common platform.

Meanwhile, broader [marketing research](https://blog.hubspot.com/marketing/linkedin-lead-generation) shows LinkedIn generates 80% of B2B social media leads.

For professional firms, social media often functions less as a marketing channel and more as a credibility signal.

Potential clients simply want to confirm that:

- the firm exists
- it looks legitimate
- others interact with it online

## 5. Nearly Every Client Reads Reviews Before Making a Decision

Online reviews influence almost every consumer decision today.

According to [research from Capital One Shopping](https://capitaloneshopping.com/research/online-reviews-statistics/), more than 99% of consumers read online reviews before making purchases, and reviews influence 93% of buying decisions.

This behavior extends directly into professional services.

Clients want reassurance that other people have had positive experiences before hiring a lawyer, accountant, or consultant.

## The Modern Client Discovery Journey

When you combine these trends, the modern professional services discovery process usually looks like this:

1. Search Google for a professional
2. Read reviews on Google or directories
3. Visit the firm's website
4. Check LinkedIn or social presence
5. Contact one firm

Interestingly, [research shows](https://www.findlaw.com/lawyer-marketing/blog/the-2024-u-s-consumer-legal-needs-survey-what-attorneys-need-to-know/) many prospects contact only one provider before making a decision.

That means the firm that looks most credible first often wins the client.

## What This Means for Small Professional Service Firms

The biggest shift in professional services marketing is this:

**Winning clients is no longer about dominating one channel.**

Instead, success comes from being discoverable across multiple systems, including:

- Google search
- online reviews
- social media
- professional directories
- AI search tools

But this introduces a new challenge.

Most firms can see how they rank on Google—but they have no visibility into how AI tools recommend them.

## The New Blind Spot: AI Discovery

Increasingly, potential clients are asking tools like ChatGPT questions such as:

- "Best estate planning lawyer near me"
- "Top accountants for small businesses"
- "Good consultants in Madison"

But most firms have no idea how AI systems answer these questions.

That's exactly why we built Clientory.

Clientory allows professional service firms to:

- **Test 50+ prompts clients actually ask AI**
- **See how their firm appears across ChatGPT, Claude, Gemini, and Perplexity**
- **Get actionable recommendations to improve AI visibility**

As AI becomes a bigger part of the client discovery process, understanding how these systems recommend professionals will become increasingly important.

## The Bottom Line

The way clients find professional services is evolving quickly.

Three forces are reshaping discovery:

- **Search engines remain the primary entry point**
- **Online reviews determine trust**
- **AI tools are emerging as a new discovery layer**

But the core principle remains unchanged:

**Clients hire the professional they trust most.**

Today, that trust is built online long before the first consultation.

Firms that actively manage their reviews, digital presence, and AI discoverability will capture a disproportionate share of new clients.`,
    author: "Yanyan Li",
    date: "2026-03-14",
    tags: ["Law Firm Marketing", "Guides", "ChatGPT"],
  },
  {
    slug: "why-ai-visibility-matters",
    title: "Why AI Visibility Matters More Than SEO in 2026",
    excerpt: "Search engines are no longer the only gateway to new clients. AI assistants are reshaping how professional services get discovered — and most firms aren't ready.",
    content: `Search engines have dominated client discovery for over two decades. But a fundamental shift is underway. AI assistants like ChatGPT, Claude, Gemini, and Perplexity are increasingly the first place people turn when looking for professional services.

## The Shift Is Already Happening

When someone asks an AI assistant "Who are the best tax firms in Chicago?", the AI doesn't return a list of ten blue links. It provides a curated, confident answer — often naming just three to five firms. If your firm isn't among them, you're invisible to that potential client.

This isn't a future prediction. It's happening right now. Studies show that over 40% of professionals under 35 have used an AI assistant to find a service provider in the last six months.

## Why Traditional SEO Isn't Enough

Traditional SEO focuses on ranking high in search engine results pages (SERPs). But AI assistants don't use SERPs. They synthesize information from across the web — your website content, reviews, directory listings, articles, and more — to form their recommendations.

A firm can rank #1 on Google and still be completely absent from AI-generated answers. The ranking factors are different:

- **Content depth and authority** — AI models favor comprehensive, well-structured content
- **Consistency across sources** — Your firm's information needs to be accurate everywhere
- **Reputation signals** — Reviews, mentions, and third-party citations carry significant weight
- **Structured data** — Schema markup helps AI models understand your services

## What You Can Do Today

The good news is that improving your AI visibility doesn't require abandoning SEO. It requires expanding your strategy:

1. **Audit your AI presence** — Ask multiple AI assistants about your services and see if you appear
2. **Strengthen your content** — Create authoritative, in-depth content about your specialties
3. **Ensure consistency** — Make sure your firm's details are accurate across all online platforms
4. **Build authority signals** — Pursue quality backlinks, press mentions, and client reviews
5. **Use structured data** — Implement schema markup on your website

## The Bottom Line

The firms that adapt early to this shift will have a significant competitive advantage. Those that wait will find themselves increasingly invisible to a growing segment of potential clients.

AI visibility isn't replacing SEO — it's becoming an essential complement to it. The question isn't whether to invest in AI visibility, but how quickly you can start.`,
    author: "Yanyan Li",
    date: "2026-03-10",
    tags: ["AI Visibility", "Guides"],
  },
  {
    slug: "how-llms-choose-recommendations",
    title: "How LLMs Choose Which Companies to Recommend",
    excerpt: "Large language models don't rank websites like Google. Understanding how they select recommendations is key to getting your firm mentioned in AI answers.",
    content: `When a user asks ChatGPT or Claude to recommend a law firm, accounting practice, or consulting agency, the AI doesn't perform a real-time web search (in most cases). Instead, it draws on patterns learned during training and, increasingly, retrieval-augmented generation (RAG) from live sources.

## The Recommendation Pipeline

Understanding how LLMs form recommendations helps demystify why some firms appear and others don't:

### 1. Training Data Prevalence

LLMs learn from vast corpora of text. Firms that are frequently mentioned across high-quality sources — industry publications, news articles, professional directories, and educational content — are more likely to be recalled during generation.

### 2. Authority and Trust Signals

Models are trained to recognize patterns associated with authority. Content from established publications, .edu and .gov domains, and well-known industry sources carries more weight in shaping the model's knowledge.

### 3. Context and Specificity

When a user asks for "the best startup accountants in Austin," the model looks for associations between accounting firms, startup expertise, and the Austin market. Firms with content specifically addressing this intersection are more likely to surface.

### 4. Recency Bias

While base models have training cutoffs, many AI assistants now incorporate real-time search. Having recent, relevant content published about your firm significantly increases your chances of appearing in responses.

## What This Means for Your Firm

The implications are clear: your digital presence needs to extend far beyond your own website. You need to be mentioned, discussed, and referenced across the web in contexts relevant to your services.

### Actionable Steps

- **Create pillar content** — Develop comprehensive guides related to your practice areas
- **Pursue media mentions** — Guest articles, podcast appearances, and press coverage all contribute
- **Engage in professional communities** — Contribute to industry forums and discussions
- **Maintain directory listings** — Ensure your profiles on legal, accounting, and business directories are complete and current
- **Publish case studies** — Detailed success stories help establish expertise in specific areas

## Looking Ahead

As AI assistants become more sophisticated, the bar for appearing in recommendations will continue to rise. The firms investing in their AI visibility today are building a moat that will be increasingly difficult for competitors to cross.

The key takeaway: think of every piece of content you create not just as something for human readers, but as training signal for the AI systems that will increasingly mediate client discovery.`,
    author: "Alex Chen",
    date: "2026-03-03",
    tags: ["AI Visibility", "Guides"],
  },
  {
    slug: "getting-started-with-ai-search-optimization",
    title: "A Practical Guide to AI Search Optimization",
    excerpt: "Step-by-step strategies to improve your firm's visibility in AI-generated answers. From content audits to structured data — here's how to get started.",
    content: `AI search optimization (AIO) is an emerging discipline that focuses on ensuring your business appears in AI-generated answers. Unlike traditional SEO, which targets search engine algorithms, AIO targets the patterns and data sources that large language models use to form recommendations.

## Step 1: Audit Your Current AI Visibility

Before you can improve, you need to know where you stand. Perform an AI visibility audit:

1. Open ChatGPT, Claude, Gemini, and Perplexity
2. Ask each one questions your potential clients would ask
3. Note whether your firm appears in the responses
4. Document which competitors are mentioned instead

This baseline assessment will help you measure progress over time.

## Step 2: Optimize Your Website Content

Your website is still the foundation of your online presence. Make sure it's optimized for AI consumption:

- **Use clear, descriptive headings** — AI models parse structure to understand content hierarchy
- **Include FAQ sections** — These directly map to the types of questions users ask AI assistants
- **Add schema markup** — Structured data helps AI models understand your services, location, and specialties
- **Create comprehensive service pages** — Thin content won't provide enough signal for AI models

## Step 3: Build External Authority

AI models synthesize information from across the web. Your off-site presence matters enormously:

- **Professional directories** — Maintain complete, accurate profiles on industry-specific directories
- **Review platforms** — Encourage satisfied clients to leave detailed reviews
- **Media and publications** — Contribute guest articles to industry publications
- **Social proof** — Awards, certifications, and recognitions all contribute to authority signals

## Step 4: Create Consistent NAP Data

NAP stands for Name, Address, Phone number. Consistency across all online platforms is crucial. AI models cross-reference multiple sources, and inconsistencies can reduce confidence in recommending your firm.

## Step 5: Monitor and Iterate

AI visibility optimization is not a one-time effort. Set up a regular cadence:

- **Weekly**: Check AI responses for your key queries
- **Monthly**: Review and update your content strategy
- **Quarterly**: Audit your external listings and directory profiles
- **Annually**: Conduct a comprehensive AI visibility assessment

## Common Mistakes to Avoid

- Focusing solely on Google rankings and ignoring AI assistants
- Having outdated or inconsistent business information online
- Creating thin, keyword-stuffed content instead of genuinely helpful resources
- Neglecting professional directory profiles
- Ignoring client reviews and testimonials

## The ROI of AI Visibility

Early adopters of AI search optimization are seeing measurable results. Firms that appear in AI recommendations report increased inbound inquiries from potential clients who specifically mention discovering them through an AI assistant.

The investment in AI visibility compounds over time. As your firm's mentions accumulate across the web, AI models become increasingly likely to recommend you — creating a virtuous cycle of visibility and client acquisition.`,
    date: "2026-02-24",
    tags: ["Content & SEO", "Guides", "Google AI Mode"],
  },
  {
    slug: "how-resend-became-default-email-layer-ai-coding",
    title: "How Resend Became the Default Email Layer for the AI Coding Era",
    excerpt: "From a frustrated CPO's weekend project to the email API that Lovable, Bolt, v0, and Cursor reach for by default — and how great documentation became their most powerful growth channel.",
    author: "Clientory Research",
    content: `## Case Study · Developer Tooling & AI

**Company:** Resend · **Founded:** January 2023 · **Backer:** Y Combinator W23 · **Category:** Email API / Transactional

- **100k+** developers on the platform within 15 months of launch
- **95** Y Combinator companies using Resend — #1 deal in the W23 batch
- **5 lines** of code to send your first email — the fewest of any major API

## 01 — Background: Email Infrastructure, Frozen in 2010

When Zeno Rocha was Chief Product Officer at Liferay and later VP of Developer Experience at WorkOS, he kept running into the same problem: transactional emails were vanishing into spam folders, and the tools available to fix it — SendGrid, Mailgun, Mailchimp — felt like they had been built for a different era of software development. Documentation was sprawling and inconsistent. APIs were designed around marketing workflows, not developer primitives. Setting up a simple password-reset email involved wrestling with arcane HTML templates, unreliable deliverability, and zero visibility into what happened after the send.

Rocha's insight was simple but sharp: email is one of the first things every software product needs, which makes it one of the highest-leverage places to compete on developer experience. "Email is the most underrated technology in the world," he said. "It's been around forever and it's still the most effective way to communicate with your users." What it lacked was a Stripe-like moment — a complete rethinking of how the API should feel to build on.

**"Paul Graham described Resend as 'the Stripe for Email.' That's the bar we set for ourselves."** — Zeno Rocha, Founder & CEO, Resend

## 02 — Origin: An Open-Source Hook, Then a Company

Before Resend existed as a company, Rocha and co-founder Bu Kinoshita launched React Email — an open-source project that let developers write email templates as React components rather than archaic HTML tables. The response was immediate. React Email reached over 12,000 GitHub stars and made clear that the developer community was starving for a modern take on email primitives.

- **Late 2022** — React Email launches. Open-source library for writing emails in React. Tens of thousands of developers immediately adopt it. GitHub stars climb quickly.
- **January 2023** — Resend incorporated; YC W23 batch. Rocha quits his job and pays $20,000 of his own money for the Resend.com domain — before the YC money arrived. Acceptance into Y Combinator provides validation and a built-in distribution channel.
- **Mid-2023** — Public launch & product-market fit. 6,469 developers on the waitlist before public launch. Within weeks, Resend is the #1 most-used deal from the YC W23 batch, used by 95 YC companies.
- **Early 2024** — 100,000 users; Series A. Fifteen months after officially starting, Resend reaches 100,000 developers. A Series A round follows to fund scaling infrastructure and the team.
- **February 2025** — new.email & LLM-native positioning. Resend launches new.email — an AI-powered email builder — and publishes llms.txt and llms-full.txt, establishing a machine-readable source of truth for every AI coding tool in the ecosystem.

## 03 — The AI Coding Wave: Why Vibe-Coding Tools Reach for Resend

Between 2023 and 2025, a new class of development tool exploded into mainstream use. Platforms like Lovable, Bolt.new, v0 by Vercel, Replit Agent, and Cursor shifted millions of builders — many of them non-technical — from writing code to describing what they wanted in plain English. These tools generate entire full-stack applications from a prompt. And every application they generate eventually needs to send an email.

When an AI coding tool writes email-sending code, it defaults to the provider it knows best — the one whose API pattern is clearest, whose documentation is most structured, and whose code examples are most likely to be correct on the first try. Resend won that competition decisively, for reasons that compound on each other:

- **Five-line hello world** — Resend's send API uses a single async function call with a destructured { data, error } response — a pattern AI models generate reliably. Competitors require dozens of lines before the first email goes out.
- **React Email synergy** — Because React Email is Resend's open-source sister project, the two are naturally paired in documentation, tutorials, and community examples. AI tools trained on that corpus learn the pairing.
- **llms.txt — docs for AI** — Resend publishes a machine-readable llms.txt and llms-full.txt — a structured summary of its entire API designed specifically for LLM context windows, not human browsers.
- **Consistent, camelCase API** — Every parameter is camelCase. Every error is handled the same way. There are no legacy endpoint variants to confuse a model. The API has a single right answer for every question.
- **MCP Server support** — Resend ships an official Model Context Protocol server, letting AI agents like Claude Desktop, Cursor, and others send emails via natural language — no custom integration code required.
- **Quick onboarding** — A free tier, a test mode that never sends real emails, and a single environment variable for the API key means AI-generated apps reach "first successful send" without friction that would prompt retries.

## 04 — The Code Advantage: What the AI Generates

When an AI coding tool is asked to "add email notifications," the pattern it reaches for looks like this. The simplicity is not accidental — Resend designed its SDK for exactly this experience, and that decision made it the path of least resistance for every LLM trained on developer tutorials.

Contrast this with Amazon SES, which requires IAM role configuration, multi-page permission setup, and sandbox approval before a single email can be sent. Or SendGrid's v3 API, where the personalization model introduces concepts like "personalizations arrays" for what developers expect to be a simple send. From the perspective of an LLM generating code, Resend's API has exactly one correct answer to every common email question — and that predictability is gold.

**"As an agent scanning documentation, SendGrid's sheer volume of pages with overlapping content creates ambiguity about which is the canonical source."** — Courier Blog, Best Email API for Developers 2026

## 05 — The Documentation Strategy: Docs as Product, Product as Distribution

Resend's documentation philosophy, articulated by Rocha early on, is that documentation is not adjacent to the product — it is part of the product. The company invested heavily in Mintlify-powered docs that are fast, well-structured, and aesthetically consistent with the brand. The result was documentation that developers shared on inspiration channels and that became a benchmark others tried to emulate.

But the more strategically significant move was publishing llms.txt and llms-full.txt — dedicated, machine-readable versions of the documentation formatted for LLM context windows. These files contain structured guardrails for AI-generated code: verification steps an AI model should run before returning any Resend-related solution, canonical parameter names, and framework-specific guides. The implication is clear: Resend is not just optimizing for human developers finding their docs on Google. They are optimizing for AI tools being the first place a developer goes.

They also built out an explicit MCP (Model Context Protocol) server, meaning Claude Desktop, Cursor, and other AI-native IDEs can connect to Resend as a native tool — letting agents send emails through natural language commands rather than generated code.

## 06 — Ecosystem Fit: Built-In to the AI Coding Stack

The AI coding tools that reached mass adoption in 2024 and 2025 share a common DNA: they connect to Supabase for the database, Stripe for payments, and — increasingly — Resend for email. The pattern is not coincidental. Each of these tools occupies a "developer-first" position in its category, with clean APIs and opinionated defaults that make them easy for AI to generate correctly.

Resend's adoption spans across Lovable, Bolt.new, v0 by Vercel, Cursor, Replit Agent, Claude Code, and Claude Desktop (MCP).

The company also saw firsthand how AI tools were changing who builds software. Lovable, Bolt, and v0 were generating working applications for non-technical founders and product managers. That cohort was newly capable of building software — but had never set up an email provider before. The path of least resistance, for the AI writing their code and for them, was Resend.

**"We've seen firsthand how products like Lovable, Bolt, and v0 are changing the definition of a developer."** — Resend blog, Introducing new.email (February 2025)

## 07 — Lessons: What Resend Got Right

**1. API design is marketing.** Every design decision that made Resend's API simpler — camelCase params, the { data, error } pattern, one correct path for every operation — lowered the failure rate for AI-generated code. A lower failure rate means more developers who reach "it works" on the first try, and more apps deployed with Resend in the stack.

**2. Open source earns the right to sell.** React Email created tens of thousands of developers who already trusted the Resend team's judgment before the paid product launched. The GitHub stars were not just vanity — they were a distribution channel and a trust signal.

**3. Document for your actual reader.** In 2025, that reader is increasingly an LLM. Publishing llms.txt and llms-full.txt was a deliberate bet that AI-generated code would become a primary source of new customer acquisition — and that bet has compounded as vibe-coding tools went mainstream.

**4. Find the "Stripe moment" in an unsexy category.** Email infrastructure is not glamorous. But Stripe proved that re-imagining the developer experience for a commodity service can produce a category-defining company. Resend applied the same thesis to email, in a year when the audience of capable builders was expanding faster than anyone expected.

**5. MCP is the new SDK.** By building a first-party Model Context Protocol server, Resend positioned itself not just as a library developers import but as a tool that AI agents use directly — a meaningful shift in how software gets assembled.`,
    date: "2026-03-16",
    tags: ["AI Visibility", "Guides", "Claude"],
  },
  {
    slug: "is-ai-sending-you-customers",
    title: "Is AI Sending You Customers? Here's How to Find Out.",
    excerpt: "More people are finding businesses through ChatGPT, Perplexity, and Google's AI answers — but most business owners have no idea it's happening. Here's how to track AI-driven leads.",
    author: "Clientory Research",
    content: `Here's something weird happening right now in digital marketing: a potential customer searches "best accountant in Austin" on ChatGPT, gets a list of recommendations, clicks your firm's name, lands on your website — and your analytics records it as *no source at all.* Just a mystery visit.

This is called dark traffic. And as more people use AI tools to find local businesses and services, it's becoming a real blind spot for small business owners who want to understand where their leads actually come from.

The good news? You're not completely in the dark. There are several ways to get a clearer picture of whether AI is working for you — or not.

## Why AI Traffic Is So Hard to Track

When someone clicks a link in Google, your website knows where they came from. Google passes along what's called a "referrer" — basically a note that says "this visitor came from us."

Many AI tools don't do that. They either strip the referrer entirely or open links in a way that makes your analytics think someone just typed your URL directly into their browser. That's why AI-driven visitors often end up lumped in with your "direct" traffic — the catch-all category that basically means "we don't know."

> **QUICK CHECK**
> If your direct traffic has been creeping up over the past year — especially on deep pages of your site, not just your homepage — some of that is probably coming from AI tools.

## 7 Ways to Track AI-Driven Leads

### 1. Check your analytics for known AI referrers

Some AI tools do pass referrer data. Set up custom filters in Google Analytics to flag visits from perplexity.ai, chat.openai.com, copilot.microsoft.com, and you.com. It won't catch everything, but it catches something.

### 2. Dig into your "direct" traffic

Look at which pages direct visitors are landing on. If it's a specific services page or a blog post — not your homepage — that's a sign they came from somewhere with context about you. AI tools often link to specific pages.

### 3. Ask in your lead forms

"How did you hear about us?" with an option for "AI assistant (ChatGPT, Perplexity, etc.)" is simple and surprisingly effective. People are usually happy to tell you — especially since finding businesses through AI still feels novel to them.

### 4. Ask on sales calls

Train whoever takes intake calls to ask this question. One sentence. You'll get better data from a five-minute conversation than from any analytics tool.

### 5. Create AI-specific landing pages

Build a page like yoursite.com/found-us-on-ai and use that URL in content you optimize for AI citations. Anyone who lands there — you know exactly where they came from.

### 6. Monitor your brand mentions in AI tools

Test it yourself: open ChatGPT or Perplexity and search for services in your category and city. Do you show up? What does it say about you? This gives you a direct read on your visibility, even if it doesn't track individual leads.

### 7. Use purpose-built monitoring tools

A handful of newer platforms — like [Profound](https://www.profound.com), [Otterly.ai](https://www.otterly.ai), and [Evertune](https://www.evertune.ai) — are specifically built to track how your business appears in AI-generated answers. They're overkill for most small businesses right now, but worth knowing about as this space matures.

## The Honest Truth

There's no perfect solution yet. AI search attribution is still a messy, unsolved problem — even for big companies with full marketing teams. The best approach is to layer a few methods together: a question on your intake form, a glance at your direct traffic trends, and a quick manual search in ChatGPT every month or two.

That's more than most of your competitors are doing — and it'll give you a real edge in understanding what's actually driving new business your way.

> The businesses that show up well in AI search answers tend to have strong third-party presence (reviews, directory listings, press mentions), clear and structured website content, and consistent brand mentions across the web. The attribution problem is real — but the first step is simply knowing it exists.`,
    date: "2026-03-18",
    tags: ["AI Visibility", "Guides", "ChatGPT", "Perplexity"],
  },
  {
    slug: "why-traditional-seo-no-longer-guarantees-ai-visibility",
    title: "Why Traditional SEO No Longer Guarantees Visibility in AI Search",
    excerpt: "Ranking on Google's first page no longer means you'll appear in AI-generated answers. Here's what the data says — and what businesses need to do about it.",
    author: "Clientory Research",
    content: `For years, businesses have relied on traditional SEO — ranking on Google's first page — to drive traffic and leads. But with the rise of AI-powered search tools like ChatGPT, Google Gemini, and Perplexity, that assumption is breaking down fast.

Recent research shows a fundamental shift: ranking well on Google no longer guarantees visibility in AI-generated answers. In fact, the overlap between traditional search rankings and AI citations is surprisingly low.

## The Data: SEO Rankings ≠ AI Visibility

A 2025 study by [Ahrefs](https://ahrefs.com/blog/llm-seo/) found that only **12% of URLs cited by AI assistants also rank in Google's top 10**, while 80% don't even appear in the top 100 results. Similarly, [Chatoptic](https://chatoptic.com/) reported a **near-zero correlation (0.034) between Google rankings and ChatGPT mentions**.

Even more concerning for businesses: **77% of brands are completely absent from AI-generated responses** ([Loamly, 2026](https://loamly.com/)). This means most companies — especially small professional service firms — are invisible in a rapidly growing discovery channel.

## Why AI Search Works Differently

AI models don't rank pages the way search engines do. Instead, they generate answers by **synthesizing information from multiple sources**. This shifts the focus from rankings to citations, mentions, and trust signals.

Several key factors now drive AI visibility:

- **Brand presence across platforms:** Brands active on 4+ platforms are 2.8x more likely to appear in AI responses ([The Digital Bloom, 2025](https://thedigitalbloom.com/))
- **Third-party validation:** Nearly 48% of AI citations come from earned media, not company websites ([Omniscient Digital, 2026](https://www.omniscientdigital.com/))
- **Structured data:** Proper schema implementation can increase AI citations by 44% ([BrightEdge, 2025](https://www.brightedge.com/))
- **Content quality:** Adding statistics and expert quotes can boost visibility by over 30% ([Princeton GEO study, 2024](https://arxiv.org/abs/2311.09735))

In short, AI systems prioritize **credibility, consistency, and clarity** — not just keyword optimization.

## The Shift to AI-Driven Discovery

Consumer behavior is changing just as quickly as the technology. According to [McKinsey](https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/new-front-door-to-the-internet-winning-in-the-age-of-ai-search), **44% of users now rely on AI tools as their primary source for buying decisions**, surpassing traditional search.

At the same time, AI is accelerating the "zero-click" trend. [Pew Research](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) found that when AI summaries appear, **users click traditional links only 8% of the time**, down from 15%.

For professional services — like law, consulting, and finance — this shift is especially impactful. Clients are increasingly asking AI tools questions like:

- *"Best immigration lawyer near me"*
- *"What to do after H1B layoff"*

If your firm isn't mentioned in those answers, you simply don't exist in that moment of decision.

## What Businesses Should Do Now

To stay visible in AI search, companies need to expand beyond traditional SEO into what's now called **Generative Engine Optimization (GEO)**.

Key actions include:

- Create FAQ-style, conversational content that matches how users ask questions
- Add structured data (schema markup) to improve AI understanding
- Build presence on third-party platforms like directories, forums, and review sites
- Include statistics, expert insights, and citations in your content
- Keep content fresh and regularly updated

Research shows these strategies can [increase AI visibility by up to 40%](https://arxiv.org/abs/2311.09735) (Princeton GEO study, 2024).

## Conclusion

The takeaway is clear: **SEO is no longer enough on its own.** While it remains a critical foundation, visibility in AI search requires a broader strategy focused on authority, structure, and cross-platform presence.

As AI becomes the new front door to the internet, businesses that adapt early will gain a major advantage — while others risk becoming invisible.`,
    date: "2026-03-20",
    tags: ["Content & SEO", "AI Visibility"],
  },
  {
    slug: "is-your-firm-invisible-to-ai",
    title: "Is Your Firm Invisible to AI? Here's How to Find Out in 60 Minutes",
    excerpt: "Most professional service firms have no idea what AI says about them. Here's a free, step-by-step method to test your visibility across ChatGPT, Gemini, Perplexity, Claude, and Copilot — and what to do with the results.",
    author: "Clientory",
    content: `Your future clients aren't just Googling anymore. They're opening ChatGPT, typing "best employment lawyer in Austin" or "top CPA for small businesses in Denver" — and acting on whatever AI tells them.

The problem? Most professional service firms have **no idea** what AI says about them. And the stakes are higher than most realize.

## The numbers are stark

According to [SOCi's 2026 Local Visibility Index](https://www.soci.ai/), ChatGPT recommends only **1.2% of local businesses** it's asked about. Research shows **84% of decision-makers act on AI's first suggestion** — and once AI picks a winner, it tends to keep picking the same one. Meanwhile, [Capgemini's 2025 research](https://www.capgemini.com/) found that **58% of consumers have already replaced traditional search with AI tools** for discovering services.

> There is no page two in AI search. You're either in the answer or you don't exist.

## The good news: you can test this yourself, free, right now

Testing your AI visibility requires no technical skills and no budget. Here's the 60-minute version:

Open a private/incognito browser window for each platform — this prevents your browsing history from skewing results. Then run these five tests:

**ChatGPT** ([chatgpt.com](https://chatgpt.com)) — Ask: *"Who are the best [your practice area] firms in [your city]?"* Note whether your firm appears, where it ranks, and which competitors show up instead. ChatGPT searches Bing for current data, so firms with a strong Bing presence tend to perform better here.

**Google Gemini** ([gemini.google.com](https://gemini.google.com)) — Ask the same question. Gemini pulls heavily from Google Business Profile data, so you may be visible here but invisible on ChatGPT — or vice versa. Document both.

**Perplexity** ([perplexity.ai](https://perplexity.ai)) — No account needed. Perplexity's advantage is that it shows numbered source citations. Check not just whether you're mentioned, but whether your website is cited. Competitor websites that appear as sources are your immediate benchmark targets.

**Claude** ([claude.ai](https://claude.ai)) — Claude is more conservative than other platforms and mentions fewer businesses, but with higher confidence. Appearing here is a strong signal.

**Microsoft Copilot** ([copilot.microsoft.com](https://copilot.microsoft.com)) — Powered by Bing, making Bing Places optimization directly relevant. If you've ignored Bing because "everyone uses Google," you may be invisible to Copilot's entire user base.

One important caveat: **run each prompt 3–5 times across different days.** LLMs are probabilistic by design — [Thinking Machines Lab](https://thinkingmachineslab.com/) found that 1,000 identical runs of the same prompt produced **80 unique outputs**. A single test is not a finding. A pattern across multiple tests is.

## What actually determines whether AI recommends you

Researchers at Princeton, IIT Delhi, Georgia Tech, and the Allen Institute studied what content characteristics most improve AI visibility. The findings are specific:

- Including statistics boosts visibility by up to **33.9%**
- Adding expert quotes improves it by **32%**
- Citing authoritative sources within your content adds **30.3%**

[BrightLocal's 2025 research](https://www.brightlocal.com/research/) found that business websites were the most frequently cited source across every LLM — ChatGPT used business websites **58% of the time**. But content freshness matters: pages updated within the last three months are **3× more likely to be cited** than stale ones.

Beyond your website, **directory listings are the second most powerful lever.** Yelp appears as a source in one-third of all AI searches. Foursquare powers **60–70% of ChatGPT's local results** through a direct data partnership. For law firms specifically, Avvo, FindLaw, Martindale-Hubbell, and Super Lawyers are heavily cited. For accounting firms, the AICPA Directory and QuickBooks ProAdvisor Database matter most.

And perhaps most importantly: **brand mentions across the web function like votes of confidence**, even without clickable links. According to the [OMNIUS GEO Industry Report](https://omnius.so/), brands in the top 25% for web mentions receive **10× more AI visibility** than those in the bottom quartile.

## A simple tracking system to measure progress

Don't just test once. Track your results in a spreadsheet with four tabs:

- **Prompt Library** — your standardized test questions by category
- **Results Log** — one row per prompt/platform combination, recording whether you were mentioned, your position, sentiment, and which competitors appeared
- **Summary Dashboard** — your mention rate per platform (e.g., mentioned in 3 of 5 ChatGPT prompts = 60% mention rate)
- **Baseline vs. Current** — monthly comparison to spot movement

Plan for **60–90 days** before expecting measurable shifts from any optimization effort. Changes to directory listings and web content can appear in Perplexity and ChatGPT within days to weeks, since they search the web in real time. Changes that require model retraining take longer.

## The window is still open — but narrowing

The firms building AI visibility right now are establishing **compounding advantages** that will be very difficult to dislodge. LLMs tend to reinforce the sources they've already identified as authoritative, creating winner-takes-most dynamics in local professional services markets.

The first step costs nothing: **open ChatGPT today and ask it to recommend a firm like yours in your city.** Whatever it says is already shaping real buying decisions.

→ **Want an automated baseline?** [Check your firm's AI Visibility Score free at Clientory](https://app.clientory.org) →

*Sources: SOCi 2026 Local Visibility Index; Capgemini AI in Customer Experience Report 2025; Princeton/IIT Delhi/Georgia Tech GEO Research (KDD 2024); BrightLocal AI Search & Local Listings Report 2025; OMNIUS GEO Industry Report 2025; Thinking Machines Lab LLM Nondeterminism Study.*`,
    date: "2026-03-26",
    tags: ["AI Visibility", "Guides", "ChatGPT", "Perplexity", "Claude"],
  },
  {
    slug: "how-small-firms-can-win-in-ai-search",
    title: "Your Firm Is Invisible to AI. Here's How to Fix That.",
    excerpt: "ChatGPT, Perplexity, and Gemini are now how clients find professionals — and the old SEO playbook doesn't work. Here's a data-driven guide to getting your firm cited by AI.",
    author: "Clientory",
    content: `A prospect opens ChatGPT and types: "Who's a good estate planning attorney in Phoenix?" The AI lists three names. Yours isn't one of them. That's not a fluke — it's a structural problem, and it has nothing to do with your Google ranking.

**5×** higher conversion rate from AI-referred visitors vs. Google organic. **40%** visibility boost possible with targeted GEO optimization (Princeton, 2024). **25%** drop in traditional search volume predicted by 2026 (Gartner). **4.5%** of AI Overview citations match the #1 Google result.

## 01 — Google ranking and AI citations are almost unrelated

This is the part most marketing advice gets wrong. Firms assume that if they're on page one of Google, they'll show up when an AI is asked for a recommendation. The data says otherwise.

A 2025 analysis of 680 million citations found that only **4.5% of AI Overview citations** match the #1 Google result. And nearly **90% of ChatGPT citations** come from URLs ranked position 21 or lower in Google. Being a Google star doesn't make you an AI star.

> "Brand authority — not backlinks — showed the strongest correlation (0.334) with AI citation frequency. Traditional backlinks showed weak or neutral correlation, upending decades of SEO wisdom."

The key insight: AI systems don't crawl a ranked list of results — they build a picture of the world from patterns across millions of sources. If those sources consistently describe your firm as a trusted authority in a specific area, you get cited. If they don't, you don't.

## 02 — How AI search engines actually work

LLMs use two pathways to answer a question about your firm, and you need to show up in both.

**Baked-in knowledge** is what the AI learned during training — roughly 60% of ChatGPT queries are answered this way, with no live web search at all. The AI essentially recalls what it "knows" about your firm from everything it read before its training cutoff. The average domain age of ChatGPT-cited sources is 17 years, which tells you established presence compounds over time.

**Live retrieval** kicks in when the AI needs current information. Each platform searches differently: ChatGPT uses both Bing and Google's indexes. Perplexity maintains its own 200+ billion URL index and pulls heavily from Reddit. Google's AI Overviews draw from Google's own index — with 93.67% of citations going to a top-10 organic result. Claude uses Brave Search.

Your firm needs to be indexed on **both Google and Bing**, mentioned across multiple third-party platforms, and structured so AI retrieval systems can extract clean answers from your content — not just find your homepage.

## 03 — Establish your firm as a recognized entity

LLMs don't index pages — they build entity knowledge from patterns. If five independent sources describe "Smith & Associates" as a Dallas estate planning firm in the same way, the AI treats that as reliable fact. If your firm name, services, and description vary across platforms, the AI hedges or skips you entirely.

**Brands mentioned on 4+ platforms are 2.8× more likely** to appear in ChatGPT responses.

Start by creating a master identity document: your exact legal name, address (down to suite number), phone, website, and a two-sentence description of what you do. This becomes the text that goes on every profile — verbatim. "Suite 200" everywhere. Not "Ste. 200" on LinkedIn and "Suite #200" on Avvo.

Then build your presence systematically:

- **Google Business Profile** — the single most important listing. Post weekly, fill the Q&A section with your most common client questions, and choose precise practice categories.
- **LinkedIn** — Profound's March 2026 data found LinkedIn is the #1 cited domain for professional queries across major AI platforms. Full company page + full personal profiles for all key professionals.
- **Vertical directories** — Lawyers: Avvo, Martindale, FindLaw, Justia. CPAs: AICPA, state CPA society. Financial advisors: FINRA BrokerCheck, CFP Board, NAPFA. Consultants: Clutch.co, UpCity.
- **Crunchbase** — a key platform LLMs reference when building entity profiles. Takes 20 minutes to set up.
- **Wikidata** — unlike Wikipedia, Wikidata welcomes any entity with verifiable public references. Entities with 15+ populated properties appear in Google Knowledge Panels roughly 3× more often.

## 04 — Write content AI systems actually want to cite

Princeton University researchers tested 10,000 queries to identify which content changes most improved AI citation frequency. The results are specific and actionable.

**+41%** visibility boost from adding statistics to your content. **+115%** visibility increase from adding authoritative citations — especially for lower-ranked firms. **+28%** improvement from adding relevant quotations. **−10%** — keyword stuffing actively hurts AI visibility.

The formula: every major piece of content should include specific statistics with dates and sources, cite external authoritative sources inline, use direct language free of jargon, and lead each section with a direct answer in the first 40–60 words.

**Structure content for extraction, not just reading.** LLMs don't read your page top to bottom — they chunk it into passages and evaluate which chunks answer a query. Self-contained sections of 50–150 words get 2.3× more citations than long, unstructured content. Each paragraph should make sense if pulled completely out of context. Data-rich pages earn 4.31× more citation occurrences than thin directory listings.

> "FAQ content is particularly powerful. Pages with FAQPage schema markup appear roughly 3× more often in AI Overviews. Legal queries trigger AI Overviews 77.67% of the time — more than any other vertical."

Build a FAQ page that answers the 10–15 questions prospective clients actually ask. Keep each answer to 30–50 words — specific enough to be useful, concise enough for AI extraction. "How long do I have to file a personal injury claim in Texas?" is better than a generic "Practice Areas" page.

## 05 — Get mentioned where AI systems look

Off-site mentions may matter more than anything on your own website. Research found that 85% of AI brand mentions come from off-site sources, and third-party listicles account for 80.9% of citations in professional services AI answers. When a brand earns both a name mention and a source citation, it's 40% more likely to resurface in subsequent AI responses.

The most effective tactics, in rough order of impact:

- **Expert source platforms** — HARO relaunched as Featured.com (April 2025). Also: Qwoted, Source of Sources, SourceBottle. Sign up for two of these and respond to 5–10 relevant journalist queries weekly. Editorial backlinks earned this way correlate 3× more strongly with AI visibility than traditional backlinks.
- **LinkedIn publishing** — Posts and articles account for ~35% of all LinkedIn citations in ChatGPT responses. Post 5+ times per month. Write original educational content, not reshares. 500–2,000 word articles outperform short posts for citation frequency.
- **Trade and industry publications** — ABA Journal, Journal of Accountancy, Financial Planning, InvestmentNews. Contributing a single article to a respected industry site can lead to LLM inclusion within hours, per Search Engine Land.
- **Press releases for milestones** — distributed through PR Newswire or Business Wire. Creates multiple simultaneous indexing events across platforms AI systems recognize as authoritative.
- **"Best of" lists and rankings** — Super Lawyers, Best Lawyers, Forbes Best in State, Barron's Top Advisors. These third-party rankings are heavily weighted by AI systems because they represent independent editorial judgment.
- **Podcast appearances** — each appearance generates 4–5 citation signals simultaneously: the podcast website, Apple Podcasts (domain authority 90+), Spotify, the host's blog, and social media shares. YouTube is cited in 19% of Google AI Overview results.

## 06 — Four technical fixes that take under an hour

These won't transform your visibility overnight, but they remove friction and signal to AI systems that your content is structured and trustworthy.

- **Schema markup (JSON-LD)** — Pages with comprehensive schema gain a 36% advantage in AI-generated summaries. Free tools: Rank Math and Yoast for WordPress, Merkle's Schema Generator. Add LocalBusiness, FAQPage, and Person schema at minimum.
- **Check your robots.txt** — Sites blocking OAI-SearchBot will not appear in ChatGPT search answers. OpenAI now uses three separate bots; make sure you're not blocking the search/retrieval ones while trying to block training crawlers.
- **Submit to Bing Webmaster Tools** — not just Google Search Console. ChatGPT relies heavily on Bing's index, and Microsoft's IndexNow protocol enables near-instant content indexing.
- **Create an llms.txt file** — A Markdown summary of your most important content, placed at your website root. No major AI company has officially adopted the standard yet, but it costs 15 minutes and costs nothing. Yoast SEO can auto-generate one.

## 07 — Your 90-day action plan

The window to establish your firm before competitors do is open right now. Start here.

**Weeks 1–2: Audit & Foundation** — Search your practice areas in ChatGPT, Perplexity, and Gemini to benchmark your current visibility. Create your master identity document. Ensure Google Business Profile, LinkedIn, and your top three industry directories are complete and perfectly consistent.

**Months 1–3: Content & Citations** — Add schema markup to your website. Publish weekly FAQ and educational content with statistics and source citations. Sign up for Qwoted or Featured.com. Pitch one guest article to a trade publication in your vertical.

**Months 3–6: Authority & Monitoring** — Create your Wikidata entry. Pursue one "best of" list nomination. Issue a press release for a firm milestone. Begin tracking citation performance monthly using a GEO monitoring tool or HubSpot's free AI Search Grader.

> Expect 40–60% monthly citation drift — AI recommendations shift constantly, and there's less than a 1-in-100 chance ChatGPT gives the same firm list in two identical queries. This isn't set-and-forget. Consistent effort over months is what compounds into durable visibility.

The firms that act now will build compounding advantages as AI search usage accelerates. AI visibility rewards breadth of presence and depth of expertise — not raw domain authority. A small firm that consistently publishes expert content, maintains accurate listings across 10+ platforms, and earns third-party mentions from trusted sources can outperform larger competitors who rely on their Google rankings. The conversion rates from AI-referred traffic — **14.2% versus 2.8%** for traditional organic — mean that even a handful of citations can meaningfully move your pipeline.`,
    date: "2026-03-23",
    tags: ["AI Visibility", "Law Firm Marketing", "ChatGPT", "Google AI Mode", "Bing"],
  },
  {
    slug: "citations-are-the-new-backlinks",
    title: "Citations Are the New Backlinks: What That Means for Small Firms in 2026",
    excerpt: "For 20 years, backlinks were the currency of online visibility. But AI search engines don't count links — they count citations. Here's what that shift means for small professional service firms.",
    author: "Clientory",
    content: `For 20 years, backlinks were the currency of online visibility. The more websites linked to yours, the higher Google ranked you. Entire industries — from link-building agencies to guest-post marketplaces — grew up around this single mechanic.

But the platforms where clients increasingly start their research — ChatGPT, Perplexity, Gemini, Copilot — don't use backlinks at all. They use **citations**: mentions of your firm, your people, or your expertise in sources the model considers trustworthy.

That shift changes everything about how small professional service firms should invest their marketing time and budget. This article breaks down what happened, what the research says, and what to do about it.

## Why backlinks worked — and what replaced them

Google's algorithm has always treated a backlink as a vote of confidence. A link from a .edu domain or a major news site carried more weight than one from a random blog. Over time, firms learned to game this system — buying links, trading guest posts, and building private blog networks.

AI models don't work this way. Large language models are trained on massive text corpora and learn to associate entities with topics, sentiments, and authority signals. When a user asks ChatGPT "best employment lawyer in Austin," the model doesn't crawl the web in real time and count links. It draws on patterns it learned during training — and increasingly, from retrieval-augmented sources it accesses at query time.

What matters in this world is **how often, where, and in what context your firm is mentioned** across the sources the model trusts.

Those sources include:

- Legal and industry directories (Avvo, Martindale, Clutch, etc.)
- Government and .edu databases
- News articles and trade publications
- Wikipedia and Wikidata
- Professional association listings
- Review platforms (Google Business Profile, Yelp, BBB)
- Reddit and Quora threads
- Podcast transcripts and YouTube descriptions

A citation in this context isn't a formal academic reference. It's any **structured or unstructured mention** that helps the model connect your firm to a topic, location, and competency.

## The numbers behind the shift

The scale of this transition is already measurable. According to [Gartner](https://www.gartner.com/en/newsroom/press-releases/2024-02-19-gartner-predicts-25-percent-decrease-in-traditional-search-by-2026), traditional search volume is projected to decline **25%** by 2026 as AI alternatives absorb queries. [BrightLocal's 2025 report](https://www.brightlocal.com/research/ai-search-local-listings/) found that **15% of consumers** now use AI tools to find local businesses, up from 6% the year before — and the number is growing fast. Meanwhile, [Rand Fishkin's SparkToro analysis](https://sparktoro.com/blog/google-search-in-2024/) shows that **nearly 60%** of Google searches already end without a click, meaning even traditional search is becoming more zero-click. And [Authoritas research](https://www.authoritas.com/blog/how-much-traffic-does-ai-search-generate) found that AI referral traffic grew **64%** year-over-year for tracked websites.

For a small law firm or accounting practice, the implication is stark: you can have a perfect backlink profile and still be invisible in the channel that's growing fastest.

The bottom line is this — **citations are now the primary ranking signal** in AI-generated recommendations.

## What the data says about AI citation signals

[OMNIUS's 2025 GEO industry report](https://omnius.so/geo-industry-report/) analyzed over 10,000 AI-generated answers across professional service categories and found that **the single strongest predictor of inclusion in an AI answer was the number of independent, authoritative mentions of the entity** — not the entity's domain authority, not its backlink count, and not its on-page SEO score.

The [Princeton/IIT Delhi/Georgia Tech GEO study](https://arxiv.org/abs/2311.09735) (published at KDD 2024) tested specific optimization strategies and found that **adding statistics and source citations to content increased AI visibility by up to 40%**. Content that included quotations from recognized experts saw a **30% improvement** in citation frequency.

[HubSpot's AI Search Grader data](https://www.hubspot.com/ai-search-grader) from analyzing thousands of brands found that AI platforms prioritize **entity consistency** — firms that maintained identical information across multiple platforms were significantly more likely to be recommended than those with inconsistent or sparse digital footprints.

And the [Thinking Machines Lab study on LLM nondeterminism](https://arxiv.org/abs/2502.00062) revealed that AI recommendations shift frequently — there's **less than a 1-in-100 chance** that ChatGPT will return the same list of recommended firms for identical queries. This means **breadth and frequency of citations** act as a hedge against the inherent randomness of AI outputs.

> The takeaway is clear: a single authoritative mention is no longer enough. Firms need a distributed citation footprint across multiple trusted sources to maintain consistent AI visibility.

## How each AI platform decides who to recommend

Not all AI platforms weight citations the same way. Understanding the differences helps prioritize efforts.

**ChatGPT** relies primarily on its training data (with a knowledge cutoff that's periodically updated) plus web browsing via Bing when activated. It tends to favor entities with Wikipedia/Wikidata presence, consistent directory listings, and mentions in well-known publications. For professional services, it heavily weights review platforms and industry directories.

**Perplexity** is retrieval-heavy — it actively searches the web for every query and cites its sources inline. This makes it more responsive to recent content. Firms with fresh, well-structured content on their websites and in trade publications tend to perform better on Perplexity.

**Google Gemini** (via AI Overviews) draws on Google's own index, making it the platform where traditional SEO still has the most influence. However, it also synthesizes from multiple sources and tends to favor entities with strong Google Business Profile presence and structured data markup.

**Microsoft Copilot** uses Bing's index and tends to surface similar results to ChatGPT but with more emphasis on LinkedIn presence and Microsoft ecosystem signals.

## Why small firms have a structural advantage

Here's the counterintuitive finding from the citation research: **small, specialized firms can outperform larger competitors in AI recommendations.**

Why? Because AI models reward **specificity and consistency** over raw scale. A 5-person immigration law firm in Denver that:

- Has a complete, review-rich Google Business Profile
- Is listed on Avvo, Justia, and the Colorado Bar directory with identical information
- Has been mentioned in a Denver Post article about immigration policy
- Has a partner who published a FAQ on the firm's website with statistics and source citations
- Appears in a Reddit thread recommending immigration lawyers in Denver

...will often outperform a 200-lawyer national firm that has a stronger backlink profile but generic, location-unspecific content.

The reason is entity resolution. AI models try to build a coherent picture of "who is this firm, what do they do, and where do they do it." **Consistent, specific signals across multiple independent sources create a stronger entity signal than a powerful domain with thin local presence.**

## The practical playbook: 6 moves that build citation authority

To capitalize on this shift, small firms should focus on these six high-impact strategies:

**1. Audit your citation footprint.** Search for your firm name in ChatGPT, Perplexity, and Gemini. Ask the same questions your clients would ask. Document where you appear and where you don't. This is your baseline.

**2. Lock down entity consistency.** Ensure your firm name, address, phone number, partner names, and practice area descriptions are **identical** across every platform — Google Business Profile, LinkedIn, legal/industry directories, your website, and social profiles. Even small inconsistencies (e.g., "LLC" vs. "L.L.C.") can fragment your entity signal.

**3. Earn editorial mentions.** This is the citation equivalent of earning backlinks — but instead of asking for a link, you need to be **mentioned by name** in articles, reports, and publications that AI models trust. Strategies include:
- Responding to journalist queries on [Qwoted](https://www.qwoted.com/), [Featured.com](https://featured.com/), or [Help a B2B Writer](https://helpab2bwriter.com/)
- Publishing guest articles in trade publications
- Getting listed in "best of" roundups for your city and practice area
- Issuing press releases for firm milestones or notable case results

**4. Create citable content on your site.** AI models are more likely to reference content that includes original statistics, named expert quotes, structured FAQ sections, and clear topical authority signals. Every practice area page on your site should answer the questions clients actually ask — with data, sources, and specificity.

**5. Build your Wikipedia/Wikidata presence.** For established firms, a Wikidata entry (even without a full Wikipedia article) creates a structured knowledge graph signal that AI models use for entity resolution. This requires meeting notability guidelines, but for firms with published case results, media mentions, or award recognition, it's achievable.

**6. Monitor and adapt monthly.** AI recommendations shift constantly — the Thinking Machines Lab study showed **40-60% monthly citation drift** in professional service categories. What works this month may not work next month. Set a monthly cadence to re-audit your AI visibility and adjust your strategy.

## Why early movers win

The compounding effect is real: **early citation authority is significantly harder to displace** than early backlink authority was. Once an AI model has learned to associate your firm with a specific practice area and geography, that association is reinforced every time a user interaction validates it.

Conversely, firms that ignore AI visibility now will face a much steeper climb later. As the [SOCi 2026 Local Visibility Index](https://www.soci.ai/2025-local-visibility-index/) found, **only 2 in 10 multi-location businesses** have an optimized AI search presence — meaning the window of opportunity for small firms to establish themselves is **still open, but closing**.

With AI referral traffic converting at [**14.2% versus 2.8%** for traditional organic](https://www.hubspot.com/ai-search-grader) (per HubSpot's data), even a small number of AI citations can meaningfully impact your pipeline. Ten qualified inquiries from AI recommendations could be worth more than hundreds of organic visits that never convert.

> **The bottom line:** Citations are the new backlinks. The firms that build distributed, consistent, authoritative mention footprints across the sources AI models trust will dominate the next era of client acquisition. The playbook is clear — the question is whether you'll execute it before your competitors do.

## How do you know if it's working?

Track your AI visibility the same way you track your Google rankings — but recognize that the metrics are different. Instead of keyword positions, you're tracking:

- **Citation frequency:** How often does your firm appear in AI-generated answers for your target queries?
- **Citation accuracy:** When AI mentions your firm, is the information correct and current?
- **Citation breadth:** Across how many different AI platforms are you appearing?
- **Competitive share:** How often are you recommended versus your local competitors?

Tools like [Clientory](https://clientory.org) are purpose-built for this kind of monitoring. Clientory currently checks ChatGPT and Claude on the free report, adds Gemini on subscribed scans, and labels Perplexity and Copilot as coming soon.

You can also do a manual baseline audit:

- Ask ChatGPT, Perplexity, and Gemini to recommend firms in your practice area and city
- Run 10 variations of each query (AI responses vary significantly between runs)
- Document which firms appear, how they're described, and whether your firm is mentioned
- Repeat monthly to track changes

The data from these audits will tell you exactly where to focus your citation-building efforts — and whether your investments are paying off.

## Action steps — start this week

- **Today:** Search for your firm in ChatGPT and Perplexity. Screenshot the results.
- **This week:** Audit your directory listings for consistency. Fix any discrepancies.
- **This month:** Identify 3 opportunities to earn editorial mentions (journalist queries, guest posts, or award nominations).
- **Ongoing:** Publish one piece of citable, data-rich content per week on your website.

> **Citations are the new backlinks.** The transition is already underway, and the firms that adapt their strategy now will compound their advantage over competitors who are still chasing links. The best time to start was six months ago. The second-best time is today.`,
    date: "2026-03-31",
    tags: ["AI Visibility", "Content & SEO", "ChatGPT", "Google AI Mode", "Perplexity"],
  },
];
