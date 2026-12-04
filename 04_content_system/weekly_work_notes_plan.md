# Plan what to post each week from real work

**Purpose:** A weekly template for turning Kramaniti's real work into posts. Every post starts from a note about something that actually happened, and only approved facts can appear as fact.

**How to use:** Copy this file into `04_content_system/runs/` as `weekly_notes_YYYY-Www.md` each week and fill it in there. Keep this file blank as the master template. Fields stay blank until a person fills them in. AI must not pre-fill them from guesses.

**Fits with:** `content_team_workflow.md` (team roles and publication evidence), `publishing_checklist.md` (pre-publish gate), `content_registry.json` (production and per-channel publication state), `09_reviews/proof_register.md` (claims and permissions).

---

## Business and people

Business:

What you do and for whom (one line):

Where you post (Instagram, LinkedIn, WhatsApp status, Google Business Profile, other):

How many posts a week you can keep up:

Person who collects the week's notes:

Person who approves posts: KC

Backup approver: None for now (`09_reviews/decisions.md`, Decision 42). If KC is away, nothing new goes out that week.

## Approved facts to draw from

Only these can appear in a post as fact. Anything else needs the approver's yes first.

- What we do:
- Areas or cities we cover:
- Prices or starting prices we are happy to show (or "not shown"):
- Things we never claim (for example "best", "cheapest", guaranteed results):
- Words we use for our work, and words we avoid:

## Notes from this week's work

One line per thing that happened. Leave out phone numbers, addresses and anything private.

- Date:
- What happened (a job finished, a problem solved, a question a customer asked, a behind-the-scenes step):
- Who did it:
- Customer mentioned? (no / yes, permission on file / yes, permission not yet asked):
- Photo or video available, and does the customer agree to it being shown:

## This week's posts

Copy this block for each post.

- Post day and channel:
- Starts from which note:
- What a future customer should take away (one line):
- Draft (written by a person, or by AI from the note and approved facts):
- Claims or numbers in the draft, and where each one comes from:
- Customer mention or photo, and the permission for it:
- Approved by and date:
- Status (draft / approved / posted / cut):

## Rules for AI drafts

AI may:

- Turn a note into a short draft in the business's usual tone
- Suggest a caption, a question to ask readers, or a simpler way to say something

AI may not:

- Add facts, numbers, prices, results or customer names that are not in the note or the approved facts
- Write customer quotes or reviews, or reword a real one so it says more than the customer said
- Describe a photo as showing something it does not show
- Claim the business is the best, the cheapest, or certain to get a result

## Stop rules

- No permission on file means no customer name, face, event detail or quote in the post.
- If a draft has a claim nobody can point to a note or approved fact for, cut the claim or cut the post.
- If the approver and the backup are both away, nothing new goes out that week. Missing a week is fine.
- A complaint, a refund or a dispute is never turned into a post, even with the details changed.

## Kramaniti house rules

These add to the rules above. Where they are stricter, they win.

1. **Approved facts come from the repo, not from memory.** Fill "Approved facts" only from `06_ai_agent_context/system_prompts/master_context.md`, `09_reviews/decisions.md` and rows marked `Approved` or `Limited use` in `09_reviews/proof_register.md`. `Limited use` rows may only be used in their approved wording.
2. **Client names.** "Customer" here means a client or anyone whose work or project shows up in a post. A client name, logo, screenshot, metric or quote needs a proof register row with evidence and permission. "Permission not yet asked" means the post uses category-level language only, for example: "Experience across co-working, hospitality, education, startup, and B2B technology ecosystems." WeWork India, Hyatt Centric and Nexocean stay text-only and softened unless the register says otherwise.
3. **Prices.** Do not show prices unless KC approves it explicitly and the approval is recorded in `09_reviews/decisions.md`.
4. **Voice.** Use the words in root `AGENTS.md` (strategy, systems, workflows, clarity, practical AI, cinematic content). Avoid "revolutionary AI", "unlock the future", "automate everything", "next-gen solutions" and similar phrases. Keep the first line business-first.
5. **Labels in drafts.** In the "Claims or numbers" line, label each claim `[Fact]`, `[Inference]`, `[Unverified]` or `[Recommendation]`. Only `[Fact]` claims with a source can stay in the final copy as stated fact.
6. **Who approves.** KC has publication authority (`content_team_workflow.md`). No backup approver for now (Decision 42). If KC is away, the stop rule applies and nothing new goes out.
7. **Approval is per revision and channel.** "Looks good" about an image is creative approval only. Changing the claim, asset, URL or CTA means asking for approval again. Record approval and the live post URL in `content_registry.json`. Something that is scheduled is not posted until the live post has been checked.
8. **Images.** Every finished content image must visibly include the official Kramaniti logo, using the original supplied asset (this includes Kosh and Spasht visuals). Check the logo before the post goes for approval. Never ask an image generator to recreate the logo.
9. **Notes stay professional.** No private messages, client data, credentials or personal contact details go in the weekly copy. This repository is public.
10. **Before planning,** check what is already posted on the confirmed LinkedIn and Instagram accounts (`published_baseline.md`) so a note doesn't repeat a post that already went out.

## Owner and review

Plan owner:

Once a month, look back at what was posted: which posts brought questions or enquiries, which notes were never used, and whether any post said more than the work could back up. Change the plan, not just the captions.

Record the monthly review in `analytics_log.md`. Missing analytics access means performance is unknown, not zero.
