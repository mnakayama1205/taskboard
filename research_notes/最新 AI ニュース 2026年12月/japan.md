# Japan AI News, mid-October to early December 2026

Research date: 2026-12-02. About 16 tool calls. Most sources are Japanese news outlets (ITmedia AI+, Nikkei, Kyodo-syndicated regional papers, Yomiuri via ANN) plus Cabinet Office PDFs. Several items come through aggregators or blogs and are marked as such. I fetched no primary government page dated in the window.

## 1. Japanese AI policy (AI Promotion Act, AI Basic Plan, AI Strategy HQ, guidelines, copyright, AISI)

### Takeaway
The biggest policy development in the window: on 2026-11-27 the government presented an expert-panel draft to amend the AI Promotion Act. The draft adds mandatory safety measures, mandatory serious-incident reporting and new penalties for providers of high-performance AI. It would move Japan's "soft law" approach toward binding rules, with a bill targeted for the 2027 ordinary Diet session. Security policy also took on AI: an emergency cyber package built around US frontier models, and a new defense AI vision.

### Cited Findings
- **Background:** Japan's first AI Basic Plan (人工知能基本計画) under Article 18(1) of the AI Act was approved by Cabinet on 2025-12-23. — [Cabinet Office](https://www.cao.go.jp/press/new_wave/20260206.html)
- **Background:** The second AI Basic Plan, "日本AX、より強く、より豊かに", was approved by Cabinet on 2026-07-14. It focuses on adapting to fast-growing agentic AI and strengthening implementation capacity across compute, power, institutions and policy. It also emphasizes AX (AI transformation), "vertical AI" and "physical AI". — [Cabinet Office, plan PDF](https://www8.cao.go.jp/cstp/ai/ai_plan/aiplan_20260714.pdf); [English summary](https://www8.cao.go.jp/cstp/ai/ai_plan/aiplan_g_eng_20260714.pdf)
- **2026-11-27, AI Promotion Act amendment draft:** The government's expert panel presented a draft summary for amending the Act. Its main points:
  - Providers of high-performance AI must take safety measures.
  - When such providers learn of serious adverse effects, they must report them to the national government.
  - The state can require reports after serious accidents, with on-site inspections and administrative dispositions where needed.
  - New penalties cover violations of government orders.
  - Penalties apply to providers with a certain number of domestic users that offer high-performance AI capable of causing serious accidents. They do not apply to users of AI.
  - Plan: public comment, then submission of the amendment bill to the 2027 ordinary Diet session.
  — [Nikkei](https://www.nikkei.com/article/DGXZQOUA278X70X21C26A1000000/); [Hokkaido Shimbun (Kyodo)](https://www.hokkaido-np.co.jp/article/1416454/); [Shikoku Shimbun (Kyodo), 2026-11-27](http://www.shikoku-np.co.jp/national/economy/article.aspx?id=20261127000714); [Dempa Digital](https://dempa-digital.com/article/732182)
  - The exact definitions of "high-performance AI", "serious accident" and the user threshold were not in the sources I could read.
- **2026-10-01:** The Active Cyber Defense law took effect. — [Crypto Briefing, 2026-10-30](https://cryptobriefing.com/japan-us-ai-cybersecurity-package/)
- **2026-10-26:** PM Sanae Takaichi chaired the first Ministerial Meeting on Cybersecurity. As of 2026-10-30 the government planned to add closer cooperation with US AI developers to an emergency cybersecurity package, expected in early November. The goal is access to top-tier US models to find and fix vulnerabilities in public-sector and critical-infrastructure systems. The article names no specific company. — [Crypto Briefing](https://cryptobriefing.com/japan-us-ai-cybersecurity-package/) (secondary source)
- **Background, July 2026:** Japan revised its AI policy guidelines to emphasize collaboration with US AI developers and foreign governments. The Japan-US Cyber Dialogue that month focused on AI for sharing threat information. — [Crypto Briefing](https://cryptobriefing.com/japan-us-ai-cybersecurity-package/)
- **Defense AI vision (Yomiuri, 2026-11-17):**
  - Defense Minister Shinjiro Koizumi announced a revision of the ministry's basic AI policy, to be called the "defense AI vision" and finalized by end-November 2026.
  - Its priorities are keeping human decision-making authority and responsibility, using data to protect Japan, and balancing speed of deployment with safety.
  - It replaces the 2024 policy, which focused on target detection and identification.
  - AI will go into the ASDF's automated air surveillance and control system in March 2027.
  - AI promotion measures will be added to the three security documents due for revision in December 2026.
  — [Asia News Network / Yomiuri](https://asianews.network/japans-defence-ministry-to-adopt-defence-ai-vision-policy-starting-this-month/)
- **Mid-October 2026 (approx.; source dated relative to ~2026-11-28):** Digital Minister Toshiharu Furukawa said the government had asked Anthropic to consider Japan as a data-center location and offered support. — [aggregated in search results, e.g. Yahoo Finance](https://finance.yahoo.com/technology/ai/articles/anthropic-meta-microsoft-join-ai-143801446.html) (exact date unverified)
- **2026-11-10:** NII (National Institute of Informatics) released free materials on "open AI models", including LLM-jp development methods. — [ITmedia AI+](https://www.itmedia.co.jp/aiplus/article/2611/10/2000003046/)

### Inferences
- The amendment draft marks a shift from the 2025 AI Promotion Act's non-binding, promotion-first design toward a targeted, penalty-backed regime for frontier providers. It applies to foreign providers with large Japanese user bases, which in practice means US labs.
- AI policy in Japan is increasingly framed as security policy: the cyber package, the defense AI vision and the December revision of the security documents. This fits the Takaichi government's priorities.

### Gaps
- I found no specific November AI Strategy Headquarters (人工知能戦略本部) meeting or decision in the window.
- I could not verify whether the emergency cyber package was actually released in early November, or which US labs it names.
- I found nothing in-window on the Agency for Cultural Affairs or copyright/data rules, AISI Japan activities, MIC/METI guideline revisions, or the Digital Agency's "Gennai" (源内) beyond background.

## 2. Japanese company announcements (models, products, investments, data centers, partnerships)

### Takeaway
The headlines were domestic model-building and the push into defense. Sakana AI announced a from-scratch model ("Sakana Sawara") and a defense subsidiary. PFN open-sourced PLaMo 3 Translate, and its CEO argued publicly for sovereign AI. Big-company AI news in the window centered on physical AI and robotics (Toyota, Hitachi, FamilyMart) and on enterprise "AI employee" products (DeNA).

### Cited Findings
- **Sakana AI, from-scratch model:** Announced at a symposium on 2026-10-26.
  - The model is "Sakana Sawara" (provisional name). The pilot "Sawara Small" begins pretraining in December 2026, with weights targeted for release in spring 2027 if the schedule holds.
  - A larger "Sawara Large" is planned, and models of several hundred billion parameters or more are under consideration.
  - It is designed for autonomous agents and will underpin Sakana's products.
  - Sakana's rationale: open-weight model progress and accessible data and methods have lowered costs, and agentic RL-based specialization is promising.
  - No compute or funding figures were disclosed.
  — [ITmedia AI+, 2026-11-13](https://www.itmedia.co.jp/aiplus/article/2611/13/2000003141/)
- **Sakana Defense:**
  - The subsidiary was established 2026-11-27 and announced 2026-11-30. Its president is Ren Ito (Sakana co-founder) and its COO is Motoki Sato.
  - Its focus is defense and intelligence, which Sakana aims to make a core business.
  - Earlier Sakana defense work: an ATLA research institute contract in March 2026 to analyze SDF data, and a Ministry of Defense demonstration contract in July 2026 for "comprehensive analysis" work.
  — [ITmedia AI+, 2026-11-30](https://www.itmedia.co.jp/aiplus/article/2611/30/2000003555/)
- **Preferred Networks, PLaMo 3 Translate:**
  - Released as open weights on 2026-11-05 in four sizes: 0.8B, 2B, 8B and 31B. It runs on-device and is on Hugging Face.
  - The PLaMo Community License allows commercial use for entities with revenue of ¥10B or less.
  - PFN claims "world-top-level" performance, with even the smallest model beating Google TranslateGemma and Tencent Hy-MT2. These are company claims.
  — [ITmedia AI+, 2026-11-05](https://www.itmedia.co.jp/aiplus/article/2611/05/2000002900/)
- **Preferred Networks:** On 2026-10-28, CEO Daisuke Okanohara argued that Japan can and should develop sovereign AI. — [MLex](https://www.mlex.com/mlex/articles/2543289)
- **Background:** PLaMo Translate is used in the government AI project "Gennai". — [Digital Agency](https://www.digital.go.jp/en/news/b27d1af7-c231-4ab3-ad78-fc5408d44504)
- **MUFG:** On 2026-11-17 it partnered with an AI startup co-founded by Prof. Yutaka Matsuo to use "ubiquitous AGI" (遍在型AGI). — [ITmedia AI+](https://www.itmedia.co.jp/aiplus/article/2611/17/2000003260/)
- **Toyota:** On 2026-11-05 it said it will create "Toyota Robotics", a company-wide organization reporting directly to top management, as a "new pillar of business". — [ITmedia AI+](https://www.itmedia.co.jp/aiplus/article/2611/05/2000002927/)
- **Hitachi:** Coverage on 2026-11-24 described its physical-AI approach to a "dormant ¥200 trillion market". — [ITmedia AI+](https://www.itmedia.co.jp/aiplus/article/2611/24/2000003382/)
- **DeNA:** On 2026-11-24 it began selling "AI employees" externally and manages overuse in terms of "overtime hours". — [ITmedia AI+](https://www.itmedia.co.jp/aiplus/article/2611/24/2000003406/)
- **Sakura Internet:** On 2026-11-19 its AI inference platform began offering GLM-5.3-Flash and DeepSeek-V4.1-Flash-1017 free up to 3,000 requests per month. — [ITmedia AI+](https://www.itmedia.co.jp/aiplus/article/2611/19/2000003339/)
- **Fixstars:** On 2026-11-06 it launched open-model serving on domestic GPU servers, starting with DeepSeek-V4.1-Flash-1017. — [ITmedia AI+](https://www.itmedia.co.jp/aiplus/article/2611/06/2000002955/)
- **Noetra:** On 2026-11-04 the domestic AI developer launched a tech blog. — [ITmedia AI+](https://www.itmedia.co.jp/aiplus/article/2611/04/2000002886/)
- **SoftBank / SB OAI Japan:**
  - Background: the JV launched on 2025-11-05, owned 50/50 by OpenAI and SoftBank's C Holdings. It is rolling out "Crystal intelligence" exclusively in Japan in 2026. — [SoftBank Group](https://group.softbank/en/news/press/20251105)
  - Background: on 2026-06-16 the JV announced "Patching as a Service" for critical infrastructure. — [SoftBank](https://www.softbank.jp/en/sbnews/entry/20260618_01)
  - I found no SoftBank announcement in the window.
- **NTT (background):**
  - tsuzumi 2 was announced on 2025-10-20. — [ITmedia](https://www.itmedia.co.jp/aiplus/articles/2510/20/news101.html)
  - On 2026-04-27 NTT unveiled the "AIOWN" platform and a plan to more than triple data-center capacity by FY2033. — [Keitai Watch](https://k-tai.watch.impress.co.jp/docs/news/2104930.html)
- **TEPCO HD:** Reported in late November 2026 to plan ¥10.2 trillion of investment in grids and nuclear power by FY2035, partly to attract AI data centers. — [cbagames weekly summary blog](https://ai.cbagames.jp/2026/11/30/ai-weekly-news-2026-11-30/) (secondary blog, unverified)

### Inferences
- Several domestic players moved toward owning their model stack and positioning it as sovereign or secure: Sakana's Sawara, PFN's open releases, and Team Mirai's Anno arguing that self-hosting foreign models is not "100% safe" ([ITmedia, 2026-11-04](https://www.itmedia.co.jp/aiplus/article/2611/04/2000002853/)).
- At the same time, domestic infrastructure providers (Sakura, Fixstars) are serving Chinese open-weight models (DeepSeek, GLM) on Japanese soil. This puts the "sovereignty" of the model in tension with the sovereignty of the hosting.

### Gaps
- I found no verified in-window announcements from Fujitsu, NEC, Rakuten, LINE Yahoo, SoftBank (SB Intuitions / Sarashina, apart from a Sarashina availability note in "QT-GenAI" without date or primary source) or NTT. Their absence from the ITmedia November archive does not mean they announced nothing. The search budget ran out.

## 3. Foreign AI companies targeting Japan

### Takeaway
US labs deepened their Japan presence on three fronts: data residency (OpenAI's domestic inference), Japanese-language and cyber offerings (Google, ElevenLabs/Kotoba, Anthropic's Claude Duet), and very large data-center talks with JERA and NTT Data. The data-center items are reported negotiations, not signed deals.

### Cited Findings
- **OpenAI:** On 2026-11-11 OpenAI Japan announced that inference inside Japan is available via the API.
  - Only for gpt-6-luna, through the Responses and Chat Completions APIs, on the Standard tier.
  - It requires approval for MAM and ZDR (modified abuse monitoring and zero data retention).
  - Price: $0.10 per 1M input tokens and $0.50 per 1M output tokens.
  — [ITmedia AI+, 2026-11-12](https://www.itmedia.co.jp/aiplus/article/2611/12/2000003129/)
- **ElevenLabs:** On 2026-11-17 it announced the acquisition of Kotoba Technologies.
  - Price: about $100M (~¥15.9B).
  - Kotoba: US-incorporated, founded 2023, 15 employees, a GENIAC grantee, develops the "Koto" voice AI in Tokyo. The Tokyo R&D base will remain.
  - Closing is expected late in Q4 2026.
  - ElevenLabs Japan was founded in April 2025.
  — [ITmedia AI+, 2026-11-19](https://www.itmedia.co.jp/aiplus/article/2611/19/2000003306/)
- **Google Cloud:** On 2026-11-17 it said it will give Japanese government agencies, financial institutions and critical-infrastructure operators early access to cyber-defense AI, including "Gemini 4 Carbon for Cyber". The offer includes free vulnerability assessments for government agencies, internet-disconnected cloud environments and training programs. — [AAIP monthly summary](https://www.aaip.co.jp/journal/ai-news/monthly-2026-11) (secondary; primary not fetched)
- **Anthropic:** On 2026-11-26 the "Claude Duet" agent research preview expanded to Japan, its first expansion outside the US, for paid plans. — [ITmedia AI+](https://www.itmedia.co.jp/aiplus/article/2611/26/2000003483/); [cbagames blog](https://ai.cbagames.jp/2026/11/30/ai-weekly-news-2026-11-30/)
- **Anthropic, Meta and others with JERA (reported ~late Nov 2026):**
  - JERA's global CEO told Nikkei that JERA is negotiating with Anthropic and Meta, and per some reports also Amazon, Microsoft and Google, on AI data centers at Tokyo-area power plants.
  - The first candidate site is the Chiba Thermal Power Station: up to 400 MW, more than $15B, operational around 2028.
  - No contract has been announced.
  — [Yahoo Finance](https://finance.yahoo.com/technology/ai/articles/anthropic-meta-microsoft-join-ai-143801446.html); [The Factum](https://thefactum.ai/articles/de99da85-648f-4be3-8b09-b27e2bd85364)
- **Anthropic and NTT Data, Osaka (reported Oct 2026):**
  - Reports say Anthropic is finalizing talks with NTT Data on an Osaka facility of about $6.3B, around ¥1 trillion, with up to 500 MW, partly open by 2028.
  - Sources differ on the details, and there is no official confirmation.
  — [VOI](https://voi.id/en/technology/598566) (low-quality secondary source)
- **Notion:** A possible leak via Notion's AI chat hit Japanese firms, which reported meeting contents among the possibly exposed data (2026-11-12). On 2026-11-18 Notion executives apologized and explained the response in Japan. — [ITmedia 11-12](https://www.itmedia.co.jp/aiplus/article/2611/12/2000003140/); [ITmedia 11-18](https://www.itmedia.co.jp/aiplus/article/2611/18/2000003299/)
- **Muse:** In November, users reported obtaining dedicated "Muse" AI email addresses in Japan (2026-11-12). Money Forward explained why it passes household-finance data to Muse and ChatGPT (2026-11-26). — [ITmedia 11-12](https://www.itmedia.co.jp/aiplus/article/2611/12/2000003136/); [ITmedia 11-26](https://www.itmedia.co.jp/aiplus/article/2611/26/2000003490/)
- **Microsoft (uncertain date):** It opened a Tokyo AI research facility alongside about ¥440B of investment. The page date ("Nov 19") may be 2025, not 2026. — [News On Japan](https://newsonjapan.com/article/144168.php)

### Inferences
- Both the government (Furukawa's request to Anthropic) and utilities (JERA, TEPCO) are actively courting hyperscaler and frontier-lab data centers, with power availability as Japan's main selling point.
- Domestic inference and data residency are becoming a competitive requirement for selling to Japanese enterprises, especially finance.

### Gaps
- I did not verify primary press releases for Google Cloud, Claude Duet's Japan launch or the JERA talks.
- I found no in-window news on new Japanese-language-specific models from foreign labs.
- I did not check AWS or Oracle Japan investments in the window.

## 4. Enterprise and government adoption trends, public debate and incidents

### Takeaway
Adoption is spreading into physical and frontline work (robots at FamilyMart and Bikkuri Donkey, Shiseido beauty staff, TV drama production) and into local government with explicit guardrails. Public debate centered on unauthorized AI use in content (Pizza-La, GetBackers), AI dependence and data leakage.

### Cited Findings
- **FamilyMart:** On 2026-11-19 it announced full rollout of AI robots for beverage restocking, cutting about 70% of the task time. — [ITmedia](https://www.itmedia.co.jp/aiplus/article/2611/19/2000003329/)
- **Bikkuri Donkey:** On 2026-11-30 it showed footage of its "hamburger robot". — [ITmedia](https://www.itmedia.co.jp/aiplus/article/2611/30/2000003575/)
- **Fuji TV:** On 2026-11-05 it said it is building a setup to use AI in all dramas by about October 2027, starting with "救命病棟24時". — [ITmedia](https://www.itmedia.co.jp/aiplus/article/2611/05/2000002903/)
- **Shiseido:** It uses Gemini to offload non-hospitality tasks from beauty staff (2026-11-20). — [ITmedia](https://www.itmedia.co.jp/aiplus/article/2611/20/2000003336/)
- **SMBC-affiliated SaaS:** It uses vibe coding for per-customer customization (2026-11-06). — [ITmedia](https://www.itmedia.co.jp/aiplus/article/2611/06/2000002933/)
- **Zenken:** It is building an India-based AI talent lab because it cannot hire AI talent in Japan (2026-11-24). — [ITmedia](https://www.itmedia.co.jp/aiplus/article/2611/24/2000003396/)
- **Adachi Ward (Tokyo):** Its AI for drafting council answers is set to say "I don't know" when not confident (2026-11-16). — [ITmedia](https://www.itmedia.co.jp/aiplus/article/2611/16/2000003196/)
- **Regional bank:** Daiko Bank received an on-premises generative AI chat app and a meeting-minutes AI app (November 2026). — [toremaga aggregator](https://news.toremaga.com/topics/generative-ai/) (secondary)
- **Kyoto University:** It published an AI-dependence checklist that says "if any apply, stay away from AI for a while" (2026-11-20). — [ITmedia](https://www.itmedia.co.jp/aiplus/article/2611/20/2000003378/)
- **Incident, Pizza-La:** On 2026-11-06 it apologized for running an unauthorized AI-generated ad in its "Dr.STONE" collaboration. — [ITmedia](https://www.itmedia.co.jp/aiplus/article/2611/06/2000002937/)
- **Incident, GetBackers:** On 2026-11-24 the team apologized over AI use in a voice-comic promo video, saying explanation to and confirmation with the author were insufficient. — [ITmedia](https://www.itmedia.co.jp/aiplus/article/2611/24/2000003424/)
- **Incident, Notion AI chat:** A possible leak affected multiple Japanese companies (see section 3). — [ITmedia](https://www.itmedia.co.jp/aiplus/article/2611/12/2000003140/)
- **Debate:** On 2026-11-04 Team Mirai's Takahiro Anno argued that running foreign models on your own servers is not "100% safe" and stressed the need for domestic models. — [ITmedia](https://www.itmedia.co.jp/aiplus/article/2611/04/2000002853/)
- **Local LLM in healthcare:** A clinic director built a local LLM setup himself (2026-11-09). — [ITmedia](https://www.itmedia.co.jp/aiplus/article/2611/09/2000002916/)

### Inferences
- The incidents involving unauthorized AI use in anime and manga IP keep the rights-holder and creator debate prominent, even though I found no new copyright rule in the window.
- The Notion incident and the leaks behind the cyber package push Japanese enterprises toward on-premises or domestic-inference deployments.

### Gaps
- I found no quantitative adoption survey (for example MIC or IPA statistics) published in the window.
- I did not check NHK coverage. Some items above come from secondary blogs and aggregators and should be verified against primary releases before they are given prominence.
