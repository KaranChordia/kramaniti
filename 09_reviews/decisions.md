# Decision Log

This log registers the major strategic and structural decisions made during the conceptualization and establishment of Karan Chordia’s consulting practice and workspace.

---

## 1. Active Decisions Register

### Decision 1: Retirement of "HowDramaTech" Branding
*   **Status:** Confirmed (`[Fact]`)
*   **Rationale:** High-ticket B2B consulting firms demand premium, authoritative, and clean identities. The legacy branding *HowDramaTech* is too informal and vlogger-centric, which hurts credibility during corporate procurement cycles.
*   **Alternatives Rejected:**
    1.  *Maintaining HowDramaTech:* Rejected because search records tie the brand to consumer-tech vlogging and local events, which limits enterprise scalability.
    2.  *Renaming to "DramaTech AI":* Rejected because the word "Drama" remains unprofessional in high-ticket enterprise sectors.
*   **Selected Alternative:** Officially selected and confirmed the brand name **Kramaniti** (Sanskrit/Javanese hybrid meaning "Algorithmic Strategy / Workflow Logic").

### Decision 2: Reframe the 2020 - 2023 Career Gap
*   **Status:** Approved (`[Recommendation]`)
*   **Rationale:** Prospective high-ticket clients doing due diligence may view a multi-year gap in public work as a risk. Reframing this era as an **R&D and Incubation Phase** leverages the quantitative trading experience to validate Karan's transition to complex algorithmic logic.
*   **Alternatives Rejected:**
    1.  *Leaving the Gap Unexplained:* Rejected because it leaves an active vulnerability in the founder's public record.
    2.  *Fabricating Client Work:* Rejected because it violates our core operating principle of strict evidence handling and truth.

### Decision 3: Definition of the Nexocean Relationship
*   **Status:** Approved (`[Fact]`)
*   **Rationale:** The intelligence reports listed Karan as an employee of Nexocean, but the exact capacity was unverified. The founder confirmed a **5-month contract stint** building internal automation tools and creating content. Documenting this adds valuable proof of corporate delivery.
*   **Alternatives Rejected:**
    1.  *Omitting Nexocean:* Rejected because corporate internal tools delivery is a strong credibility signal for AI strategy.
    2.  *Describing it as Permanent Leadership:* Rejected because it is factually incorrect.

### Decision 4: Tiered Flat-Fee & Retainer Pricing Model
*   **Status:** Approved (`[Recommendation]`)
*   **Rationale:** Hourly billing aligns the consultant's incentives against client speed and scalability. By offering flat-fee "AI Sprints" that upsell into monthly "AI Content Engine" retainers, Karan secures stabilized recurring revenue while preserving high profit margins.
*   **Alternatives Rejected:**
    1.  *Hourly Consulting:* Rejected due to Karan's own published articles on Medium advocating against hourly freelancer traps.
    2.  *Pure Project-Based Billing:* Rejected because it results in unpredictable month-to-month cash flow.

### Decision 5: Agent Operating Layer for Kramaniti
*   **Date:** 2026-05-29
*   **Area:** Project structure and agent readiness
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Use local `AGENTS.md` files and a company-style agent roster to make the Kramaniti workspace easier for future agents to navigate, update, and govern.
*   **Rationale:** Kramaniti now needs a durable operating structure, not only isolated strategy documents. Local agent rules clarify ownership by folder, while the roster models agents like early company hires with roles, memory, goals, recurring tasks, outputs, escalation triggers, and hard constraints.
*   **Source or Evidence:** Founder request to future-proof the project with agents for crucial operations; foundation positioning that Kramaniti connects strategy, systems, and story.
*   **Affected Files:**
    *   `AGENTS.md`
    *   `02_founder_context/AGENTS.md`
    *   `03_brand_strategy/AGENTS.md`
    *   `04_content_system/AGENTS.md`
    *   `05_ai_strategy/AGENTS.md`
    *   `06_ai_agent_context/AGENTS.md`
    *   `06_ai_agent_context/agent_roles/agent_roles.md`
    *   `06_ai_agent_context/agent_roles/kramaniti_agent_roster.md`
    *   `06_ai_agent_context/system_prompts/master_context.md`
    *   `07_business_build/AGENTS.md`
    *   `07_business_build/website_structure_and_wireframe.md`
    *   `08_brand_assets/AGENTS.md`
    *   `09_reviews/AGENTS.md`
    *   `docs/AGENTS.md`
    *   `website/AGENTS.md`
    *   `README.md`
*   **Alternatives Rejected:**
    1.  *Single central prompt only:* Rejected because future agents need local folder-level context at the point of work.
    2.  *Creating many novelty agents:* Rejected because agents should map to recurring business functions with clear accountability.
*   **Open Questions:**
    *   Which agents should become active recurring workflows first?
    *   Which memories should be promoted into structured templates for repeated work?
    *   Should public-facing proof approvals move into a dedicated proof database?

### Decision 6: Execution of Project Cleanup and Executable Agentic Framework
*   **Date:** 2026-05-30
*   **Area:** Project structure, agent infrastructure, and frontend architecture
*   **Status:** Implemented (`[Fact]`)
*   **Decision:** Executed the approved 3-phase implementation plan: (1) structural cleanup (docs directory, unused code/SVGs, Tailwind removal), (2) transition from prose-based agents to an executable JSON-schema agentic framework, and (3) scaffolding the frontend integration for a founder-facing agent dashboard.
*   **Rationale:** The previous prose-based agent roster (Decision 5) laid the strategic foundation, but an *executable* system requires machine-readable configurations (`agents/*.json`), dedicated memory directories for state tracking, formal routing logic, and standard communication protocols. Cleanup of the codebase was a necessary prerequisite.
*   **Source or Evidence:** Founder request to "make this project agentic ready (some of the foundation is being done, but needs to be polished and should be more intelligent)" and "future proof when it comes to bringing them to front end too, so that the founder (me) can talk and manage the agents."
*   **Affected Files:**
    *   `docs/` (fixed from "untitled folder")
    *   `website/public/` (removed boilerplate)
    *   `website/src/app/globals.css` (removed dead Tailwind directives)
    *   `website/src/components/sections/Hero.tsx` (copy alignment)
    *   `06_ai_agent_context/agents/` (New structured configs)
    *   `06_ai_agent_context/memory/` (New working state)
    *   `06_ai_agent_context/routing/` (New routing rules)
    *   `06_ai_agent_context/protocols/` (New operating procedures)
    *   `website/src/data/agents.ts`, `agent_types.ts` (New frontend integration)
*   **Open Questions:**
    *   Will the `brochure-document` page be rewritten using CSS modules or deleted entirely?
    *   Will the founder dashboard be integrated into the public website or hosted as a separate internal tool?

### Decision 7: Nexocean Selected Work Page
*   **Date:** 2026-06-03
*   **Area:** Website, public proof, portfolio
*   **Status:** Implemented (`[Fact]`)
*   **Decision:** Add a dedicated `/work/nexocean` selected-work page that presents the five-month Nexocean engagement as internal recruiter workflow tooling plus brand content.
*   **Rationale:** Nexocean is already approved as selected experience, and the founder supplied public video showcases. A focused page can communicate the depth of the work without turning the homepage into a broad client-claim surface.
*   **Source or Evidence:** Founder confirmation of the engagement scope, existing master context note on Nexocean, local Wingman Dashboard reference repo, supplied YouTube videos, and the Kramaniti-channel unlisted tools walkthrough.
*   **Affected Files:**
    *   `website/src/app/work/nexocean/page.tsx`
    *   `website/src/app/work/nexocean/Nexocean.module.css`
    *   `website/src/components/layout/Navbar.tsx`
    *   `website/src/components/sections/Credibility.tsx`
    *   `website/src/components/sections/Credibility.module.css`
    *   `docs/kramaniti_site_implementation_plan.md`
*   **Claim Guardrails:**
    *   Do not link the private/reference Wingman Dashboard repo publicly.
    *   Do not claim quantified recruiter outcomes, testimonials, or client endorsement unless separately approved.
    *   Keep the work framed around internal workflow tools, practical AI systems, and cinematic brand presence.
    *   Use the Kramaniti-channel walkthrough as portfolio evidence for UI, UX, process flow, and tool design.

### Decision 8: Remove Homepage Proof Section
*   **Date:** 2026-06-03
*   **Area:** Website, public proof, navigation
*   **Status:** Implemented (`[Fact]`)
*   **Decision:** Remove the homepage Proof/Credibility section and remove the Proof navigation link.
*   **Rationale:** Selected work should live in dedicated Work pages rather than a homepage proof carousel. This keeps the homepage cleaner and avoids broad client-proof presentation on the first-impression surface.
*   **Affected Files:**
    *   `website/src/components/home/HomepageSequence.tsx`
    *   `website/src/components/layout/Navbar.tsx`
    *   `website/src/components/sections/Credibility.tsx`
    *   `website/src/components/sections/Credibility.module.css`
    *   `docs/kramaniti_site_implementation_plan.md`
*   **Claim Guardrails:**
*   Keep Nexocean available through `/work/nexocean`.
*   Do not reintroduce homepage proof sections, client marquees, or proof anchors unless explicitly approved.

### Decision 9: Add Founder Advisory Support
*   **Date:** 2026-06-04
*   **Area:** Website, founder profile, advisory credibility
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Add a small founder-and-advisory section and update the founder preview to include a Legal & Compliance Advisor role for Kashiesh Chordia.
*   **Rationale:** The site should communicate structure and compliance discipline without implying a co-founder, partner, director, employee, or formal legal appointment. An advisory designation preserves founder-led positioning while making the operational support layer visible.
*   **Affected Files:**
    *   `website/src/app/founder/page.tsx`
    *   `website/src/components/sections/FounderPreview.tsx`
*   **Claim Guardrails:**
    *   Use the title "Legal & Compliance Advisor" only.
    *   Frame the work as advisory and internal support, not a public legal service offering.
    *   Avoid implying a formal company appointment beyond advisory support unless separately approved.

### Decision 10: Integrate AI Enablement & Adoption as a Service Layer
*   **Date:** 2026-06-11
*   **Area:** Website, service architecture, internal positioning
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Add AI Enablement & Adoption as an explicit capability layer inside the existing Kramaniti service architecture, while preserving the homepage's three primary service cards.
*   **Rationale:** Kramaniti should not communicate full automation as the default outcome. The service architecture now makes adoption, training, usage documentation, override rules, and human review checkpoints part of systems delivery without repositioning the brand as a generic automation agency.
*   **Source or Evidence:** Founder direction to integrate AI Enablement & Adoption carefully, preserve existing messaging, and reflect the principle: AI should assist, humans should lead.
*   **Affected Files:**
    *   `website/src/components/sections/Services.tsx`
    *   `website/src/components/sections/Services.module.css`
    *   `website/src/components/sections/Workflows.tsx`
    *   `website/src/app/founder/page.tsx`
    *   `06_ai_agent_context/system_prompts/master_context.md`
    *   `06_ai_agent_context/system_prompts/studio_knowledge_base.md`
    *   `03_brand_strategy/brand_narrative.md`
    *   `03_brand_strategy/service_packages.md`
    *   `03_brand_strategy/positioning/positioning_analysis.md`
    *   `04_content_system/drafts/why_scaling_chaos_breaks_business.md`
    *   `05_ai_strategy/ai_service_workflows.md`
    *   `04_content_system/content_pillars.md`
    *   `docs/kramaniti_site_implementation_plan.md`
    *   `website/src/data/insights.ts`
*   **Alternatives Rejected:**
    1.  *Adding a fourth homepage service card:* Rejected because the current website rules and service architecture keep the homepage centered on three primary offers.
    2.  *Keeping Enablement internal only:* Rejected because adoption is now part of the public service promise, but should remain secondary to the existing offer architecture.
*   **Claim Guardrails:**
    *   Do not imply hands-free operations, replacing teams with AI, or full automation by default.
    *   Keep public copy focused on human-collaborative systems, operating clarity, decision support, and team adoption.

### Decision 11: Create Digital Presence Orchestrator
*   **Date:** 2026-06-11
*   **Area:** Agent operating system, brand presence, content operations, governance
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Create the Digital Presence Orchestrator as the master growth agent for Kramaniti's public presence, supported by recurring specialist sub-agents for brand identity and distribution analytics plus the existing Brand Strategist, Content Director, Narrative Editor, Website Steward, Asset Librarian, and Proof and Governance Auditor.
*   **Rationale:** Kramaniti needs the role a company would normally hire for when starting a serious digital presence: someone responsible for brand system, strategy, story, website direction, distribution, asset hygiene, performance review, and governance. The role should not be a generic marketing agent because Kramaniti's positioning requires strategy before tools, systems before scale, and story after clarity.
*   **Source or Evidence:** Founder direction on 2026-06-11 to create a master Digital Presence Orchestrator with sub-agent delegation; existing master context and root `AGENTS.md` positioning.
*   **Affected Files:**
    *   `03_brand_strategy/AGENTS.md`
    *   `03_brand_strategy/brand_system/brand_operating_kit.md`
    *   `03_brand_strategy/brand_system/brand_decisions.md`
    *   `04_content_system/AGENTS.md`
    *   `04_content_system/content_calendar.md`
    *   `04_content_system/campaign_briefs.md`
    *   `04_content_system/content_ideas_backlog.md`
    *   `04_content_system/publishing_checklist.md`
    *   `04_content_system/analytics_log.md`
    *   `06_ai_agent_context/AGENTS.md`
    *   `06_ai_agent_context/agents/digital_presence_orchestrator.json`
    *   `06_ai_agent_context/agents/brand_identity_agent.json`
    *   `06_ai_agent_context/agents/distribution_analytics_agent.json`
    *   `06_ai_agent_context/agent_roles/agent_roles.md`
    *   `06_ai_agent_context/agent_roles/kramaniti_agent_roster.md`
    *   `06_ai_agent_context/routing/task_router.md`
    *   `06_ai_agent_context/routing/task_router.json`
    *   `06_ai_agent_context/system_prompts/master_context.md`
    *   `06_ai_agent_context/memory/digital_presence_orchestrator/`
    *   `08_brand_assets/AGENTS.md`
    *   `08_brand_assets/asset_registry.md`
    *   `09_reviews/AGENTS.md`
    *   `09_reviews/proof_register.md`
*   **Alternatives Rejected:**
    1.  *Creating a generic marketing agent:* Rejected because it would dilute Kramaniti's first-principles systems positioning and likely push content before clarity.
    2.  *Creating 15 new active agents at once:* Rejected because the system should feel like a small brand team with clear ownership, not an agent maze.
    3.  *Leaving brand identity and distribution analytics as unnamed support tasks:* Rejected because both now need recurring files, cadence, and accountability inside the digital presence workflow.
*   **Claim Guardrails:**
    *   The orchestrator may draft, structure, audit, and recommend but may not publish without founder approval.
    *   Proof-sensitive claims must be routed through `09_reviews/proof_register.md` and the Proof and Governance Auditor.
    *   Client names, logos, testimonials, metrics, case studies, pricing changes, and public commitments require explicit approval.
*   **Open Questions:**
    *   Which public channels should be active first?
    *   What approval cadence should the founder use for content and campaign review?
    *   Which assets should be approved for repeated public use across social posts, decks, and website updates?

### Decision 12: Build Studio Agent OS With LM Studio Local Model Bridge
*   **Date:** 2026-06-11
*   **Area:** Studio frontend, agent operations, local model infrastructure
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Add an Agent OS mode to Kramaniti Studio so the founder can manage agents, route tasks, inspect the roster, test a local LM Studio server, and send local-model prompts through a localhost-only Studio bridge.
*   **Rationale:** The agent roster is now a recurring operating layer. It needs a frontend surface that feels like Kramaniti Studio, keeps work local-first, and lets the founder experiment with local models before adding durable backend infrastructure.
*   **Source or Evidence:** Founder request on 2026-06-11 to build an operating system for managing agents in the frontend, powered by a local model downloaded through LM Studio.
*   **Affected Files:**
    *   `website/src/app/studio/page.tsx`
    *   `website/src/app/studio/studio.module.css`
    *   `website/src/lib/studio/agentOS.ts`
    *   `website/src/lib/studio/lmStudio.ts`
    *   `website/src/app/api/studio/lm-studio/models/route.ts`
    *   `website/src/app/api/studio/lm-studio/chat/route.ts`
    *   `docs/lm_studio_agent_os_setup.md`
    *   `docs/kramaniti_site_implementation_plan.md`
    *   `09_reviews/decisions.md`
*   **Alternatives Rejected:**
    1.  *Creating a separate dashboard visual system:* Rejected because the founder asked for the frontend design to match the existing Kramaniti Studio page.
    2.  *Adding a full backend workspace immediately:* Rejected for this iteration because the local bridge is enough for model calls; saved conversations, audit logs, and permissions can wait until the operating model stabilizes.
    3.  *Trying to launch LM Studio from the website:* Rejected because the frontend should only call the local LM Studio server after the founder starts it in LM Studio.
*   **Guardrails:**
    *   Do not store secrets, client data, or private API keys in the repository.
    *   Do not let the local model publish, approve proof, change pricing, or create external commitments.
    *   Public-facing agent output remains behind Proof and Governance review and founder approval.
*   **Open Questions:**
    *   Nemotron 3 Nano 4B is the current local default for Studio Agent OS testing.
    *   Should the next iteration add a backend audit log for conversations and task decisions?
    *   Should Agent OS tasks eventually write back to repo files, a local database, or a hosted workspace?

### Decision 13: Simplify Repository Structure Around One Active Website App
*   **Date:** 2026-06-12
*   **Area:** Repository organization, website architecture, agent operations
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Keep `website/` as the only active web app in the repository, remove the superseded root-level `studio/` prototype app, and remove placeholder `/dashboard` routes that were superseded by the integrated Studio Agent OS.
*   **Rationale:** The repository already has a clear operating map through the numbered folders, local `AGENTS.md` files, `docs/`, and the active website. A second root-level Next app, placeholder dashboard routes, and mixed `/kramaniti` versus root deployment notes made the workspace feel scattered without serving the current canonical product direction. Decision 12 established that Agent OS belongs inside Kramaniti Studio rather than a separate dashboard visual system.
*   **Source or Evidence:** Founder request on 2026-06-12 to organize and simplify scattered files; `README.md` workspace map; `website/AGENTS.md`; Decision 12; `docs/kramaniti_site_implementation_plan.md`; repo inventory showing later Studio work only maintained `website/src/app/studio/`.
*   **Affected Files:**
    *   `.gitignore`
    *   `README.md`
    *   `docs/repo_organization_audit.md`
    *   `docs/kramaniti_site_implementation_plan.md`
    *   `docs/lm_studio_agent_os_setup.md`
    *   `studio/` (removed)
    *   `website/src/app/dashboard/` (removed)
    *   `website/AGENTS.md`
    *   `website/CLAUDE.md`

### Decision 14: Start Kramaniti ChatGPT App SDK Prototype
*   **Date:** 2026-06-27
*   **Area:** ChatGPT App SDK, MCP server, interactive mini app, website-adjacent product surface
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Create the first Kramaniti ChatGPT Apps SDK prototype as a separate development workspace under `website/chatgpt-app/`, exposing a read-only MCP tool and interactive iframe widget rather than changing the public homepage.
*   **Rationale:** The founder wants a richer interactive mini app inside ChatGPT, but the MCP server is a backend integration surface rather than a normal website page. Keeping the prototype separate protects the active website while allowing Developer Mode testing, tunnel-based HTTPS review, and future deployment planning.
*   **Source or Evidence:** Founder request on 2026-06-27 to set up a ChatGPT App SDK mini app and clarify MCP server requirements and costs; official OpenAI Apps SDK architecture using MCP tools plus UI resources.
*   **Affected Files:**
    *   `website/chatgpt-app/package.json`
    *   `website/chatgpt-app/package-lock.json`
    *   `website/chatgpt-app/tsconfig.json`
    *   `website/chatgpt-app/src/server.ts`
    *   `website/chatgpt-app/widgets/clarity-map.html`
    *   `docs/chatgpt_app_sdk_setup.md`
    *   `09_reviews/decisions.md`
*   **Alternatives Rejected:**
    1.  *Embedding the first prototype directly into the public Next.js app:* Rejected because Apps SDK needs an MCP endpoint and iframe widget contract that should be tested separately before becoming part of the public deployment.
    2.  *Starting with authenticated client data or write actions:* Rejected because the first version should verify the App SDK mechanics without handling credentials, private client data, or irreversible operations.
*   **Open Questions:**
    *   Which production host should serve the MCP endpoint if the prototype moves beyond local testing?
    *   Should the first public app remain a clarity-map tool, or expand into saved workflow-audit sessions?
    *   What privacy policy, support URL, logo, screenshots, and test prompts should be prepared before public submission?

#### Deployment Update: 2026-06-27
*   **Status:** Implemented (`[Fact]`)
*   **Decision:** Deploy the standalone ChatGPT App SDK prototype to Vercel as project `chatgpt-app`.
*   **Rationale:** ChatGPT Developer Mode and later submission need an HTTPS-accessible MCP endpoint. Vercel is already part of the Kramaniti infrastructure and can host the MCP server without adding a separate hosting provider.
*   **Production URL:** `https://chatgpt-app-six-silk.vercel.app`
*   **Verified Connector URL:** `https://chatgpt-app-six-silk.vercel.app/mcp`
*   **Verification:** `tools/list` returned the `create_clarity_map` tool, and `tools/call` returned structured content for strategy, systems, content, sequence, and guardrails.
*   **Open Questions:**
    *   Should this remain on the generated Vercel domain or move to a branded subdomain before submission?
    *   Which privacy policy and support URLs should be used for the Apps SDK submission package?
    *   Should persistence be session-only, Supabase-backed, or Vercel-backed in the next iteration?

#### Product Direction Update: 2026-06-27
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Evolve the prototype from a single clarity-card tool into a session-based Kramaniti Clarity Companion with separate context-analysis and operating-map tools.
*   **Rationale:** The first technical prototype worked inside ChatGPT, but the submission candidate should better use Kramaniti's expertise: helping people turn conversation-provided context and user-confirmed memory-like signals into clarity before tool choice, workflow design, and content direction.
*   **Affected Files:**
    *   `website/chatgpt-app/src/mcp.ts`
    *   `website/chatgpt-app/widgets/clarity-map.html`
    *   `docs/chatgpt_app_sdk_setup.md`
    *   `09_reviews/decisions.md`
*   **Guardrails:**
    *   The app remains read-only and No Auth for this iteration.
    *   The app does not directly read private ChatGPT memories.
    *   The app does not persist user memory or client data.
    *   User correction overrides inferred or memory-like context.
*   **Open Questions:**
    *   Should saved workspace memory be added later with OAuth and Supabase/Vercel storage?
    *   Which exact app name should be used for submission: Kramaniti, Kramaniti Clarity Companion, or Kramaniti Clarity Map?
    *   `website/public/manifest.json`
    *   `website/public/manifest.webmanifest`
    *   `website/public/sw.js`
*   **Alternatives Rejected:**
    1.  *Keeping both `studio/` and `website/src/app/studio/`:* Rejected because it creates two surfaces for the same product idea and increases maintenance confusion.
    2.  *Keeping placeholder `/dashboard` pages for someday:* Rejected because they are not part of the current implementation and Decision 12 routes agent management into Studio.
    3.  *Flattening the numbered top-level workspace folders:* Rejected because those folders encode ownership, local rules, and agent-readable context.
*   **Guardrails:**
    *   Do not create a new root-level app without a new decision log entry.
    *   Keep generated files such as `.next/`, `out/`, `next-env.d.ts`, `*.tsbuildinfo`, `.vercel/`, and `.DS_Store` out of source control.
    *   Preserve `website/.env.local` locally and never commit or print secret values.
    *   Treat `/` as the active public base path unless a new deployment decision reintroduces `/kramaniti`.
*   **Open Questions:**
    *   Should `08_brand_assets/exports/kramaniti_brochure.pdf` become a public download or stay internal?
    *   Should a non-secret `.env.example` be added for local setup?

### Decision 14: Populate Brand Assets and Flatten Sparse Knowledge Folders
*   **Date:** 2026-06-12
*   **Area:** Repository organization, brand assets, knowledge-base usability
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Rename `08_assets/` to `08_brand_assets/`, populate it with real brand files, remove empty `.gitkeep` asset shells, and flatten low-value one-file folders across founder context, content, AI strategy, business build, and review governance.
*   **Rationale:** The founder clarified that the problem was not only generated clutter, but the human-facing folder model. Empty folders made the workspace feel incomplete, and one-file folders added navigation friction. The simplified structure keeps top-level ownership intact while making the actual files easier to see and use.
*   **Source or Evidence:** Founder clarification on 2026-06-12: logos and assets should visibly live under a brand assets folder, and simplification should apply across file and folder types.
*   **Affected Files and Folders:**
    *   `02_founder_context/`
    *   `03_brand_strategy/`
    *   `04_content_system/`
    *   `05_ai_strategy/`
    *   `07_business_build/`
    *   `08_brand_assets/`
    *   `09_reviews/`
    *   `README.md`
    *   `AGENTS.md`
    *   Local `AGENTS.md` files
    *   `06_ai_agent_context/agents/`
    *   `06_ai_agent_context/system_prompts/master_context.md`
    *   `docs/repo_organization_audit.md`
*   **Alternatives Rejected:**
    1.  *Leaving empty asset folders in place:* Rejected because it hides the actual brand materials and makes the repo feel unfinished.
    2.  *Moving website runtime assets completely out of `website/public/assets/`:* Rejected because the Next.js website needs public copies for static serving.
    3.  *Flattening framework folders inside `website/src/`:* Rejected because App Router and API route folders are functional structure, not organizational clutter.
*   **Guardrails:**
    *   Keep top-level numbered ownership folders unless a future decision changes the operating model.
    *   Keep public runtime assets in `website/public/assets/` only when the website actively serves them.
    *   Keep source/reference assets, exports, founder media, and reusable graphics in `08_brand_assets/`.
    *   Avoid `.gitkeep` placeholder folders unless there is a clear near-term reason to preserve an empty category.
*   **Open Questions:**
    *   Which founder-media assets are approved for repeated public use?
    *   Should future social/deck exports get their own subfolder under `08_brand_assets/exports/` once they exist?

### Decision 15: Add KCS - Kramaniti Content Studio Inside the Website App
*   **Date:** 2026-06-13
*   **Area:** Website, Studio tooling, content production
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Add a local `/KCS` route inside the active `website/` app for KCS - Kramaniti Content Studio, a chat-planned and browser-rendered surface for premium Kramaniti infographic videos.
*   **Rationale:** Kramaniti needs a practical way to turn founder ideas, strategic messages, and content briefs into scene-by-scene infographic video plans using the brand design kit. The founder clarified that the existing `/design-studio` surface is a separate prototype and should not be used for this tool. Keeping KCS inside `website/` preserves the one-active-app boundary from Decision 13 while giving the founder a distinct local page for IDE-driven content planning and browser preview.
*   **Source or Evidence:** Founder request on 2026-06-13 to create a separate tool named KCS - Kramaniti Content Studio, plus a reusable IDE skill that first understands the video query, strategizes scene by scene, and chooses diverse premium infographic designs aligned with the brand.
*   **Affected Files:**
    *   `website/src/app/KCS/page.tsx`
    *   `website/src/components/KCS/KcsWorkbench.tsx`
    *   `website/src/components/KCS/KcsWorkbench.module.css`
    *   `website/src/lib/KCS/sceneSequence.ts`
    *   `docs/kcs_content_studio.md`
    *   `docs/kramaniti_site_implementation_plan.md`
    *   `/Users/karanchordia/.codex/skills/kramaniti-content-studio/`
*   **Alternatives Rejected:**
    1.  *Using the `/design-studio` prototype:* Rejected because the founder clarified it was built separately and should not define KCS.
    2.  *Creating a second root-level app:* Rejected because Decision 13 keeps `website/` as the only active web app.
    3.  *Building MP4 export before the KCS model stabilizes:* Rejected because the first useful workflow is a high-quality local strategy, preview, and screen-capture surface.
    4.  *Making the tool a public marketing page:* Rejected because this is an internal production workbench, not a first-impression public sales surface.
*   **Guardrails:**
    *   Do not invent public claims, client names, metrics, testimonials, or proof while creating scenes.
    *   Keep scene language aligned with strategy before tools, systems before scale, and story after clarity.
    *   Make scene designs diverse according to the user's query instead of repeating one visual template.
    *   Keep generated video exports under `08_brand_assets/exports/` unless explicitly serving them from the website.
    *   Do not store secrets, client data, or private source files in scene definitions.
*   **Founder Clarification Update (2026-06-13):**
    *   **Status:** Implemented (`[Fact]`)
    *   **Clarification:** The KCS UI should not show the video brief, strategy notes, scene-planning cards, implementation checklists, capture plan, copied IDE prompt, or similar planning information. The intended workflow is chat-first: the founder opens Codex in this repository, says `Design`, provides the idea, reviews the scene-by-scene draft in Codex chat, approves it, and only then the agent builds the connected premium scene sequence in `/KCS`.
    *   **Implementation Impact:** KCS was revised from an on-screen planning cockpit into a render-only scene player using `website/src/lib/KCS/sceneSequence.ts`. The reusable `kramaniti-content-studio` skill now carries the planning workflow and approval gate.
    *   **Additional Affected Files:**
        *   `website/src/lib/KCS/sceneSequence.ts`
        *   `/Users/karanchordia/.codex/skills/kramaniti-content-studio/SKILL.md`
        *   `/Users/karanchordia/.codex/skills/kramaniti-content-studio/references/storyboard.md`
        *   `/Users/karanchordia/.codex/skills/kramaniti-content-studio/references/visual-diversity.md`
*   **Open Questions:**
    *   Should automated MP4 export use browser frame capture plus `ffmpeg`, Playwright screenshots plus `ffmpeg`, or a dedicated rendering library?
    *   Should KCS later add a real frame timeline, voiceover timing, and audio bed controls?

### Decision 16: Add Clarity Engine as a Focused Public Interactive Tool
*   **Date:** 2026-06-16
*   **Area:** Website, interactive tooling, offer entry point
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Add a standalone `/clarity-engine` route that helps founders, freelancers, and early operators clarify an idea, identify workflow friction, choose a practical AI-assisted system path, and generate initial brand presence directions.
*   **Rationale:** The founder observed that many people in co-working environments want to start companies, freelance around a problem, or use AI to create something, but lack a structured clarity context and operating path. Kramaniti can serve them through an interactive tool that reflects the brand method without forcing them into a cluttered internal Studio surface.
*   **Source or Evidence:** Founder request on 2026-06-16 to create a premium interactive web app with Kramaniti characteristics, crucial questions, clarity context, workflow suggestions, and brand presence ideas. Founder clarification that the tool should not use Studio because Studio is too cluttered.
*   **Affected Files:**
    *   `website/src/app/clarity-engine/page.tsx`
    *   `website/src/app/clarity-engine/ClarityEngine.module.css`
    *   `website/src/components/layout/Navbar.tsx`
    *   `docs/kramaniti_site_implementation_plan.md`
    *   `09_reviews/decisions.md`
*   **Alternatives Rejected:**
    1.  *Extending `/studio`:* Rejected because the founder clarified Studio is too cluttered for this user-facing tool.
    2.  *Waiting for Groq integration before building the UX:* Rejected because the interactive experience, question architecture, and local synthesis can be useful before provider-backed generation is wired.
    3.  *Making it a marketing landing page:* Rejected because the requested value is an interactive working tool, not a static pitch.
*   **Guardrails:**
    *   Keep the tool business-first and aligned to strategy before tools, systems before scale, and story after clarity.
    *   Do not invent client names, testimonials, metrics, case studies, or permission-sensitive proof.
    *   Keep AI as an assistance layer with explicit human judgment gates.
    *   Treat future Groq calls as a generation layer behind the existing intake and blueprint model, not as the product experience itself.
*   **Open Questions:**
    *   Should the first live Groq version save submissions to a database, email the exported brief, or remain browser-local?
    *   Should this become the primary lead magnet before the AI Workflow Audit, or stay a secondary tool in navigation?

*   **2026-06-25 Clarity Engine Personalization Update:**
    *   The founder clarified that Clarity Engine should balance the existing diagnostic pattern with more flexible, context-aware questioning.
    *   The Engine should still gather the essential blueprint inputs, but each next question should reference the user's actual intent, project context, workflow, audience, or blocker when that context is available.
    *   Guardrail: do not turn the flow into open-ended coaching. Keep the six diagnostic areas and maximum-question discipline, but make the wording feel personally generated rather than like a generic form.

### Decision 17: Retire Static Export To Support Clarity Engine AI Runtime
*   **Date:** 2026-06-16
*   **Area:** Website, deployment architecture, AI runtime
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Remove the website's `output: 'export'` static-export setting and treat the site as a standard Next.js deployment so route handlers can power the Clarity Engine assistant.
*   **Rationale:** The redesigned Clarity Engine now depends on a server-side Groq integration. Static export cannot compile or serve route handlers, so keeping the export-only deployment model would make the assistant cosmetic only. The website already had API routes in the codebase, which made the static-only setup an architectural mismatch.
*   **Source or Evidence:** Founder request on 2026-06-16 to implement a genuine AI-driven assistant flow plus Groq integration; build-time failure showing `export const dynamic = "force-dynamic"` cannot be used with `output: export`.
*   **Affected Files:**
    *   `website/next.config.ts`
    *   `vercel.json`
    *   `website/README.md`
    *   `website/CLAUDE.md`
    *   `website/AGENTS.md`
    *   `docs/kramaniti_site_implementation_plan.md`
    *   `09_reviews/decisions.md`
*   **Alternatives Rejected:**
    1.  *Keeping static export and adding a same-repo Groq route:* Rejected because Next.js export mode does not support route handlers.
    2.  *Calling Groq directly from the browser:* Rejected because it would expose credentials and break the repo's no-secrets rule.
    3.  *Leaving the assistant entirely local and heuristic-only:* Rejected because the founder explicitly asked for Groq integration.
*   **Guardrails:**
    *   Keep AI credentials server-side only.
    *   Preserve the custom-domain root deployment path.
    *   Maintain a local fallback interaction path when the runtime endpoint or key is unavailable.
*   **Open Questions:**
    *   Should the production deployment keep all route handlers inside the website app, or should heavier inference move to a separate backend later?
    *   Should the Clarity Engine store sessions, or remain ephemeral by default?

### Decision 18: Simplify Studio Into an Agent Operating Console
*   **Date:** 2026-06-19
*   **Area:** Studio frontend, agent operations, governance
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Replace the planner-plus-Agent-OS Studio workbench with a focused agent operating console that preserves the Studio visual design while simplifying the workflow to Founder Input -> Routing Decision -> Draft Output -> Governance Review -> Founder Approval -> Memory Note.
*   **Rationale:** The earlier Studio direction combined planning dossier generation, project tools, task boards, roster inspection, LM Studio setup, and model prompting in one surface. The founder said the experience felt too complex and asked to keep the design intact while replacing the execution plan with a simpler operating protocol.
*   **Source or Evidence:** Founder request on 2026-06-19 to implement the simplified Studio plan and use the Clarity Engine UX as inspiration.
*   **Affected Files:**
    *   `website/src/app/studio/page.tsx`
    *   `website/src/app/studio/studio.module.css`
    *   `website/src/lib/studio/agentOS.ts`
    *   `docs/kramaniti_site_implementation_plan.md`
    *   `09_reviews/decisions.md`
*   **Alternatives Rejected:**
    1.  *Keeping the full dashboard-style Studio workbench:* Rejected because it created unnecessary complexity for founder-facing agent routing.
    2.  *Keeping LM Studio as a visible first-class tab:* Rejected for this iteration because local model experimentation should not dominate the operating surface.
    3.  *Creating a separate agent dashboard route:* Rejected because Studio can keep the visual language while becoming a focused operating console.
*   **Claim Guardrails:**
    *   Studio may route, draft, summarize, and prepare memory notes.
    *   Studio must not publish, invent proof, change pricing, handle credentials, make client-facing promises, or create external commitments.

### Decision 19: Add Global Kramaniti Website Assistant
*   **Date:** 2026-06-20
*   **Area:** Website, public assistant, AI runtime, knowledge access
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Add a global Kramaniti assistant to the public website as a bottom-right Clarity Engine-inspired blob that expands into a centered premium chat interface.
*   **Rationale:** The public site now needs a lightweight conversational layer that can answer questions about Kramaniti's method, services, founder context, Clarity Engine, Studio direction, proof rules, and current public content without forcing visitors into a separate dashboard or cluttering the homepage.
*   **Source or Evidence:** Founder request on 2026-06-20 to build a Kramaniti chatbot assistant with company and repository knowledge, a premium UI/UX, the Clarity Engine AI blob as character, a fixed bottom-right launcher, and Groq SDK calls using GPT-OSS 120B.
*   **Affected Files:**
    *   `website/src/app/layout.tsx`
    *   `website/src/app/api/chat/route.ts`
    *   `website/src/components/assistant/KramanitiAssistant.tsx`
    *   `website/src/components/assistant/KramanitiAssistant.module.css`
    *   `website/src/lib/kramaniti-assistant/knowledge.ts`
    *   `docs/kramaniti_site_implementation_plan.md`
*   **Alternatives Rejected:**
    1.  *Keeping the old Studio chatbot widget:* Rejected because it was not mounted globally, carried outdated Gemini wording, and did not match the requested Clarity Engine character direction.
    2.  *Calling Groq directly from the browser:* Rejected because it would expose credentials and conflict with the repository's no-secrets rule.
    3.  *Dumping every repository file directly into the browser:* Rejected because a public assistant should use curated server-side context and proof guardrails instead of exposing raw internal workspace material.
*   **Guardrails:**
    *   Keep `GROQ_API_KEY` server-side only.
    *   Default to `openai/gpt-oss-120b`, with `GROQ_CHAT_MODEL` available as an override.
    *   Keep public-facing answers business-first and aligned to strategy before tools, systems before scale, and story after clarity.
    *   Treat vague, greeting-like, or low-signal visitor prompts as a reason to ask one concise clarifying question instead of giving a full method explanation.
    *   Do not invent claims, metrics, testimonials, client permissions, pricing, or project outcomes.
    *   Do not reveal secrets, environment variables, raw internal file dumps, or private implementation details.
*   **Open Questions:**
    *   Should future versions add retrieval indexing instead of curated runtime context?
    *   Should assistant conversations be ephemeral, saved to a CRM, or stored only after explicit visitor consent?
    *   Should the assistant later support lead capture or remain an educational guide until the contact backend is finalized?

*   **2026-06-21 Behavior Update:**
    *   The assistant now carries explicit identity and domain-boundary instructions in its curated runtime context.
    *   It must answer that Karan Chordia is the founder behind Kramaniti when visitors ask who founded Kramaniti, this company, this website, or use likely speech-to-text wording such as "common people" in that context.
    *   It should answer employee/operator workflow questions by explaining Kramaniti's service approach: understand the role, map recurring tasks and handoffs, separate human-led, AI-assisted, and automated steps, define review and override rules, and guide serious prospects toward an AI Workflow Audit.
    *   Local fallback behavior now includes founder and workflow-service answers so the widget remains coherent when Groq is not configured.

### Decision 20: Add Kramaniti Clarity Square as an Ongoing Public Clarity Ecosystem
*   **Date:** 2026-06-22
*   **Area:** Website, public platform, community strategy, offer entry point
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Add a standalone `/clarity-square` route for Kramaniti Clarity Square, a free AI-assisted clarity network for founders and early builders that combines a curated forum, private idea vault, weekly digest, and clarity brief generator.
*   **Rationale:** The founder described a possible company platform for founders who want clarity on harnessing AI and individuals who want to start an idea but lack a clear path. The accepted foundation positions the product as an AI-assisted clarity ecosystem, not a generic AI social network. This route gives the concept a usable v1 while keeping it distinct from Clarity Engine and avoiding premature backend complexity.
*   **Source or Evidence:** Founder request on 2026-06-22 to implement the Clarity Square foundation plan with two separated tracks, private memory, public learning, weekly AI digest, and clarity brief output.
*   **Affected Files:**
    *   `website/src/app/clarity-square/page.tsx`
    *   `website/src/app/clarity-square/ClaritySquare.tsx`
    *   `website/src/app/clarity-square/ClaritySquare.module.css`
    *   `website/src/components/layout/Navbar.tsx`
    *   `website/src/components/layout/Navbar.module.css`
    *   `website/src/app/sitemap.ts`
    *   `docs/kramaniti_site_implementation_plan.md`
    *   `09_reviews/decisions.md`
*   **Alternatives Rejected:**
    1.  *Building a generic community feed:* Rejected because Kramaniti's value is clarity, workflow thinking, and proof-safe operating direction, not engagement volume.
    2.  *Making v1 a paid membership product:* Rejected because the current role is a free ecosystem and lead path toward AI Workflow Audit and deeper services.
    3.  *Merging the product into Clarity Engine:* Rejected because Clarity Engine is a single diagnostic session, while Clarity Square is ongoing memory, community engagement, and weekly progress.
    4.  *Adding accounts, emails, or backend persistence immediately:* Rejected because browser-local state is enough to validate the interaction model without handling private user data in production infrastructure.
*   **Guardrails:**
    *   Do not call Clarity Square an AI social network.
    *   Keep private idea vault entries private by default.
    *   Keep AI as an assistive layer for summaries, sharper questions, digest memos, and briefs; humans own strategy, claims, pricing, and decisions.
    *   Any future external market or tool updates must be source-linked and date-stamped.
    *   Do not add payments, public proof claims, user accounts, CRM storage, or email delivery without a newer decision and privacy/storage model.
*   **Open Questions:**
    *   Should the next iteration add authentication and server-side private vault storage?
    *   Should weekly digests become email-based, in-app only, or opt-in CRM notes?
    *   Should public forum posts be moderated by Kramaniti agents before publishing?

*   **2026-06-22 UX Update:**
    *   The Clarity Square route was redesigned from a traditional webpage-like surface into a premium dashboard experience.
    *   The canonical UX direction is now an app shell with left navigation, a compact top command bar, track switcher, privacy status, command intake, private vault, public learning, weekly digest, clarity brief, and workflow route panels.
    *   Future Clarity Square UI work should preserve the dashboard/operating-console model unless the founder explicitly asks to return to a landing-page style.

*   **2026-06-23 Sketch Alignment Update:**
    *   The founder supplied a rough Clarity Square sketch that clarified the platform model: target audience and problem first, then community/platform, AI-enabled assistance, and founder/individual square.
    *   The dashboard was updated to show Who/Why, founders harnessing AI, individuals starting out, storage for ideas/projects, intelligent engagement, journey tracking, personalised insights, contribution connection, and engagement/validation loops.
    *   Future Clarity Square work should treat this sketch model as product structure, not as a literal visual wireframe.

*   **2026-06-23 Sequential UX Update:**
    *   The founder asked for the Clarity Square experience to stay very simple and unfold sequentially rather than showing every product block on one dashboard screen.
    *   The canonical UX is now: modern entry/sign-in screen, founder vs individual path selection, focused private intent capture, then a saved-context workspace that can progressively introduce digest, public-learning, and Clarity Brief actions.
    *   Future Clarity Square UI work should preserve this staged flow unless the founder explicitly asks for a dashboard mode again.

*   **2026-06-23 Clarity Engine Handoff Update:**
    *   The Clarity Square context workspace now prepares a browser-local handoff when the user chooses to continue into Clarity Engine.
    *   Clarity Engine consumes the handoff once, seeds its diagnostic session with the Square's intent, context, audience, blocker, and desired outcome, then continues from the current workflow question.
    *   This is not authenticated account memory or backend persistence; it is a v1 local bridge between two public diagnostic surfaces.

*   **2026-06-23 Supabase Storage Update:**
    *   The founder asked to connect Clarity Square to the existing Supabase project without creating a new project and without overlapping with recruiting-company database structures.
    *   Clarity Square now uses Supabase auth when env vars are configured, with email-first signup followed by username/password creation. Sign-in uses username/password through a schema-local username lookup function.
    *   The database design uses a dedicated `clarity_square` schema with `profiles`, `projects`, and `context_entries` tables, RLS policies scoped to `auth.uid()`, and explicit grants only for authenticated users.
    *   The signed-in UI now includes a profile/settings panel placeholder for future account, settings, and project-management surfaces.
    *   Future Clarity Square storage work must remain inside the `clarity_square` schema unless a newer database decision explicitly changes that boundary.

*   **2026-06-23 Dedicated Square Assistant Update:**
    *   The founder asked to disable the current global Kramaniti assistant on Clarity Square and replace it with a dedicated Clarity Square assistant.
    *   The global public assistant remains available on the rest of the website, but is route-hidden on `/clarity-square`.
    *   Clarity Square now has its own assistant menu surface, conversation UI, and user-visible Memory panel.
    *   The Square Assistant uses the member's saved context, project list, memory notes, and Kramaniti's curated repository context.
    *   Signed-in assistant conversations are stored in `clarity_square.assistant_messages`; assistant memory notes are stored in `clarity_square.assistant_memories`; both are RLS-protected and user-owned.
    *   The Square Assistant can create new private projects from a user query, while keeping all project rows under `clarity_square.projects`.
    *   Guardrail: this assistant may summarize, challenge, remember, and draft projects, but it must not make founder decisions, invent proof, promise outcomes, or present unsupported current-market/tool claims without dated sources.

*   **2026-06-23 Projects Finder Update:**
    *   The founder asked to polish the Projects section first and make it behave like a folder-based workspace inspired by Mac Finder navigation.
    *   Projects now use a three-pane workspace: folder rail, project rows, and preview/action pane.
    *   Users can create folders, browse All Projects or Unfiled, search project rows, select a project, preview its context, open it, and move it into a folder.
    *   Signed-in folders are stored in `clarity_square.project_folders`; projects reference them through `clarity_square.projects.folder_id`.
    *   Guardrail: folder storage and project moves must remain inside the isolated `clarity_square` schema with RLS ownership checks. Do not reuse recruiting-company tables.

*   **2026-06-23 Realtime Workspace Context Update:**
    *   The founder clarified that the Square Assistant must know manually created and assistant-created project context, and that counts/state should update across the platform in realtime.
    *   Clarity Square now refreshes the signed-in workspace before assistant requests and sends folder names, project data, project questions/actions, selected project, context entries, and memory notes to the Square Assistant.
    *   The frontend subscribes to realtime changes for `clarity_square.projects`, `project_folders`, `context_entries`, `assistant_messages`, and `assistant_memories`.
    *   The Supabase realtime publication now includes those Clarity Square workspace tables.
    *   Guardrail: realtime must remain scoped to user-owned rows through existing RLS policies and must not expose recruiting-company tables or unrelated schemas.

*   **2026-06-24 Project Workspace Update:**
    *   The founder asked for project creation to begin with a direct "what is this project about?" input, and for assistant-created projects to prefill that operating context from the assistant conversation.
    *   Projects now include `project_instruction`, which acts as the project-level operating context for future output.
    *   Projects now support auto-built starter tasks, manually added user tasks, and project-specific assistant threads.
    *   The Square Assistant now uses one shared intelligent-action executor across the main assistant and project assistant, so project, folder, task, and memory drafts can save into the same workspace model instead of stopping as chat-only advice.
    *   Project tasks are stored in `clarity_square.project_tasks`; project assistant conversations continue to use `clarity_square.assistant_messages.project_id`.
    *   Guardrail: project instructions, tasks, and assistant threads must remain private, user-owned, and scoped inside the isolated `clarity_square` schema with RLS ownership checks.

*   **2026-06-24 Founder/Solopreneur Square Update:**
    *   The founder clarified that Clarity Square should behave like a focused social platform for founders and solopreneurs, with two distinct paths.
    *   Founder Track users should be able to post real problem statements as threads that solopreneurs can see and respond to with useful work, ideas, or experiments.
    *   Solopreneur Track users should be able to share work, ideas, prototypes, or interesting signals that can connect back to founder problems.
    *   The first implementation adds a local-first Square feed, seeded founder problem threads, seeded solopreneur shares, a path-aware composer, filters, contribution signals, assistant handoff, and project creation from a thread.
    *   Guardrail: keep this as a founder/solopreneur clarity network, not a generic social media feed optimized for engagement volume. Future persistence should stay inside the `clarity_square` schema with RLS and an explicit moderation/privacy model.

*   **2026-06-24 Account Path Boundary Update:**
    *   The founder clarified that the selected signup path should determine the user's Square capabilities.
    *   Clarity Square now stores the selected signup path in `clarity_square.profiles.preferred_track` and restores that path after sign-in.
    *   Founder accounts are routed toward founder problem statements, founder-owned context capture, and founder-typed projects. Solopreneur accounts are routed toward work/idea sharing, solopreneur context capture, and solopreneur-typed projects.
    *   Guardrail: do not expose founder-only creation controls to solopreneur accounts, or solopreneur-only creation controls to founder accounts, unless a newer product decision explicitly changes the account-role model.

*   **2026-06-24 Square Thread UX Density Update:**
    *   The founder clarified that the Square page should behave more like a social-media thread surface, with room for future post-level functionality.
    *   The large informational Square header was removed. The Square tab now prioritizes the composer, feed filters, thread cards, metadata, tags, and action rows.
    *   Guardrail: avoid Clarity Square sections that use space only to convey information. Use screen area for effective UI: composers, filters, threads, actions, project/task surfaces, and interaction-ready workspace objects.

*   **2026-06-24 Assistant Menu Bar Update:**
    *   The Assistant page now supports multiple main assistant chat threads, with thread identity carried in assistant message metadata.
    *   The old right-side assistant information panel was removed in favor of a horizontal assistant menu bar under the route navigation.
    *   Guardrail: assistant menu bars should use compact action controls only: icons, button text, thread buttons, and grouped project actions. Do not add visible instructional labels or explanation blocks to that bar.

*   **2026-06-25 Loop Board Update:**
    *   The founder asked to implement Clarity Square agents as "loops" and add a Loop Board where users can access each loop directly.
    *   Clarity Square now exposes five user-facing loops: Signal Loop, Project Loop, Task Loop, Reflection Loop, and Brief Loop.
    *   Loop status is derived from existing user-owned workspace state: saved signal/project context, project tasks, assistant pending approvals, memories, and context entries.
    *   The Loop Board UX should behave as a simple guided runner: selecting a loop shows a visible context-gathering state, then a focused scan report. Avoid returning to a dense metrics-first loop dashboard.
    *   Loops are scanner-first experiences, not creation shortcuts. Project Loop scans all saved projects, folders, task load, and recent movement; Signal, Task, Reflection, and Brief loops scan their relevant source context before offering source navigation or assistant interpretation.
    *   Guardrail: keep loops as user-facing operating cycles, not internal Kramaniti company agents. Do not turn Clarity Square into a dense technical agent dashboard.
    *   Tasks became a dedicated main navigation page. It uses the existing `clarity_square.project_tasks` records, grouped by project, so assistant-created tasks, auto-generated project starter tasks, and manual user tasks remain one shared task system.
    *   The Start item was removed from the persistent main navigation to make space for Tasks. The start/auth experience can still exist as an entry state, but not as a standing nav destination.
    *   Memory now includes a Delete Data section where users can delete individual saved context entries, projects, tasks, memories, folders, and assistant threads. Destructive actions must remain explicit and confirmation-gated.
    *   A Supabase wiring backlog is documented in `docs/kramaniti_site_implementation_plan.md`: community posts, durable preferences, pending assistant approvals, empty thread shells, loop run history, saved-signal semantics, Engine handoffs, and signed-out session import should be treated as explicit future storage work rather than assumed to be complete.

*   **2026-06-25 Project-Centered Clarity Engine Writeback:**
    *   The founder clarified that Get Clarity should live naturally inside a project, use existing project context, and write the resulting Clarity Engine blueprint reports back to the same project area.
    *   Clarity Square project preview now exposes a Get Clarity action that passes project identity, folder identity, project instruction, and context into Clarity Engine.
    *   Clarity Engine Blueprint now offers "Save all to project" after the three blueprint agents finish. The Strategy, Systems, and Presence reports are saved as individual `clarity_square.project_reports` rows linked to the originating project.
    *   New projects created manually or through the Square Assistant must resolve to a folder before save. If no folder is selected or supplied, the app creates or reuses a folder based on the project title.
    *   Guardrail: blueprint reports are saved only after explicit user action. Do not silently persist generated reports during streaming.

*   **2026-06-27 Clarity Square ChatGPT Manager MVP:**
    *   The founder approved a second ChatGPT Apps SDK app for Clarity Square workspace management, excluding loop-related tools for the first MVP.
    *   The app is implemented as a separate Vercel-ready project, `clarity-square-chatgpt-app`. The target production MCP URL after Vercel project rename or alias setup is `https://clarity-square-chatgpt-app.vercel.app/mcp`.
    *   The MVP exposes tools for workspace overview, project listing/detail, project draft updates, task listing/drafting/status updates, memory listing, and memory draft creation.
    *   The app now exposes an OAuth bridge for ChatGPT with protected-resource metadata, authorization-server metadata, dynamic client registration, authorization-code + PKCE login, and encrypted short-lived app tokens.
    *   The OAuth login page verifies the user's Clarity Square username/email and password through Supabase Auth. Tool calls decrypt the app token server-side and use the user's Supabase session token so `clarity_square` RLS remains the data-access authority.
    *   No service-role key is used.
    *   Guardrail: this app should be configured as OAuth in ChatGPT. Do not publish or test the real user-data version as a No Auth connector.

*   **2026-06-30 Clarity Square Rename Update:**
    *   [Fact] The founder decided the service name is Clarity Square.
    *   [Fact] The website route, API route, browser-local storage keys, Supabase schema references, ChatGPT manager package, support docs, and brand asset path were renamed to Clarity Square naming.
    *   [Fact] Compatibility remains for existing links, local browser handoffs, and already-applied database schemas through explicit redirect, local-storage import, and schema-rename migration paths.
    *   Guardrail: future product work should use Clarity Square for public copy, internal identifiers, database schema references, and ChatGPT manager naming. Legacy-name references should appear only where needed for migration or redirect compatibility.

### Decision 21: Add Insights Growth Steward for Editorial SEO Support
*   **Date:** 2026-07-07
*   **Area:** Content system, agent operations, website SEO, Insights publishing
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Add an Insights Growth Steward as a focused growth specialist for Kramaniti Insights, instead of overloading the recurring publisher automation with every editorial SEO enhancement.
*   **Rationale:** The twice-weekly Insights publisher should remain responsible for drafting, validation, commit, and push. Internal contextual links, source freshness judgment, category-matched soft CTAs, and periodic cluster-post opportunities are recurring editorial-growth checks that need a durable owner and playbook.
*   **Affected Files:**
    *   `06_ai_agent_context/agents/insights_growth_steward.json`
    *   `06_ai_agent_context/memory/insights_growth_steward/active_context.md`
    *   `04_content_system/insights_growth_playbook.md`
    *   `06_ai_agent_context/AGENTS.md`
    *   `04_content_system/AGENTS.md`
    *   `06_ai_agent_context/routing/task_router.md`
    *   `06_ai_agent_context/routing/task_router.json`
    *   `docs/insights_seo_agent.md`
    *   `website/src/app/insights/[slug]/page.tsx`
    *   `website/src/app/insights/[slug]/Article.module.css`
*   **Guardrails:**
    *   Do not claim traffic, backlink, ranking, lead, revenue, or conversion impact unless analytics evidence is inspected.
    *   Do not add client proof, logos, testimonials, metrics, or case-study outcomes without proof and permission clearance.
    *   Do not add internal links for density alone; every link must improve reader navigation or context.
    *   Source links, inline citations, internal links, and cluster posts must preserve Kramaniti's core sequence: strategy before tools, systems before scale, story after clarity.

### Decision 22: Clarity Square Early-Journey and Community Quality Guardrails
*   **Date:** 2026-07-13
*   **Area:** Clarity Square product, privacy, activation, community
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Treat the first useful Clarity Square journey as a private, reviewed sequence: choose a path, create a Clarity Brief, approve a private project, and approve its first actions. Measure only the authenticated user's journey events by default.
*   **Rationale:** Product learning should not require exposing a member's context or creating an unprotected founder-wide analytics surface. The early community should reward specific, proof-safe contributions and project follow-through rather than generic engagement.
*   **Affected Files:**
    *   `supabase/migrations/20260713094600_clarity_square_product_events.sql`
    *   `website/src/app/clarity-square/ClaritySquare.tsx`
    *   `website/src/lib/clarity-square/supabase.ts`
*   **Guardrails:**
    *   Product-event rows are owner-readable and owner-insertable only through `clarity_square` RLS; do not expose cross-user analytics in the browser without an explicitly authorized, secured admin surface.
    *   Community posts remain visibility-confirmed and should foreground a real workflow, a testable contribution, or a human review boundary. Do not promise paid opportunities, outcomes, or engagement rewards.
    *   Saving a thread to a project prepares private follow-through; it must not publish a user's workspace context back to the Square.

### Decision 23: Private Client Hub as a Separate Delivery System
*   **Date:** 2026-07-13
*   **Area:** Client delivery, communication, project operations, assistant governance, website
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Add a private `/client-hub` workroom for Kramaniti and its clients rather than extending the public Clarity Square product. Each client receives a founder-provisioned login and membership-isolated workspace for projects, nested tasks, notes, messages, assistant drafts, and curated repository references.
*   **Rationale:** Client delivery needs a shared operating thread with explicit ownership, review, and privacy boundaries. Clarity Square serves a different public clarity-network purpose and should not become the storage or identity layer for private client work.
*   **Affected Files:**
    *   `website/src/app/client-hub/`
    *   `website/src/app/api/client-hub/`
    *   `website/src/lib/client-hub/`
    *   `website/src/data/client-hub-repositories.generated.json`
    *   `client-hub.config.json`
    *   `scripts/sync-client-hub.mjs`
    *   `supabase/migrations/20260713100327_kramaniti_client_hub.sql`
    *   `supabase/migrations/20260713102945_kramaniti_client_hub_fk_indexes.sql`
    *   `supabase/functions/client-hub-admin/`
    *   `docs/kramaniti_client_hub_setup.md`
*   **Guardrails:**
    *   Keep Client Hub data inside the isolated `kramaniti_hub` schema with membership-based RLS. Do not reuse Clarity Square or unrelated public tables.
    *   Keep public signup disabled. Client accounts are created by a verified owner through the protected `client-hub-admin` Edge Function and must replace temporary passwords at first sign-in.
    *   Assistant writes remain visible and approval-gated. Task decomposition should create an operating sequence, not generic busywork.
    *   Repository reflection is metadata-only and allowlist-first. Do not expose file contents, absolute paths, remotes, secrets, finance material, or unapproved client directories.
    *   Shared notes are client-visible; internal notes and internal repository references remain owner/collaborator-only.
    *   Keep the route private, excluded from the public sitemap, and hidden from the global public assistant.

### Decision 24: Kramaniti HQ as the Founder Operating Layer
*   **Date:** 2026-07-20
*   **Area:** Company operations, portfolio, client delivery, repository intelligence, website
*   **Status:** Implemented (`[Recommendation]`)
*   **Decision:** Add an owner-only `/hq` command centre as a separate founder experience while reusing the Client Hub authentication, workspace, Supabase and repository-sync foundation. Keep `/client-hub` scoped to client collaboration and delivery.
*   **Rationale:** Kramaniti is the primary company and needs one operating picture across internal product work, client engagements, relationship follow-ups and repository movement. Placing cross-client commercial and priority context inside Client Hub would confuse its purpose and risk inappropriate visibility. Building an unrelated standalone app would duplicate the secure foundation and create another system to maintain.
*   **Affected Files:**
    *   `website/src/app/hq/`
    *   `website/src/app/api/hq/repository-sync/`
    *   `website/src/lib/client-hub/supabase.ts`
    *   `website/src/components/assistant/RouteAwareAssistant.tsx`
    *   `kramaniti-hq.config.json`
    *   `scripts/sync-kramaniti-hq.mjs`
    *   `supabase/migrations/20260720040451_kramaniti_hq_portfolio.sql`
    *   `docs/kramaniti_hq_operating_guide.md`
*   **Guardrails:**
    *   HQ portfolio and founder-action records remain globally owner-only through explicit RLS. Do not grant client or collaborator access to cross-workspace commercial, relationship or priority context.
    *   Founder actions remain separate from client-visible delivery tasks. Use Client Hub for work a client may see and HQ for founder commitments, follow-ups and portfolio decisions.
    *   Repository pulse is explicit-allowlist, metadata-only and path-sanitized. Do not index file contents, remotes, secrets, credentials, finance material or unapproved client data.
    *   Keep repositories, HQ and Client Hub as distinct sources of truth for implementation, company decisions and client-visible delivery respectively.
    *   Do not add autonomous messaging, silent record changes or task generation from every code TODO. Human control remains the operating boundary.

### Decision 25: Make Kramaniti HQ a Read-Only Tracking Surface
*   **Date:** 2026-07-20
*   **Area:** HQ product boundary, navigation, themes, repository tracking
*   **Status:** Implemented (`[Fact]`)
*   **Decision:** Simplify `/hq` into a read-only tracking surface with Today, Projects and Repositories views. Remove portfolio editing, action creation and status changes, and repository publishing from the interface. Replace the sidebar with a persistent floating top navigation, use the original Kramaniti mark, support light and dark themes, and increase the default reading size.
*   **Rationale:** HQ is intended to help the founder regain context and understand movement across projects. Editing business records or publishing repository snapshots from the same surface makes its authority unclear and increases cognitive load.
*   **Guardrails:**
    *   HQ may read authenticated owner-only operating data and listen for source-data changes.
    *   HQ must not create, update, complete, delete or publish records from its interface.
    *   Repository activity must be described as snapshot-based unless a true hosted webhook or scheduled sync is implemented.

### Decision 26: Add One Controlled Write Surface for Shared Client Tasks
*   **Date:** 2026-07-20
*   **Area:** HQ task management, Client Hub interoperability, client access control
*   **Status:** Implemented (`[Fact]`)
*   **Decision:** Preserve project status and repository tracking as read-only, but add a dedicated Tasks view that creates and updates `kramaniti_hub.tasks` inside the selected client workspace. Add a persistent client-focus rail that scopes Today, Tasks, Projects and Repositories to one workspace.
*   **Rationale:** Task management is a deliberate operational action rather than an accidental edit to tracked business or repository state. Reusing Client Hub tasks gives the founder one task source that can later be shown to each client through their existing workspace credentials.
*   **Access boundary:**
    *   Workspace clients may select tasks in their own workspace through the existing membership-scoped RLS policy.
    *   Only owner and collaborator roles may insert or update tasks.
    *   HQ portfolio records, founder-only actions and repository snapshots retain their existing privacy boundaries.
    *   Client access belongs in Client Hub; clients do not receive access to the cross-client HQ route.

### Decision 27: Add a Workspace-Scoped Natural-Language Task Assistant
*   **Date:** 2026-07-20
*   **Area:** HQ task operations, AI assistant, Supabase authorization and auditability
*   **Status:** Implemented (`[Fact]`)
*   **Decision:** Add an owner-authenticated HQ assistant that reads and manages tasks only inside the workspace currently selected in the client-focus rail. Reuse the configured Groq assistant provider and the existing Client Hub task, assistant-message and assistant-action tables.
*   **Capabilities:** Create tasks; modify title, description, priority, due date, project and status; start, wait, review, complete, reopen or archive tasks; answer questions from the selected task list.
*   **Guardrails:**
    *   The server validates every task and project identifier against the selected workspace before applying an operation.
    *   Cross-workspace requests, invented identifiers and ambiguous task matches must not be applied.
    *   The route requires the global owner role and uses the authenticated user client, preserving workspace RLS.
    *   Applied actions are recorded in the existing assistant audit tables.
    *   The assistant has no tools for messaging clients, editing portfolio state, changing repositories, publishing, finance or deleting data permanently.

### Decision 28: Establish Kramaniti Blocks as a Modular Workflow Workspace
*   **Date:** 2026-08-17
*   **Area:** Product architecture, workflow execution, review governance, website
*   **Status:** First vertical slice implemented (`[Recommendation]`)
*   **Decision:** Add Kramaniti Blocks as an isolated `/blocks` route inside the existing `website/` app. Define Blocks as the reusable workflow-execution layer: each block has explicit inputs, outputs, ownership, execution modes, and human review gates. Keep the initial slice local and mock-backed until tenancy, the first executable workflow, and the production data boundary are founder-approved.
*   **Rationale:** Kramaniti has adjacent surfaces for agent routing, founder tracking, client delivery, and guided clarity, but no product whose primary object is a repeatable, reviewable workflow. Keeping Blocks inside the single active web app preserves Decision 13 while an isolated route prevents its operating-console model from leaking into the public website.
*   **Affected Files:**
    *   `website/src/app/blocks/`
    *   `website/src/lib/blocks/blocksData.ts`
    *   `website/src/components/assistant/RouteAwareAssistant.tsx`
    *   `docs/kramaniti_blocks_architecture.md`
*   **Guardrails:**
    *   Blocks owns reusable workflow execution; Studio owns agent routing; HQ owns founder tracking; Client Hub owns client-visible delivery.
    *   The first slice does not call models, persist data, contact external systems, or imply live integrations.
    *   A block cannot be labeled available until its input contract, output contract, review owner, and failure path are implemented.
    *   Consequential actions remain paused behind named human review.
*   **Open Questions:**
    *   Is Blocks internal, client-facing, or a tiered combination of both?
    *   Which workflow should become the first real executable block?
    *   Should Blocks reuse Client Hub tenancy or receive an isolated schema?

### Decision 29: Establish Semantic Signals as the Spatial Experience Language
*   **Date:** 2026-08-17
*   **Area:** Public website, brand interaction system, accessibility, motion
*   **Status:** Implemented (`[Fact]`)
*   **Decision:** Add a dedicated `/experience` route that uses the brand-book flow-line, node, orbit, grid, and evidence principles as one scroll-led operating narrative. Treat light as a semantic state—not decoration—with the shared sequence `dormant`, `input`, `handoff`, `focus`, and `complete`. Tie section brightness continuously to the travelling scroll signal, give the focused section a clearly stronger warm-white crest against graphite dormant sections, and present Insights as a maintainable vertical evidence relay whose three thresholds resolve against one focused article. Expose the route through a compact `EXP` control in the public header on desktop and mobile.
*   **Rationale:** The public website remains the primary information surface. The spatial experience adds a more memorable entry into Kramaniti's strategy-to-system logic while preserving proof-safe copy and a direct return to the information-led site. Scroll, keyboard, touch, and pointer interactions all resolve to the same visible states; reduced-motion users receive the same information without transitional animation. The stronger luminance range makes the signal-to-section relationship legible instead of merely atmospheric. The compact `EXP` control makes the alternative experience discoverable without displacing the AI Workflow Audit as the primary public action. The evidence relay preserves the selected dot-and-line language across devices without the geometry and rendering overhead of a deeper 3D corridor.
*   **Source or Evidence:** Founder-selected spatial concept; Kramaniti brand book pages 50–55; verified local `/experience` implementation and design QA.
*   **Affected Files:**
    *   `website/src/app/experience/`
    *   `website/src/lib/signalProtocol.ts`
    *   `website/design-references/kramaniti-signal-corridor-selected.png`
    *   `website/design-references/kramaniti-insights-evidence-relay-selected.png`
    *   `website/src/components/GlobalShockwave.tsx`
    *   `website/src/components/assistant/RouteAwareAssistant.tsx`
    *   `website/src/components/layout/Navbar.tsx`
    *   `website/src/app/sitemap.ts`
    *   `website/design-qa.md`
*   **Alternatives Rejected:** A purely decorative 3D page, a simulated account experience, independent animation effects without a shared meaning, and the perspective insight corridor whose maintenance and cross-device smoothness costs exceeded its information value.
*   **Guardrails:**
    *   Every illuminated node must identify a current input, focus, handoff, or completed outcome.
    *   Scroll-linked motion must never intercept normal scrolling, hide required content, or become the only way to understand state.
    *   Keep personalisation browser-local and transient; the entry form does not create an account or persist user data.
    *   Preserve reduced-motion behavior, native controls, visible keyboard focus, textual state labels, and proof-safe public copy.
    *   Keep the public website available as the direct information-led alternative.
    *   Keep `EXP` secondary to the AI Workflow Audit CTA and label its destination accessibly.
*   **Open Questions:** Whether the semantic signal protocol should later extend to product surfaces beyond the public experience route.

### Decision 30: Establish a Square-First Website Design Language
*   **Date:** 2026-08-21
*   **Area:** Public website, brand identity, interface system, motion
*   **Status:** Founder-directed working standard (`[Fact]`)
*   **Decision:** Use the current homepage hero and floating navigation as the reference implementation for Kramaniti's evolving website design language. Retire circular nodes, orbit systems, radial diagrams, circular image masks, and decorative dot fields from new supporting-brand work. Express connection through orthogonal rails, persistent routes, travelling signals, square connectors, square gates, modular fields, and restrained 8 px interface geometry. Preserve the supplied Kramaniti mark without geometric redrawing; the square-first rule governs the supporting visual system, not the official identity asset.
*   **Rationale:** The current hero demonstrates a stronger balance of speed, clarity, premium restraint, and semantic motion than the earlier orbit-led approach. Square handoffs make system relationships legible without the rendering cost or visual heaviness of circular motion objects.
*   **Reference Artifact:** `08_brand_assets/exports/kramaniti_website_design_kit.pdf`
*   **Affected Files:**
    *   `website/src/components/sections/Hero.tsx`
    *   `website/src/components/sections/Hero.module.css`
    *   `website/src/components/layout/Navbar.tsx`
    *   `website/src/components/layout/Navbar.module.css`
    *   `scripts/render_kramaniti_website_design_kit.py`
*   **Migration Boundary:** The hero and navigation are the present reference baseline. Existing circular/orbital motifs elsewhere, including the optional spatial experience, remain legacy implementation until those surfaces are deliberately revised; this decision does not authorize an unreviewed site-wide rewrite.
*   **Guardrails:**
    *   A square should indicate an origin, handoff, decision, review gate, state, or completion—not become decorative noise.
    *   Motion must preserve native scrolling, avoid heavy continuous JavaScript, and provide an equivalent reduced-motion state.
    *   Rounded 8 px corners remain valid for ergonomic controls and functional containers.
    *   Public copy and diagrams remain proof-safe; do not invent clients, metrics, or outcomes.
    *   Formal print production values, alternate wordmark construction, and final approval cadence remain founder-approval items.

### Decision 31: Establish the Kramaniti Library as a Public Learning and Download Surface
*   **Date:** 2026-08-24
*   **Area:** Public website, practical AI adoption, reusable operating patterns
*   **Status:** First local prototype implemented (`[Recommendation]`)
*   **Decision:** Add a two-route public Library inside the active `website/` app. `/library` is the information and orientation surface; `/library/workspace` is the dashboard-like catalogue for small downloadable Markdown starter templates for agents, skills, plugin evaluation, and human review.
*   **Rationale:** The founder identified agents, skills, and plugins as a major near-term disruptive capability layer. Kramaniti can make the category legible by teaching a practical system: a role carries a bounded job, a skill supplies a repeatable method, a plugin connects a specific system, and a human owns consequential decisions. This extends the brand's adoption position without turning the public site into a generic tools directory.
*   **Affected Files:**
    *   `website/src/app/library/`
    *   `website/src/lib/library/libraryData.ts`
    *   `website/public/library/`
    *   `website/src/components/layout/Navbar.tsx`
    *   `website/src/app/sitemap.ts`
    *   `website/src/app/llms.txt/route.ts`
*   **Guardrails:**
    *   The library remains provider-neutral and does not imply real agent execution, plugins, account access, or integrations.
    *   No authentication or persistence is implied in the initial workspace. A future account layer may add saved resources and adapted patterns only after founder-approved product, data, and privacy decisions.
    *   Every template preserves a clear input boundary, output contract, named owner, and human-review path where appropriate.
    *   Do not publish a formal reuse license, contribution policy, warranties, client examples, or performance claims without founder approval.
    *   Keep Blocks separate: Library teaches reusable patterns; Blocks owns future reusable workflow execution.

### Decision 32: Add Private, User-Directed Template Adaptation to Kosh
*   **Date:** 2026-09-04
*   **Area:** Kosh accounts, private context, template adaptation, AI generation
*   **Status:** Local implementation (`[Recommendation]`)
*   **Decision:** Let a signed-in Kosh user save separate personal and professional context profiles, then explicitly choose one when adapting a starter template. Generate an ephemeral Markdown working copy through the existing server-side model provider and keep the canonical public template unchanged.
*   **Rationale:** Kosh becomes materially more useful when a sound operating pattern can begin in the user's real situation. Keeping context selection explicit and the output separate preserves user control, avoids silently rewriting public source material, and makes the adaptation boundary legible.
*   **Guardrails:**
    *   Context remains private to the authenticated Kosh profile and is retrieved under the user's RLS-scoped session.
    *   The interface must disclose that the selected context is sent to the configured model provider when the user requests an adaptation.
    *   Personal and professional context must remain separately selectable; Kosh must not silently combine them.
    *   Adaptation happens only after the user requests it for a named template and chosen context.
    *   The generated copy must preserve source purpose, safety boundaries, human-review points, and missing-information prompts.
    *   Do not invent names, evidence, clients, metrics, permissions, outcomes, or consequential decisions.
    *   Adapted copies are previewed and downloaded separately; this version does not overwrite canonical templates or persist generated content.
    *   Kosh remains a template-adaptation library, not an autonomous workflow executor. Blocks retains the execution boundary.

### Decision 33: Make Kosh Resources Public and Keep Working Copies Private
* **Date:** 2026-09-05
* **Area:** Kosh discovery, resource quality, member workspace
* **Status:** Local implementation; publication and Kosh database migration pending.
* **Decision:** Following the founder's request to implement the Kosh improvement recommendations, make the catalogue and full resource pages publicly readable. Reserve accounts for favourites, private context, adaptation and explicitly saved working copies.
* **Rationale:** Visitors can assess resource quality before registering. A single resource page connects instructions, examples and an editable copy without stacked dialogs.
* **Source:** Founder request in the Kosh analysis and implementation conversation, 2026-09-05.
* **Affected files:** `website/src/app/library/`, `website/public/library/`, `website/src/lib/library/`, `website/src/lib/kosh/`, `website/src/app/api/kosh/adapt/`, `docs/kosh/`.
* **[Fact] Local changes:** Six version 1.1 resource editions, a research collection, shareable resource pages, a searchable public catalogue, account recovery UI, manual editing/export, private copy UI, context selection and an authenticated adaptation route.
* **[Fact] Data boundary:** Working copies require a new Kosh-only RLS table. The migration is staged under `docs/kosh/migrations/`, outside the Platform migration stream, and has not been applied.
* **[Recommendation] Release default:** Limit each authenticated user to 10 model attempts per UTC day through an atomic Kosh RPC. Fail closed if that function is unavailable. Failed model attempts count toward the limit.
* **Alternatives rejected:** Blocking all resource inspection behind registration; reusing fictional demonstration data during adaptation; silently persisting generated copies; replacing users' saved copies when an original changes; moving workflow execution into Kosh.
* **Open questions:** Apply and verify the Kosh migration, validate live email recovery and member persistence with controlled accounts, approve publication, and approve formal reuse terms separately. No legal reuse terms or tested-provider claims are introduced by this change.
* **Ownership:** Website Steward leads; Narrative Editor, Proof and Governance Auditor, and Documentation Steward responsibilities guide content and handoff. Work was implemented in one task.

### Decision 34: Implement the Kosh Creation Studio locally, skill first

* **Date:** 2026-09-06
* **Status:** Founder-authorized local implementation; visual review and release remain separate.
* **Decision:** Extend Kosh with an artifact-centered skill creation studio: manual structured editing, explicit governance, sample review, version-bound checks and neutral package export. Prepare private persistence and model assistance within the same boundaries as resources and private working copies.
* **Source:** KC's authorized implementation task and `docs/kosh/creation-studio-build-plan.md`.
* **Constraints:** Preserve public originals and legacy copies; isolate Kosh from Platform; exported rules remain instructions. Blocks retains the execution boundary. No commit, push, deployment, remote migration or external communication is authorized by this local milestone.
* **Evidence:** `docs/kosh/creation-studio-handoff.md`.

* **2026-09-06 founder direction extension:** KC requested a premium, connected interactive-world experience. Locally extend the library → resource → Create → return journey with open resource paths, a persistent Explore/Create/My work frame, restrained interruptible motion and preserved discovery/draft position. This supersedes the earlier navigation hold, while retaining normal URLs, keyboard access, reduced motion and manual export. Tab-memory continuity is not private saved persistence. Live saving, account transitions and model assistance retain their release gates. Verification is recorded in `docs/kosh/creation-studio-handoff.md`.

* **2026-09-07 spatial resource extension:** Following KC's request for stronger spatial awareness and focused movement within templates, replace the long resource presentation with a persistent five-place map and a focused reading/editing area. Preserve original wording, complete original reading/download, direct subsection links, keyboard access, reduced motion and manual copy continuity while moving within a resource. This is a local UX extension; live persistence/provider gates remain unchanged. Scope and evidence: `docs/kosh/resource-space-handoff.md`.

* **2026-09-07 publication authorization:** KC explicitly requested commit and publication of all work in this task. Release the connected Kosh experience, manual Creation Studio and spatial resources, including verification and unapplied persistence preparation. Studio saving and AI assistance remain explicitly unavailable. Publication does not apply remote migrations. Release scope: `docs/kosh/release-20260907.md`.

### Decision 35: Lock the homepage hero around scattered work and an untold story

* **Date:** 2026-09-09
* **Area:** Homepage messaging
* **Status:** [Fact] Founder-approved copy and publication.
* **Decision:** Use the headline “Your business deserves better than scattered work and an untold story.” with the subheading “We untangle your workflows, build useful AI systems, and turn what makes your business valuable into messaging and content people can connect with.”
* **Rationale:** Make the operational and communication offer more concrete while adding a measured emotional connection for founders. Preserve the strategy, systems, and story sequence and existing workflow-audit CTA.
* **Source:** KC explicitly selected this exact wording and requested commit, push, and publication in the homepage-copy task.
* **Affected files:** `website/src/components/sections/Hero.tsx`.
* **Alternatives rejected:** Retaining the abstract “clearer inside and out” hero; the other proposed headline variations were not selected.
* **Open questions:** None for the approved wording. Release verification is reported in the task.

### Decision 36: Make Kosh a simple three-page platform

* **Date:** 2026-09-18
* **Area:** Kosh discovery and navigation
* **Status:** Founder-directed local implementation (`[Fact]`)
* **Decision:** Use “Kosh” as the shared wordmark and organise the product around three explicit pages: Library, Create and My Kosh. Library is a gallery grid of public templates. Create begins with a maximum five-question guided assistant intake and makes an editable local starter package. My Kosh consolidates saved templates, working copies and private context. Remove secondary collection promotion, task suggestions, format filters, compact-view controls and URL-state controls from first use.
* **Rationale:** KC requested a substantially simpler Kosh with distinct homes for finding, making and retaining useful templates. The category choice is useful; the earlier overlapping modes were not.
* **Guardrails:** The five-question flow is a local guided intake until a configured model endpoint is explicitly connected. Resource detail pages, original downloads, human-review boundaries and private-work limitations remain intact. This does not imply saving, execution, account access, or provider-backed package generation is currently available.
* **Affected files:** `website/src/components/kosh/world/KoshWorld.tsx`, `website/src/components/kosh/world/world.module.css`, `website/src/components/kosh/studio/CreationEntry.tsx`, `website/src/app/library/LibraryLanding.tsx`, `website/src/app/library/LibraryWorkspace.tsx`, `website/src/app/library/ResourceCatalogue.tsx`, `website/src/app/library/discovery.module.css`, `website/src/app/library/page.tsx`, `website/src/app/library/workspace/page.tsx`.
* **Open question:** Connect the Create intake to a scoped, server-side package-generation endpoint only after model, account, context, quota and disclosure decisions are approved.

* **2026-10-04 browsing update:** [Fact] KC requested sorting and category filters in Library and a persistent resource guide while scrolling. This supersedes Decision 36's removal of format filters, while preserving the three-page navigation and gallery. Local implementation starts from fetched `origin/main` at `da2986e`, including all 16 resources and plain-language type labels. Controls combine search, format, task category and title/category sorting. KC previewed the result and explicitly authorized commit and deployment on 2026-10-04.
### Decision 37: Add conversational guidance to the public Kosh library

* **Date:** 2026-10-14
* **Area:** Kosh template discovery
* **Status:** Implemented and verified; KC authorized closing outstanding Kosh commits and PRs on 2026-10-14. Hosted verification remains required.
* **Decision:** Add an inline assistant that helps visitors describe their task, choose an existing public template, refine recommendations and open the resource. Retain direct catalogue browsing.
* **Rationale:** Visitors may know the problem without knowing a template's title or format. Guidance should connect that problem to a real starting point with a clear reason.
* **Source:** KC's request to deploy a smart assistant in Kosh for template navigation.
* **Affected files:** `website/src/app/kosh/`, `website/src/app/api/kosh/discover/`, `website/src/lib/kosh/discovery.ts`, Kosh journey state, environment examples and discovery tests. Implementation details: `docs/kosh/discovery-assistant.md`.
* **[Fact] Boundary:** The assistant uses public catalogue metadata and supplied conversation only. It reads no private account context, persists no chat, adapts no template and executes no action. Completed exchanges survive resource navigation within Kosh and clear on refresh.
* **Alternatives rejected:** A generic site chatbot with ungrounded links; requiring an account to discover public templates; replacing search; adding a new agent runtime; deploying the dirty primary checkout.
* **Open questions:** Verify the deployed model configuration and public assistant flow, and configure distributed request protection in the existing owning Vercel project. Current Vercel API/CLI access is insufficient; the pre-integration remote commit has a successful GitHub Vercel status.


### Decision 38: Restore Clarity Square features through secondary tools

* **Date:** 2026-10-14
* **Area:** Clarity Square navigation and private workspace continuity
* **Status:** Founder-reviewed; KC explicitly authorized commit, deployment and closure of outstanding Clarity work on 2026-10-14.
* **Decision:** Retain Home and Projects as the two everyday destinations and the integrated Conversation/Next steps/Details project workspace. Restore the earlier guided path, brief, five loops, aggregate tasks, standalone assistant, organiser, overview, memory and community examples through a secondary Tools directory grouped by purpose. Restore account overview and preferences in the account menu.
* **Rationale:** KC requested the pre-simplification features to return without restoring daily navigation complexity. Supporting views keep the current owned project and tab, with canonical URLs and a direct return action.
* **Source:** KC's request in the Clarity Circle restoration conversation on 2026-10-14.
* **[Fact] Boundaries:** Private Platform ownership and existing reviewed-save safeguards remain. Kosh stays separate. Community remains explicitly local examples. Review frequency is a saved profile preference; no automatic email digests are connected. No database migration or remote write was required.
* **Evidence:** `docs/clarity-square-improvement-plan.md`, route/navigation tests and the controlled production-preview browser suite. Fixtures do not prove actual email delivery or hosted member/provider sessions.
* **Alternatives rejected:** Adding every feature to primary navigation; redirecting tools back to Home; overlapping More screens; claiming local community examples are publicly shared.
* **Open work:** Verify the public deployment and report hosted-flow evidence separately. Unrelated dirty primary and About work is preserved. Shared community persistence and automated email digests remain explicitly outside this release.

### Decision 39: Rebrand the ongoing workspace as Spasht

* **Date:** 2026-10-14
* **Area:** Product identity, website, account storage and ChatGPT manager
* **Decision:** [Fact] KC selected Spasht, canonical `spasht`, for the complete ongoing-workspace rebrand. Clarity Engine remains the separate focused diagnostic; Kosh remains its own product and database.
* **Rationale:** One consistent product identity across UI, routes, code, metadata, integrations and operational documentation, with existing member records and restored capabilities preserved.
* **Source:** KC's implementation-task brief; restored base `80ea3c8`; read-only Platform metadata.
* **Affected files:** `website/src/app/spasht/`, `website/src/lib/spasht/`, `website/src/app/api/spasht/`, `website/spasht-chatgpt-app/`, forward migration and `docs/spasht/`.
* **Alternatives rejected:** Display-label-only rename; an empty replacement database; rewriting historical migrations; changing receipt hashes; silently hiding features.
* **Open work:** Approval and coordinated hosted migration/configuration/publication followed by hosted account and isolation checks. See `docs/spasht/release-plan.md` for compatibility exceptions, cutover and rollback.

#### Decision 39 publication update — 2026-10-15

[Fact] KC approved publication. PR #36 merged, Platform storage was renamed without changing existing rows/table identities/RLS, and the website and existing ChatGPT manager were published as Spasht. Supabase-owned trigger naming and the saved OAuth authority remain explicit compatibility exceptions. See `docs/spasht/production-release-2026-10-15.md` for public checks, partial production-browser evidence and remaining user-account verification limits.

### Decision 40: Investor-Lens Website Upgrade & Strategy, Systems and Story Refinement

* **Date:** 2026-10-21
* **Area:** Website positioning, product ecosystem narrative (Kosh & Spasht), founder operating leverage, execution proof, investor inquiry path
* **Status:** Implemented and approved for publication (`[Fact]`)
* **Decision:** Upgrade the public website through an investor-readiness lens across two goals and founder review refinements:
    1. **Goal 1 (Option B Hero):** Update `Hero.tsx` with the plain-text category callout `Human-Led AI Systems & Products`, the headline `"Clearer workflows inside. Coherent brand outside."`, and the simplified subheading `"We find where work gets stuck, build practical AI systems that help, and turn that clarity into a stronger story."`
    2. **Goal 2 (Points 1–5) & Triad Refinement:**
        * Expand `KoshPreview.tsx` into the four-layer Kramaniti Ecosystem (`[01/DIAGNOSE] Clarity Engine`, `[02/STANDARDIZE] Kramaniti Kosh`, `[03/OPERATE] Kramaniti Spasht`, `[04/TRANSFORM] Systems & Lifecycle Partner`) plus the Context & Governance Moat banner.
        * Reframe `founder/page.tsx` and `FounderPreview.tsx` from solo-founder dependency to **Founder-Architected, System-Multiplied** (`#operating-leverage`), expand the three-part Founder-Market Fit story, and add the **Why Now: Wave 1 vs. Wave 2 of AI Adoption** section (`#why-now`).
        * Add a verified **Execution Footprint** strip on `/work` and a **Before vs. After Recruiter Workflow Architecture** comparison on `/work/nexocean`.
        * Add a dedicated **Investors & Strategic Partners** doorway (`#investor-doorway`) in `Contact.tsx` and `Footer.tsx`, and remove the glowing liquid orb from the inline Clarity Engine audit column.
        * Replace the `strategy, systems, communication` triad across public surfaces with `strategy, systems and story`.
* **Affected files:** `website/src/components/sections/Hero.tsx`, `website/src/components/sections/Hero.module.css`, `website/src/components/sections/KoshPreview.tsx`, `website/src/components/sections/KoshPreview.module.css`, `website/src/components/sections/FounderPreview.tsx`, `website/src/app/founder/page.tsx`, `website/src/app/work/page.tsx`, `website/src/app/work/Work.module.css`, `website/src/app/work/nexocean/page.tsx`, `website/src/app/work/nexocean/Nexocean.module.css`, `website/src/components/sections/Contact.tsx`, `website/src/components/sections/Contact.module.css`, `website/src/components/layout/Footer.tsx`, `website/src/components/home/OpeningFilm.tsx`, `website/src/components/sections/Story.tsx`, `website/src/components/sections/Workflows.tsx`, `website/src/data/services.ts`, `website/src/app/layout.tsx`, `website/src/app/page.tsx`, `website/src/app/api/clarity-engine/chat/route.ts`, `docs/kramaniti_site_implementation_plan.md`.
* **Claim guardrails:** All execution footprint metrics on `/work` reflect verifiable repository deliverables (`[Fact]`: 2 live products, 25+ Kosh patterns, 6 Nexocean AI modules, 46+ published essays). No client outcomes, ROI percentages, or unverified testimonials were introduced.

### Decision 41: Use a contextual tool controller in Spasht

* **Date:** 2026-10-24
* **Area:** Spasht interaction density and workspace navigation
* **Status:** KC requested implementation, an executable plan and deployment.
* **Decision:** Replace the paragraph directory with one compact tool controller. It expands into a searchable icon-and-label palette and collapses into the selected workspace. Home and Projects remain primary. On phones, use short visible labels in a three-column grid with full accessible names.
* **Rationale:** KC found the current interface too text-heavy and explicitly requested the KramanitiUI skill. Tool selection should reveal working controls while retaining the selected project, tab and unfinished input.
* **Affected files:** `website/src/app/spasht/WorkspaceTools.tsx`, its CSS module, Spasht workspace/chrome styles, browser checks and `docs/spasht/contextual-ui-plan.md`.
* **[Fact] Scope:** Tighten Home, recent-project summaries, loop headings and context guidance. Move explanatory copy behind disclosures; retain all nine tools, five loops, tasks, assistant context/threads/settings/reviewed actions, organiser, memory, account controls and existing private persistence. Current Spasht naming/routes/legacy adapters remain. No schema, API contract, credentials or Kosh changes.
* **Alternatives rejected:** Returning to hidden features; replacing visible labels with ambiguous icons; adding competing overlays; treating local community examples as a shared service; copying Artha's brand or code.
* **Evidence:** The executable interaction contract and verification steps are in `docs/spasht/contextual-ui-plan.md`. Fixture-based browser evidence is distinct from real hosted account/email/model evidence.
* **Ownership:** Website Steward leads; Documentation Steward and Proof/Governance responsibilities apply within one task.

### Decision 42: KC is the only post approver; no backup approver for now

* **Date:** 2026-11-02
* **Area:** Weekly posting plan from real work (`04_content_system/weekly_work_notes_plan.md`)
* **Status:** KC confirmed in conversation.
* **Decision:** KC alone approves posts. No backup approver is named. If KC is away, nothing new is posted that week.
* **Rationale:** Matches the existing rule in `content_team_workflow.md` that KC holds publication authority.
* **Revisit:** Name a backup here if KC later wants posting to continue while away.

### Decision 43: Keep Kosh and Spasht in the Shared Website Deployment During Domain Migration

* **Date:** 2026-11-03
* **Area:** Product domains, website routing, deployment architecture
* **Status:** Approved (`[Fact]`)
* **Decision:** Move Kosh and Spasht toward `kosh.kramaniti.com` and `spasht.kramaniti.com` using the existing shared Next.js/Vercel deployment with hostname-aware routing as the first implementation stage.
* **Rationale:** Kosh and Spasht currently share the active `website/` application while using distinct product routes and integrations. Hostname-aware routing provides independent product URLs without prematurely splitting code, deployment, authentication, and release infrastructure. A later split remains possible if independent release ownership, scaling, access control, or operational needs justify it.
* **Guardrails:** Legacy `/kosh/...` and `/spasht/...` routes remain available during migration; DNS, Vercel domain attachment, Supabase/Auth configuration, OAuth/MCP changes, and production cutover require separate verification and explicit approval. No database split is implied by this decision.
* **Source or Evidence:** `docs/product-domain-migration-plan.md`; `docs/product-domain-migration-inventory.md`; KC approval in conversation on 2026-11-03.

### Decision 44: Treat Kramaniti, Kosh and Spasht as one connected clarity-to-systems family

* **Date:** 2026-11-03
* **Area:** Collective identity and digital presence
* **Status:** Founder-aligned working direction (`[Recommendation]`)
* **Decision:** Position Kramaniti as the parent clarity-to-systems practice; Kosh as the practical public library; and Spasht as the private clarity workspace. Use a connected content loop in which Kramaniti explains the system-level problem, Kosh offers a useful pattern, Spasht helps someone clarify their own next move, and Kramaniti remains the route for deeper business support.
* **Rationale:** Audience analysis showed that the three surfaces are individually understandable but can appear disconnected when encountered together. A shared architecture preserves distinct product roles while making the relationship legible.
* **Source or Evidence:** KC aligned with the audience analysis in conversation on 2026-11-03. Detailed working guidance is in `03_brand_strategy/brand_system/collective_identity_and_presence_strategy.md`.
* **Guardrails:** Do not treat the three brands as equal social channels by default; confirm account identity and publication evidence first. Preserve the mandatory Kramaniti parent-logo rule on finished Kosh and Spasht content. No public deployment, account creation, scheduling or posting is authorised by this decision.

### Decision 45: Month 1 digital-presence launch plan and channel model

* **Date:** 2026-11-04
* **Area:** Digital presence, content operations
* **Status:** [Fact] KC approved the plan document in conversation on 2026-11-04. Channel details are the plan's recommended defaults pending account URLs.
* **Decision:** Start social publishing with a small weekly routine instead of more planning. KC's personal LinkedIn is the main voice and the Kramaniti company page reshares. Use one Kramaniti Instagram account; no separate Kosh/Spasht accounts yet. Post 3 times a week, with one monthly theme told through all three brands (Kramaniti problem → Kosh pattern → Spasht next move → Kramaniti support). Month 1 theme: "The follow-up that never happened". A single founder family-introduction post replaces the separate Kosh/Spasht introduction images. Five recurring series replace the legacy `content_pillars.md` examples for social planning.
* **Rationale:** The strategy (Decision 44), the workflow and 8 generated assets already exist, but there are no verified social posts. A founder-led profile builds trust faster than a new company page, and three new accounts with no followers would split effort.
* **Source or Evidence:** `04_content_system/month_01_launch_plan.md`; run record `04_content_system/runs/2026-11-04-month-1-launch-plan.md`.
* **Guardrails:** Approving the plan is not approval to publish. Each post needs creative review and per-revision, per-channel/account publication approval. Account URLs, a possible Kosh audience lean (small Indian business owners) and any already-published posts are still open. No scheduling, account creation or automation is authorised.
