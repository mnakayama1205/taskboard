# Latest AI Model and Product Releases (mid-October to early December 2026)

Research date: 2 December 2026. Most figures are vendor-reported. Many sources are secondary aggregators (tecadmin, nocode.mba, The Neuron), so treat details they alone report as provisional. Some primary pages (openai.com and others) were found in search but not fetched.

## 1. New frontier models from the major labs

### Takeaway
Three frontier launches landed within nine days of each other. Anthropic released Claude Fable 5.2 and the restricted Mythos 5.2 on 9 Nov. Google's Gemini 4 family reached GA in stages: Carbon on 10 Nov, Hydrogen on 12 Nov and Neon on 18 Nov. OpenAI released GPT-6.2 Astra and Sol on 17 Nov. Prices fell for Anthropic's and OpenAI's top tiers, while Google doubled Gemini 4 Carbon and Argon prices on 1 Dec. Chinese labs (Alibaba Qwen4-Max, Baidu ERNIE 5.5 Flash, Tencent Hy4, Z.ai GLM-5.4) shipped steadily but sit below the US leaders on independent indexes. I could not confirm a new flagship from xAI, DeepSeek or Apple in this window.

### Cited Findings

**Anthropic**
- On 9 Nov 2026 (Monday) Anthropic released Claude Fable 5.2 (broadly available) and Claude Mythos 5.2 (restricted). Reuters framed the launch as positioning ahead of Anthropic's planned IPO. Both are priced at $8 per 1M input tokens and $40 per 1M output tokens, which Anthropic says is lower than its earlier Fable and Mythos releases. Anthropic says both produce output up to 30% faster than the Claude 5.1 models. — [The Star / Reuters](https://www.thestar.com.my/tech/tech-news/2026/11/10/anthropic-unveils-new-fable-mythos-models-as-competition-heats-up-ahead-of-ipo); [Bloomberg Tax](https://news.bloombergtax.com/private-equity/anthropic-unveils-new-fable-mythos-ai-models-ahead-of-ipo)
- Fable 5.2 details (per one aggregator, not verified against Anthropic's own page):
  - **Pricing:** down from $10/$50 for Fable 5.1. Batch $4/$20; fast mode $16/$80, with up to 2.5x output speed.
  - **Model:** 1M context at the standard rate, 128K max output. Adaptive thinking is always on, with default effort "high". Knowledge cutoff June 2026. Claimed ~55% fewer safeguard blocks on legitimate requests.
  - **Availability:** Claude API, Bedrock, Google Cloud, Microsoft Foundry, claude.ai and Claude Code.
  - **Vendor benchmarks:** FrontierSWE v2 69.9% (Opus 5.5: 62.3%); OSWorld 2.1 89.3%; Humanity's Last Exam with tools 74.2%. Gemini 4 Carbon leads AutomationBench, 53.9% vs 51.4%.
  - Source: [TecAdmin](https://tecadmin.net/november-2026-ai-model-releases/)
- Mythos 5.2 is the same underlying model as Fable 5.2 with fewer cyber and biology safeguards. Access is limited to organisations verified through Anthropic's Cyber or Life Sciences programmes, plus Claude Enterprise customers via Claude Security. It found 10.2% more vulnerabilities than Opus 5.5 on an internal CVE-rediscovery test. — [TecAdmin](https://tecadmin.net/november-2026-ai-model-releases/); [The Star](https://www.thestar.com.my/tech/tech-news/2026/11/10/anthropic-unveils-new-fable-mythos-models-as-competition-heats-up-ahead-of-ipo)
- Version naming conflict: some coverage compares the new models to "Claude 5.1" predecessors, and one search summary noted a blog citing Fable 5.1 at $10/$50. This is consistent with 5.2 being the new version. — [Bloomberg Tax](https://news.bloombergtax.com/private-equity/anthropic-unveils-new-fable-mythos-ai-models-ahead-of-ipo)
- Background (before the window): Claude Haiku 5.5 rolled out in October 2026, priced at $0.10/$0.50 for prompts under 100K tokens. Claude Opus 5 shipped in July 2026. — [The Star](https://www.thestar.com.my/tech/tech-news/2026/11/10/anthropic-unveils-new-fable-mythos-models-as-competition-heats-up-ahead-of-ipo); [Axios (Opus 5)](https://www.axios.com/2026/07/24/anthropic-releases-new-model-opus-5); [TecAdmin](https://tecadmin.net/november-2026-ai-model-releases/)

**OpenAI**
- On 17 Nov 2026 OpenAI released GPT-6.2 Astra (frontier) and GPT-6.2 Sol (efficient, everyday). They appear in ChatGPT Work and Codex on the Plus, Pro, Enterprise and Edu plans, and in the API as `gpt-6.2-astra` and `gpt-6.2-sol`. — [OpenAI](https://openai.com/index/introducing-gpt-6-2-astra-sol); [TestingCatalog](https://www.testingcatalog.com/openai-launches-gpt-6-2-astra-and-sol-on-chatgpt-and-apis/)
- Pricing:
  - **Astra:** $8 input / $0.40 cached / $40 output per 1M tokens, about 20% cheaper than GPT-6 Astra.
  - **Sol:** $2 / $0.10 / $10, unchanged from GPT-6.1 Sol.
  - **Both:** 1.05M context, 128K output, reasoning effort from low to max. Knowledge cutoffs are 18 May 2026 (Astra) and 1 Jun 2026 (Sol).
  - Sources: [TecAdmin](https://tecadmin.net/november-2026-ai-model-releases/); [RuntimeWire](https://runtimewire.com/article/runtimewire-confirms-gpt-6-2-astra-and-sol-have-launched)
- OpenAI's claims: Astra scores 6.2 points above GPT-6 Astra on GDPval v2 while using 22% fewer output tokens. Sol comes within 0.5 points of Astra on Cognition's FrontierCode 2.0 at about one-fifth of the cost. — [TecAdmin](https://tecadmin.net/november-2026-ai-model-releases/); [Pulse 2.0](https://pulse2.com/openai-introduces-gpt-6-2-astra-and-sol-with-improved-performance-and-lower-task-costs/)
- Safety ratings: both models meet the "Critical" cybersecurity threshold under OpenAI's Preparedness Framework, and launched with tighter cyber safeguards. GCN reports Astra is the first externally deployed OpenAI model rated "High" for AI self-improvement. — [GCN](https://gcn.com/?p=23366)
- The launch came about seven weeks after OpenAI cancelled GPT-6.1 Astra over safety concerns. — [Gagadget](https://gagadget.com/en/734695-openai-ships-gpt-62-astra-seven-weeks-after-scrapping-61/); [Digital Trends](https://www.digitaltrends.com/computing/openai-gpt-6-2-astra-sol-launch/)
- Other OpenAI releases in the window:
  - **15 Oct:** GPT-Live-1.1 and GPT-Live-1.1 Quip, rolling out in ChatGPT Voice.
  - **26 Oct:** GPT-6.1 Terra, a fast model with computer use, at API prices 50% below GPT-5.6 Terra and GPT-6.1 Sol.
  - **30 Oct:** GPT-6 Rosalind Research, limited to approved life-sciences organisations.
  - **4 Nov:** Images 2.6, with GPT-Image-2.6 Flare and Sunburst variants.
  - **5 Nov:** GPT-6 Cyber, for vulnerability discovery, limited access.
  - Sources: [nocode.mba Oct](https://www.nocode.mba/ai-release-tracker/2026/10); [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11)
- OpenAI shuts down GPT-5, GPT-5 mini, GPT-5 nano, GPT-5 pro, o3 and o3-pro on 11 Dec 2026. — [TecAdmin](https://tecadmin.net/november-2026-ai-model-releases/)
- Background: GPT-6 Astra launched in September 2026, and the GPT-5.6 family, including Sol, launched in July 2026. — [TNW](https://thenextweb.com/news/gpt-6-astra-benchmarks-monitorability-cyber); [TechCrunch](https://techcrunch.com/2026/07/09/openai-launches-its-new-family-of-models-with-gpt-5-6/)

**Google / DeepMind**
- Gemini 4 rollout timeline:
  - **13 Oct:** Gemini 4 Argon, an efficient frontier model, opened to paid API users.
  - **28 Oct:** Gemini 4 Carbon became available to limited users, including a cyber-defender preview.
  - **10 Nov:** Carbon reached GA.
  - **12 Nov:** Gemini 4 Hydrogen, a fast and cheap model replacing the Flash line.
  - **18 Nov:** Gemini 4 Neon, with Carbon-level quality at higher speed for long-running agents.
  - Sources: [nocode.mba Oct](https://www.nocode.mba/ai-release-tracker/2026/10); [TecAdmin](https://tecadmin.net/november-2026-ai-model-releases/); [Wikipedia: Google Gemini](https://en.wikipedia.org/wiki/Google_Gemini)
- Gemini 4 pricing:
  - **Carbon and Argon:** $2/$10 until 30 Nov, doubling to $4/$20 from 1 Dec, with batch and cache prices also doubling.
  - **Hydrogen:** $1.50/$7.50; the only Gemini 4 model on the free API tier.
  - **Neon:** $3/$15.
  - Source: [TecAdmin](https://tecadmin.net/november-2026-ai-model-releases/)
- Gemini 4 model details:
  - **Carbon:** 1M context, multimodal input. In the Gemini app it is limited to AI Ultra.
  - **Hydrogen:** the default model in Search AI Mode and in Antigravity.
  - **Neon:** replaces Argon in the Gemini app for Pro and Ultra subscribers. In Antigravity it can orchestrate parallel Hydrogen sub-agents.
  - Source: [TecAdmin](https://tecadmin.net/november-2026-ai-model-releases/)
- Benchmark claims:
  - **Carbon:** Google's table reportedly puts Carbon first on 15 of 17 benchmarks against Argon, GPT-6 Astra, Claude Opus 5.5 and Claude Fable 5.1. GPT-6 Astra leads FrontierSWE 2 and Opus 5.5 leads OSWorld-2.1. Reproduced scores: GraphWalks 96.2%, RiemannBench 80.0%, ExploitGym 54.8%, AutomationBench 53.9%. Cyber scores were measured without guardrails. — [Emergent](https://emergent.sh/learn/gemini-4-carbon-benchmarks); [Artificial Analysis](https://artificialanalysis.ai/models/releases/gemini-4-carbon)
  - **Hydrogen:** Terminal-Bench 4.1 57%, vs 18.2% for Gemini 3.8 Flash.
  - **Neon:** Artificial Analysis Intelligence Index 61 (third overall), AA Coding Agent Index 58.6, and a cost per task 32% below Carbon at high thinking.
  - Source for Hydrogen and Neon: [TecAdmin](https://tecadmin.net/november-2026-ai-model-releases/)
- Other Google releases:
  - **27 Oct:** Genie 4, a real-time interactive world model with native audio; early access in the Gemini API, and Project Genie for Ultra subscribers. Also Gemini Robotics ER 2, in public preview.
  - **5 Nov:** Gemini Omni 1.2 Flash, a video generation and editing model, GA; clips up to 15s; $0.07/sec at 720p.
  - **10 Nov:** Gemini Robotics 2.5, a vision-language-action model.
  - **11 Nov:** AlphaGenome 2, non-commercial API; and Gemini Decision 1.
  - Sources: [nocode.mba Oct](https://www.nocode.mba/ai-release-tracker/2026/10); [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11)
- ~1–2 Dec: Google DeepMind released CellGemma, an open-weights model built on Gemma 4 E4B that predicts how cells respond to drugs and genetic changes. It runs on one workstation GPU; its results are preclinical. — [The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-2-2026/)

**Meta**
- 12 Oct: Muse Wonder and Muse Wonder Full, multimodal agent models; Full is limited to Muse Code subscribers. 15 Oct: Muse Spark Open, an open-weight, natively multimodal model with 816B total / 42B active parameters and 1M context. 9 Nov: Muse Ember, built for repeated agent tasks, with 1M context, text, image, audio and video input, on the Meta Model API. — [nocode.mba Oct](https://www.nocode.mba/ai-release-tracker/2026/10); [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11)
- 1 Dec: Meta confirmed Muse Charm, $299 AI hardware bundled with a Verizon 5G plan. — [The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-2-2026/)

**Microsoft**
- 17 Nov, Microsoft AI (MAI) model launches:
  - MAI Code 2 and MAI Code 2 Flash, both in GitHub Copilot; Flash is also in a limited Foundry preview.
  - MAI Cyber 2 Flash (announced), with 1M context; integration into security products from mid-December.
  - MAI Realtime 1, speech-to-speech, limited access.
  - MAI-Image-2.7-Flash, in public preview on Foundry.
  - Source: [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11)
- MAI-Image-2.7 entered preview on 27 Oct. — [nocode.mba Oct](https://www.nocode.mba/ai-release-tracker/2026/10)

**Amazon**
- 1 Dec (AWS re:Invent day one): Amazon Ergo, an open-weight model for agentic coding and knowledge work. It is described as strong on coding but "not quite as powerful" as the leading closed models. Pricing and size were not stated. — [ITPro live blog](https://itpro.com/it-infrastructure/live/aws-re-invent-2026-all-the-news-updates-and-announcements-from-the-day-one-keynote)
- OpenAI's GPT-6 Cyber is coming to Amazon Bedrock with $25M in AWS credits, and GPT-6.2 Cyber is "coming soon". — [ITPro](https://itpro.com/it-infrastructure/live/aws-re-invent-2026-all-the-news-updates-and-announcements-from-the-day-one-keynote)
- 25 Nov: Amazon Transcribe Turbo entered preview. — [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11)

**xAI**
- 14 Oct: Grok Voice 3.0, speech-to-speech via the Voice Agent API. — [nocode.mba Oct](https://www.nocode.mba/ai-release-tracker/2026/10)
- 11 Nov: Grok Bot 1.0, out of the beta that began 11 Aug. Grok 4.7 (21 Sep 2026) is the latest released LLM. As of 24 Nov, Grok 4.8 was not generally available despite Musk's claims of trials, and Grok 5 had no confirmed date. — [Taskade](https://www.taskade.com/blog/xai-grok-history); [CellCog](https://cellcog.ai/blog/grok-4-8-release-date/); [GeoToolbox](https://geotoolbox.ai/blog/grok-5)

**Mistral**
- Mistral Large 4 is open-weight and natively multimodal, with about 1T total / 52B active parameters. The tracker lists 6 Oct, with an improved-weights update cited for 29 Oct. — [nocode.mba Oct](https://www.nocode.mba/ai-release-tracker/2026/10)
- 30 Nov: Multimodal Embed ("Clipstral"), an open 1.24B model that embeds images, video and multilingual text in one shared space. — [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11)

**Chinese labs**
- Alibaba:
  - **11 Nov:** Qwen4-Max-Preview, available only through Token Plan.
  - **16 Nov:** Qwen4-Max for international production use. It is API-only, a 2.4T-total / 71B-active MoE with 1M context, priced at $1.50/$4.50 — the cheapest frontier-class model of the month. Decrypt says it trails the US leaders in agent rankings.
  - **23 Nov:** qwen-audio-3.1-live, full-duplex voice.
  - Sources: [TecAdmin](https://tecadmin.net/november-2026-ai-model-releases/); [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11); [Decrypt](https://decrypt.co/383488/openai-gpt-6-2-astra-challenges-anthropic-price-but-not-every-benchmark)
- Moonshot, 23 Oct: Kimi K3.1 Pro and K3.1 Pro Highspeed, a 3T-class model with 1M context aimed at coding and agents. The tracker marks it open-weight. — [nocode.mba Oct](https://www.nocode.mba/ai-release-tracker/2026/10)
- Z.ai: GLM-5.4 was announced 23 Nov as its first flagship on a "Loop Transformer" with a shared block. Z.ai says it will be open-weight, but the weights were not out as of ~2 Dec. — [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11); [The Neuron/aggregator search summary](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-2-2026/)
- Baidu:
  - **5 Nov:** ERNIE-5.5-Flash-Base, a pretraining checkpoint on Hugging Face (280B / 14B active, 1M context).
  - **11 Nov:** ERNIE 5.5 Flash Preview.
  - Source: [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11)
- Tencent: Hy4 launched 4 Nov with computer use, with weights promised "in coming days". Hy4 flash followed on 16 Nov (12B active, 1M context), and Hy3D 3.6 on 27 Nov. — [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11)
- ByteDance:
  - **24 Oct:** Doubao-Seedance-1.0-pro-fast, a video model.
  - **9 Nov:** Seedream 5.5, image generation with multi-turn editing; limited rollout.
  - **30 Nov:** Seed Audio 1.5, which generates up to 6 minutes of audio per run.
  - Sources: [nocode.mba Oct](https://www.nocode.mba/ai-release-tracker/2026/10); [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11)
- MiniMax:
  - **19 Oct:** M3.1 Flash, API-only for now, with weights expected later.
  - **11 Nov:** MiniMax-H3-Image, open, up to 16 MP.
  - Sources: [nocode.mba Oct](https://www.nocode.mba/ai-release-tracker/2026/10); [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11)
- DeepSeek: the confirmed releases are V4 and V4-Pro on 24 Apr 2026 (background). Aggregators list a V4.1 Flash update around 17 Oct and odd November variants, but these conflict with each other and are unverified. — [Wikipedia: DeepSeek](https://en.wikipedia.org/wiki/DeepSeek_(chatbot)); [llmgateway timeline](https://llmgateway.io/timeline/2026)

### Inferences
- The frontier moved to lower prices for Anthropic and OpenAI. Fable 5.2 and GPT-6.2 Astra now share an identical $8/$40 list price, suggesting direct price matching. Google moved the other way, doubling Carbon and Argon prices after the launch period.
- All three US leaders now ship a "restricted cyber/bio" tier alongside or around their flagship: Mythos 5.2, GPT-6 Cyber/Rosalind, and Carbon's cyber-defender preview. Dual-use gating has become a standard part of releases.
- 1M-token context is now the baseline for flagships, from Fable 5.2, GPT-6.2 at 1.05M and Gemini 4 to Qwen4-Max, Muse Ember and the Kimi K3.1 Pro models.

### Gaps
- I did not fetch Anthropic's own Fable 5.2 announcement or model card, so the detailed specs and benchmarks come from an aggregator (TecAdmin) and should be verified.
- I could not confirm whether Apple made any model or product announcement in the window.
- I found no reliable confirmation of a new DeepSeek flagship such as V4.1 Pro or V5 in the window.
- Meta Muse Ember has no benchmarks or pricing in the sources found.
- Microsoft announced "seven new models" around 1–2 Dec; I could not get the full list beyond the 17 Nov MAI batch.

## 2. Notable AI agent, coding-assistant and consumer product launches

### Takeaway
Product launches centred on coding and work agents. OpenAI's ChatGPT Work and Codex became the home of GPT-6.2, and Google's Antigravity uses Hydrogen and Neon as its default and orchestrator models. MAI Code 2 shipped into GitHub Copilot, and Cognition released new SWE-2 models. At AWS re:Invent on 1 Dec, AWS launched a set of agent governance and identity services. Consumer items included a Claude Apple Watch app, Grok Bot 1.0 and Meta's Muse Charm hardware.

### Cited Findings
- GPT-6.2 Astra and Sol live in ChatGPT Work and Codex for paid tiers rather than regular ChatGPT chat, with an "Ultrafast" mode for the API and Pro users. — [TecAdmin](https://tecadmin.net/november-2026-ai-model-releases/); [OpenAI](https://openai.com/index/introducing-gpt-6-2-astra-sol)
- In Google Antigravity, Gemini 4 Hydrogen is the default agent model and Neon can orchestrate parallel Hydrogen sub-agents. An Antigravity CLI is also referenced. — [TecAdmin](https://tecadmin.net/november-2026-ai-model-releases/)
- Microsoft's MAI Code 2 handles multi-file and repo-wide reasoning, and MAI Code 2 Flash handles high-volume fixes; both shipped in GitHub Copilot on 17 Nov. — [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11)
- Cognition released SWE-2 Flash on 4 Nov in Devin Desktop and CLI; it is not open-weight and is built on an Inkling-Small base. It announced SWE-2.1 on 24 Nov, trained with RL on Kimi K3. JetBrains released Mellum2.1 Instruct, an open model for coding agents, on 25 Nov. — [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11)
- AWS re:Invent agent announcements on 1 Dec:
  - **Bedrock Gateway:** model routing and cost controls.
  - **IAM for Agents:** an identity for each agent and sub-agent.
  - **Greenlight:** guardrails.
  - **Assurance:** compliance auditing for agents.
  - **Context:** a free context-graph service.
  - **Continuum:** agentic security.
  - **AWS Quick:** an "agentic-era" productivity suite.
  - Source: [ITPro](https://itpro.com/it-infrastructure/live/aws-re-invent-2026-all-the-news-updates-and-announcements-from-the-day-one-keynote)
- Anthropic's Claude got a dedicated Apple Watch app for voice interaction (reported around 1–2 Dec). — [aggregator search summary of Dec 2 digests](https://aitoolly.com/ai-news/2026-12-02)
- xAI moved Grok Bot to version 1.0 on 11 Nov. — [Taskade](https://www.taskade.com/blog/xai-grok-history)
- Nvidia's OpenShell restricted agent environment is coming to Perplexity Portable Computer and is already used by ServiceNow's Arc desktop agent. Ai2 released DR Tulu 2, an open 4B deep-research agent that Ai2 says is SOTA among open research agents on 9 of 10 benchmarks. — [The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-2-2026/)
- Google reportedly plans a "Personal Search agent" from 2027, based on an internal strategy paper. This is a report, not an announcement. — [The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-2-2026/)
- Background: Google launched Gemini 3.5 Flash and the agentic "Gemini Spark" personal agent around I/O in May 2026. — [Google I/O 2026 blog](https://blog.google/innovation-and-ai/technology/ai/google-io-2026-all-our-announcements/); [TechRepublic](https://www.techrepublic.com/fr/article/news-google-biggest-announcements-2026/)

### Inferences
- Labs are putting their best models behind agent and work surfaces (ChatGPT Work, Codex, Antigravity, Claude Code) first. Ordinary chat is no longer the main launch venue.
- AWS's re:Invent focus on agent identity, guardrails and auditing suggests enterprise attention has moved from model choice to governing fleets of agents.

### Gaps
- I did not find details on Claude Code, Codex or Antigravity feature releases (as opposed to model swaps) in the window.
- I found no confirmed consumer launches from Apple (for example Siri or Apple Intelligence) in the window.
- Details of the Claude Apple Watch app come from an aggregator snippet only; I found no primary source.

## 3. Significant open-weight releases

### Takeaway
Open-weight momentum came largely from Meta, Mistral, Moonshot and Reflection, with very large MoE models of roughly 0.5T to 3T parameters, plus Amazon's new Ergo. Chinese labs often release API first and weights later. GLM-5.4 and Tencent Hy4 had weights pending, and Qwen4-Max is API-only. A wave of small specialised open models came from IBM, NVIDIA, Liquid, Thinking Machines and others.

### Cited Findings
- Meta Muse Spark Open (15 Oct): 816B total / 42B active, natively multimodal, 1M context. — [nocode.mba Oct](https://www.nocode.mba/ai-release-tracker/2026/10)
- Mistral Large 4: about 1T / 52B active, multimodal, open weights, with an updated-weights release around 29 Oct. — [nocode.mba Oct](https://www.nocode.mba/ai-release-tracker/2026/10)
- Moonshot Kimi K3.1 Pro (23 Oct): a 3T-class model with 1M context, open per the tracker. — [nocode.mba Oct](https://www.nocode.mba/ai-release-tracker/2026/10)
- Reflection Beam (16 Oct): a 501B sparse MoE with 23B active, Apache 2.0, aimed at coding and agents. — [nocode.mba Oct](https://www.nocode.mba/ai-release-tracker/2026/10)
- InclusionAI Ling-3.1-flash (29 Oct): 560B / ~25B active, 1M context, on Hugging Face. China Telecom Xing4.1-Preview (25 Nov): 285B / 17B active MoE with 1M context. — [nocode.mba Oct](https://www.nocode.mba/ai-release-tracker/2026/10); [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11)
- Amazon Ergo (1 Dec): open-weight, aimed at agentic coding. — [ITPro](https://itpro.com/it-infrastructure/live/aws-re-invent-2026-all-the-news-updates-and-announcements-from-the-day-one-keynote)
- Thinking Machines Lab released Inkling 2 Small (5 Nov), with weights downloadable per a 12 Nov update, and Inkling 2 Mini (20 Nov), a looped transformer with a ~20 GB checkpoint. — [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11)
- Looped and shared-block architectures appeared across several labs: Z.ai GLM-5.4's "Loop Transformer", SenseTime's SenseNova-Loop-9B (open, 512K context) and Inkling 2 Mini. — [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11)
- Other open releases:
  - **Runway Praxis-1** (11 Nov): a 27B world-action model, Apache 2.0.
  - **Sarvam-105B-1711** (22 Nov): Indian languages.
  - **IBM Granite Docling V2 and Granite Vision 5.0** (30 Nov).
  - **NVIDIA Nemotron 3.5 Bolt and Transcribe** (Oct).
  - **Liquid AI LFM3** (27 Oct): six 2B-class models.
  - **Jais 3** (15 Oct): Arabic, 900M–375B.
  - **Ai2 DR Tulu 2** (~1 Dec).
  - **Google CellGemma** (~1 Dec).
  - Sources: [nocode.mba Oct](https://www.nocode.mba/ai-release-tracker/2026/10); [nocode.mba Nov](https://www.nocode.mba/ai-release-tracker/2026/11); [The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-2-2026/)
- Nvidia's Nemotron 4 family targets long-running coding and knowledge-work agents. Nemotron 4 Super is expected in early 2027; its open-weight status is not stated. — [The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-2-2026/)

### Inferences
- Several open-weight models (Muse Spark Open, Mistral Large 4, Kimi K3.1 Pro) are now in the 0.8T–3T total-parameter range. The derivatives built on them (Cognition SWE-2.1 on Kimi K3, Pika H3 Flex on MiniMax H3, Baseten models on Gemma 4) show open bases being reused commercially.

### Gaps
- I did not verify licence terms for Muse Spark Open, Kimi K3.1 Pro or Amazon Ergo.
- I found no independent benchmark comparisons between the top open-weight models and the closed frontier models.

## 4. Benchmark results and reception

### Takeaway
On Artificial Analysis's Intelligence Index, Claude Fable 5.2 leads at 65 and GPT-6.2 Astra is second at 62. Gemini 4 Neon is reported third at 61 and Carbon (High) at about 59. Reception of GPT-6.2 was mixed: independent tests found no gain in coding-agent performance despite the lower cost. Fable 5.2 drew praise for app and game generation but complaints about the cost of long runs.

### Cited Findings
- Artificial Analysis Intelligence Index scores: Claude Fable 5.2 65, GPT-6.2 Astra 62, GPT-6.2 Sol 57, original GPT-6 Astra ~57 (Astra 6.2 is "five points" above it). — [Decrypt](https://decrypt.co/383488/openai-gpt-6-2-astra-challenges-anthropic-price-but-not-every-benchmark)
- Gemini 4 Carbon (High) scores 59 on the AA index; another aggregator gives 60.0, ranking 2nd of 53 (before Fable 5.2 and GPT-6.2 launched). Gemini 4 Neon is reported at 61, third overall. — [Artificial Analysis](https://artificialanalysis.ai/models/releases/gemini-4-carbon); [BenchLM](https://benchlm.ai/models/gemini-4-carbon); [TecAdmin](https://tecadmin.net/november-2026-ai-model-releases/)
- Independent tests show no improvement in coding-agent performance for GPT-6.2 Astra. Developers praised the games and apps Fable 5.2 produced but said long projects were very expensive. Early GPT-6 Astra users had complained about weaker writing, which OpenAI says 6.2 addresses. — [Decrypt](https://decrypt.co/383488/openai-gpt-6-2-astra-challenges-anthropic-price-but-not-every-benchmark)
- A Dec 2 newsletter described early reactions to GPT-6.2 as mixed. — [aggregator search summary of The Neuron/others](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-2-2026/)
- Gemini 4 Carbon trails Claude Opus 5.5 on GDPx but costs less. — [LetsDataScience](https://letsdatascience.com/news/gemini-4-carbon-trails-claude-opus-55-on-gdpx-at-lower-cost-636ee71f)
- Vendor head-to-heads:
  - Fable 5.2 vs Opus 5.5 on FrontierSWE v2: 69.9% vs 62.3%.
  - Gemini 4 Carbon vs Fable 5.2 on AutomationBench: 53.9% vs 51.4% (Carbon leads).
  - Before 5.2: GPT-6 Astra led FrontierSWE 2 and Opus 5.5 led OSWorld-2.1, per Google's own Carbon table.
  - Sources: [TecAdmin](https://tecadmin.net/november-2026-ai-model-releases/); [Emergent](https://emergent.sh/learn/gemini-4-carbon-benchmarks)

### Inferences
- The top three labs are within about 4–6 AA-index points of each other. Leadership changes with each release, and on Artificial Analysis Anthropic held the lead as of early December.
- Benchmark names have moved on to new suites (FrontierSWE v2, OSWorld 2.1, GDPval v2, Terminal-Bench 4.1, AutomationBench). Comparisons with 2025-era numbers are not meaningful.

### Gaps
- I did not retrieve LMArena (Text or WebDev Arena) rankings for this period.
- Independent Artificial Analysis scores for Qwen4-Max, Kimi K3.1 Pro, Muse Ember and Amazon Ergo were not found.
- Gemini 4 Carbon benchmark numbers come from secondary reproductions of Google's table that disagree slightly; I did not fetch the official DeepMind model page.
