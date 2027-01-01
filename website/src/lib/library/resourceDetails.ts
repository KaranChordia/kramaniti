export type ResourceDetail = {
  outcome: string;
  question: string;
  requires: string[];
  check: string;
  limit: string;
  related: string[];
};

export const RESOURCE_VERSION = "1.1";
export const resourceDetails: Record<string, ResourceDetail> = {
  "research-synthesis-agent": {
    outcome:
      "A short research brief that answers one decision question from sources you approved, shows where each material point came from, names what is still unknown, and leaves the decision with a named person.",
    question:
      "What decision will this research support, which sources may it use, and who records the call?",
    requires: [
      "One decision question written as a choice, not a topic",
      "The documents, sheets, notes or links the brief may use, and what it must not use",
      "A named decision owner and the date the decision is needed",
      "Any constraint that already rules an option out",
    ],
    check:
      "The question is a real choice; every material point names its source; inferences and unknowns stay separate; conflicts are visible; the recommendation stays inside the evidence; a named owner records the decision.",
    limit:
      "This template cannot verify sources you have not supplied, or sources your chosen assistant cannot open. It does not replace professional advice on clinical, legal, tax or employment questions.",
    related: ["source-checking-skill", "human-review-gate"],
  },
  "weekly-owner-summary": {
    outcome:
      "A one-page weekly summary of the numbers the owner uses, where every figure names the sheet and line it came from, gaps and mismatches are flagged instead of guessed, and a named person has checked it before the owner reads it.",
    question:
      "Which few numbers does the owner need each week, which sheet does each one come from, and who checks them before anyone acts?",
    requires: [
      "The sheets or exports where sales, stock and dues are kept",
      "A short list of the numbers the owner actually uses",
      "A fixed day when the sheets are up to date",
      "One person who checks every number against its source",
    ],
    check:
      "Every number names its source and line; nothing missing was estimated; out-of-date sources are flagged at the top; mismatches are shown, not resolved by the assistant; the checker signed the summary; any action was decided by a person.",
    limit:
      "The template summarises your own sheets; it does not audit your books, check that the sheets are right, or give accounting, tax or GST advice. A summary is not approval to reorder, chase a customer or pay a supplier.",
    related: ["source-checking-skill", "exception-log"],
  },
  "workflow-diagnostic-skill": {
    outcome:
      "A map of one real process as it actually ran, a short list of where work waited, repeated or depended on one person, and one small next fix with an owner and a review date.",
    question:
      "Which recurring process is stuck, what happened on a real recent instance, and what is the smallest next fix to test?",
    requires: [
      "One recurring process that already feels slow, unclear or dependent on one person",
      "A recent real instance walked through with the people who did the work",
      "The names of the people who own each step, including handoffs",
      "Examples of delays, rework or exceptions from that instance",
    ],
    check:
      "The map follows a real instance; observed friction is separate from suspected causes; missing owners stay visible; one next fix has an owner and a review date; the people who do the work have reviewed the map.",
    limit:
      "A process description does not establish the cause, cost or frequency of a delay. This template does not choose software or approve a change to customer promises.",
    related: ["constraint-pick-sheet", "agent-brief-template", "human-review-gate"],
  },
  "source-checking-skill": {
    outcome:
      "A claim register for one draft, where every material claim is tied to an approved source, softened, or removed, and a named reviewer decides what may go out.",
    question:
      "Which draft needs checking, which sources are approved for its claims, and who decides what may go out?",
    requires: [
      "The exact draft to check, in the wording that would be sent or published",
      "The source documents, sheets, certificates or links approved for this draft",
      "A named reviewer for public, customer, legal, financial or commitment claims",
      "A note of what this draft is for",
    ],
    check:
      "Every material claim is in the register; each source is named or the claim is marked unknown; no stronger wording survives than the source supports; permission to publish is considered separately from factual support; the named reviewer records a decision before anything goes out.",
    limit:
      "A source can support a claim without granting permission to publish it. This method is not specialist legal, tax, medical or certification review.",
    related: ["research-synthesis-agent", "human-review-gate"],
  },
  "plugin-evaluation-guide": {
    outcome:
      "A written connection decision for one app or plugin: the job it would do, the access it asks for, the data it would see, what happens if it fails, who can switch it off, and whether a bounded test is allowed.",
    question:
      "What job would this connection perform, what access does it request, and who can switch it off?",
    requires: [
      "The specific app or plugin, its current permission screen, and the provider’s current help pages",
      "The exact workflow job it is meant to improve",
      "A list of the systems and folders it would reach",
      "A named owner who can approve, pause and revoke the connection",
    ],
    check:
      "The job is written in one sentence; every permission has a reason or is refused; unknown retention or revoke behaviour stays visible; least access is named; a named owner can disable the connection; live approval is separate from a bounded test.",
    limit:
      "Permissions and provider behaviour change. Recheck current documentation before connecting. This guide does not certify that an app is secure, lawful or compatible with your other tools.",
    related: ["agent-brief-template", "human-review-gate", "ai-tool-subscription-audit"],
  },
  "agent-brief-template": {
    outcome:
      "A one-job brief that says what the assistant is for, which inputs it may use, what it must return, when it must stop, and who receives the work, written before anyone chooses a tool or connects live data.",
    question:
      "What recurring job should the assistant support, which inputs may it use, and who takes over when it must stop?",
    requires: [
      "One recurring job and the business result it should support",
      "The approved inputs the assistant may use, and the inputs it must not use",
      "A named owner of the brief and a named person who receives the output",
      "A safe sample, with no live customer send, payment or system change",
    ],
    check:
      "The job is one recurring task; approved inputs and exclusions are explicit; stop and handover rules name a person; a sample test includes a stop case; the receiving owner is named.",
    limit:
      "A well-written brief does not prove that a tool will follow it, and it does not grant access to WhatsApp, email, sheets or customer records. Test it in the intended environment with safe samples.",
    related: ["plugin-evaluation-guide", "human-review-gate", "enquiry-triage-agent"],
  },
  "human-review-gate": {
    outcome:
      "A lightweight sign-off on one live action: the exact wording or change, the evidence the approver needs, a recorded decision, and a next owner.",
    question:
      "What exact action is waiting to go out, and who is authorised to approve, return or reject it?",
    requires: [
      "The exact action waiting to go out, with the final wording or change",
      "The evidence, assumptions and open questions the approver needs",
      "A named person authorised to approve this kind of action",
      "A note of what happens if that person is away",
    ],
    check:
      "The exact action and final wording are visible; the recommendation is separate from the decision; the authorised approver records one of the four decisions; a changed version comes back through the gate; silence is not treated as sign-off.",
    limit:
      "This gate records a decision on one live action. It does not prove that the person is authorised, that the wording is true, or replace standing review rules or a lasting decision record.",
    related: ["conditional-founder-review-rules", "decision-record", "source-checking-skill"],
  },
  "exception-log": {
    outcome:
      "A shared record of each time someone had to step in, so repeat problems get fixed once, with a named person responsible.",
    question:
      "Where does your team keep having to fix the AI’s work, and who will look over the record?",
    requires: [
      "One live workflow where people regularly correct, override or escalate",
      "A shared table or sheet placed beside that workflow",
      "A named owner who reviews the log on a fixed day",
    ],
    check:
      "Every entry says what was expected and what happened; each reviewed pattern ends in one outcome with an owner; urgent cases went to a person the same day rather than waiting for review.",
    limit:
      "A log shows what people noticed and recorded, not everything that went wrong, so treat counts as signals rather than measurements. It does not decide which changes are worth making; the named owner does.",
    related: ["human-review-gate", "workflow-diagnostic-skill"],
  },
  "local-language-reply-check": {
    outcome:
      "For each language your customers use, a fluent person checks the AI's replies against a short list, every mistake is logged with its fix, and the owner decides when that language can go out with lighter checks.",
    question:
      "Which languages do your customers write in, who can read each one well, and what must a reply get right before it is sent?",
    requires: [
      "The languages customers actually use, including mixed and English-letter typing",
      "One fluent checker and a backup for each language",
      "Your approved facts, so a wrong answer is caught and not just a wrong word",
      "A shared sheet for the mistake log",
    ],
    check:
      "Every reply in a language on trial was seen by the checker before sending; every mistake is logged with its type and source fix; no product name, price or number was changed; no health claim or unapproved promise went out; the owner decided when a language was ready.",
    limit:
      "The checklist helps a fluent person catch mistakes; it does not make the assistant fluent, cannot catch mistakes in replies nobody checks, and does not tell you which product or health claims the law allows.",
    related: ["exception-log", "business-fact-sheet"],
  },
  "enquiry-triage-agent": {
    outcome:
      "Every enquiry is sorted and either answered from information you have approved or passed to the right person, and nothing is sent without a person agreeing to it.",
    question:
      "Which enquiries can be answered from information you already give out, and which must always go to a person?",
    requires: [
      "A sample of recent real enquiries from WhatsApp and email",
      "The approved answers you already give (price list, stock rules, timings, delivery areas)",
      "A named person for each type of enquiry that needs a human call",
    ],
    check:
      "Every reply is built only from the approved information; money, complaints and delivery promises always reach a person; nothing is sent without approval during the trial; the weekly log shows which drafts were edited and why.",
    limit:
      "This brief does not connect to WhatsApp or email by itself, and it cannot check stock, orders or payments it has not been given. Check your messaging provider’s current rules on automated and business messages, and your obligations for customer data, before connecting any tool.",
    related: ["agent-brief-template", "human-review-gate"],
  },
  "builder-exit-handover-test": {
    outcome:
      "A clear answer on whether your team can run, pause and fix the process without the person who built it, plus a short list of what to sort out before more people use it.",
    question:
      "If the person who built this left tomorrow, could the person who uses it every day run it, pause it and fix it?",
    requires: [
      "One workflow already in use, manual or AI-assisted",
      "The person who runs it day to day, and someone who has not built it",
      "An hour when the builder can stay present but silent",
    ],
    check:
      "The test was run with the operator, not the builder, doing the work; every No or Partly answer has a fix with an owner; recovery cards have safe actions that do not depend on the builder; the decision owner signed the result.",
    limit:
      "This test checks whether ownership, instructions and recovery steps exist. It does not prove the workflow is accurate, secure or compliant, and a few practice cases will not show every failure.",
    related: ["exception-log", "human-review-gate"],
  },
  "founder-memory-sop-agent": {
    outcome:
      "Written steps built only from what the founder actually said, with gaps sent back as questions and nothing treated as the rule until the founder approves it.",
    question:
      "Which routine task keeps coming back to the founder, and who will follow the written version?",
    requires: [
      "A recorded walkthrough, voice note transcript or written notes from the founder about one routine task",
      "The person who will follow the procedure day to day",
      "Time set aside for the founder to review the draft and answer its questions",
    ],
    check:
      "Every step traces back to something the founder said; guesses appear as open questions rather than rules; judgment calls are marked as decision points; the founder has approved the version in use and it is stored where the team works.",
    limit:
      "The extractor can only capture what the founder said in one walkthrough, and a single example rarely covers every case. It does not check whether the procedure meets legal, regulatory or professional requirements; that stays with the responsible professional.",
    related: ["workflow-diagnostic-skill", "source-checking-skill"],
  },
  "adoption-packet-skill": {
    outcome:
      "One page that tells a small team how to use a new AI tool in daily work: what it is for, what stays with people, when to ignore it and who to ask when it goes wrong.",
    question:
      "What can the team use the AI for, what stays with people, and who helps when it goes wrong?",
    requires: [
      "One workflow that is about to go live, or that people already use informally",
      "The person accountable for the workflow and the person who will answer questions about it",
      "Your rules on which client information may go into which tools",
    ],
    check:
      "A new team member could use the workflow from the packet alone; client information rules are specific; every client-facing output has a named reviewer; the support route names a real person; the packet has a version and an owner.",
    limit:
      "The packet sets out how the team should work; it does not make a tool secure or confirm what a provider does with the data you enter. Check each tool’s current terms and your client agreements before use.",
    related: ["builder-exit-handover-test", "exception-log"],
  },
  "client-onboarding-handoff-brief": {
    outcome:
      "A complete handoff from sales to delivery for each new client, with named owners, a clear scope boundary, and an onboarding assistant that only prepares work a person has agreed to.",
    question:
      "What must sales pass to delivery before work starts, and what may an onboarding assistant never do alone?",
    requires: [
      "One recent closed deal where delivery still had to chase sales for missing details",
      "The list of what delivery needs before work can start (scope, contacts, approvals, files)",
      "Named owners in sales and delivery who will keep the handoff honest",
    ],
    check:
      "Every sold item and open promise is written down; blanks and chat-only extras are flagged; the assistant only drafts organisation and checklists; sales and delivery owners are named; delivery has accepted or refused the pack in writing before work is treated as started.",
    limit:
      "This brief does not connect to your CRM, email or file store by itself, and it cannot invent missing commercial or legal detail. Check your client agreements and any rules on where client files may be stored before you connect tools.",
    related: ["agent-brief-template", "human-review-gate"],
  },
  "non-build-list-register": {
    outcome:
      "A short register of AI ideas, each with a clear decision, a reason, a named owner and a date to look again.",
    question:
      "Which AI ideas will you build, assist, keep with people, defer or reject, and who owns each call?",
    requires: [
      "A list of AI ideas people have suggested, even if rough or unfinished",
      "Someone who can decide what the organisation will and will not spend time on",
      "A shared place for the register that the team can find again",
    ],
    check:
      "Every idea has one decision option, a reason code, a named owner and a review date (or a clear reject); money and customer-promise ideas stay with a person; blanks are visible rather than filled with guesses.",
    limit:
      "The register records choices; it does not prove an idea would work, save money or be safe to run. Reason codes are labels for discussion, not a scoring system.",
    related: ["human-review-gate", "workflow-diagnostic-skill"],
  },
  "conditional-founder-review-rules": {
    outcome:
      "A short set of rules that say which work needs founder sign-off and which can move with a lighter check, so the founder stops being a permanent review queue.",
    question:
      "Which work still needs the founder, and which can move with a named deputy, peer check or log?",
    requires: [
      "A list of the recurring work that currently waits on the founder",
      "Named people who can act as deputy or peer reviewer when a lighter path is allowed",
      "A shared place for the rules that the team can find again",
    ],
    check:
      "Every category has one default path, a reason, a time limit and an escalation; founder-only triggers are written down; lighter paths name the deputy or peer and the log; blanks stay visible rather than filled with guesses.",
    limit:
      "The rules record who may decide; they do not prove a decision was wise, lawful or safe. A lighter path is not approval for money, legal wording or a new customer promise.",
    related: ["human-review-gate", "exception-log"],
  },
  "bottleneck-interview-guide": {
    outcome:
      "A short interview record that shows where work waits, repeats or depends on one person, so you can choose what to fix before you buy or build anything.",
    question:
      "Where does work wait, repeat or depend on one person, and what should you fix first?",
    requires: [
      "Permission from the owner to talk with the people who do the work",
      "One recurring process that already feels slow or fragile",
      "A quiet place and enough time for a short, honest conversation",
    ],
    check:
      "Both who-to-ask roles are covered or the gap is noted; the capture table has visible blanks where answers were unclear; one bottleneck has interview evidence, a named owner and a review date; no tools, costs or frequencies were invented.",
    limit:
      "The interview shows where people say work waits; it does not prove cost, frequency or the right tool. Notes are not a substitute for clinical, legal or financial judgment.",
    related: ["workflow-diagnostic-skill", "founder-memory-sop-agent"],
  },
  "constraint-pick-sheet": {
    outcome:
      "A one-page sheet that names the single constraint to address first, with evidence, a named owner and a plain picture of what better looks like, before anyone picks a tool.",
    question:
      "Which one constraint should you address first, and what evidence shows it is the limiting point?",
    requires: [
      "A short picture of how work moves today for one route that already feels stuck",
      "Someone who can decide what the organisation will focus on first",
      "Agreement that no tool or build choice will be made until this sheet is filled",
    ],
    check:
      "The sheet has one decision option, one constraint statement, evidence with visible blanks where facts are missing, a named owner and a review date; no tool, cost or frequency was invented before the sheet was filled.",
    limit:
      "The sheet records which constraint you chose to address first; it does not prove cost, frequency or the right tool. A filled sheet is not approval to buy software or to change what customers are promised.",
    related: ["workflow-diagnostic-skill", "non-build-list-register"],
  },
  "proposal-quote-drafting-brief": {
    outcome:
      "A draft proposal or quote built only from agreed scope notes and your own rate card, with every price, discount, timeline, claim and term checked by a named person before it reaches the client.",
    question:
      "Which scope notes and rates may the draft use, and who must approve the prices and promises before it is sent?",
    requires: [
      "Written scope notes from the client conversation, agreed by whoever ran it",
      "Your current rate card and standard terms, kept as the only source of prices",
      "A named person who approves prices, discounts, dates, claims and terms before anything is sent",
    ],
    check:
      "Every price traces to the rate card and every scope line to an agreed note; anything without a source is a visible blank; discounts, dates, claims and terms are on the review list; the named reviewer has recorded a decision before the client sees it.",
    limit:
      "The brief prepares a draft for review. It cannot decide what to charge, confirm your team has capacity or check that a term is legally or tax correct, and a draft is not approval to send.",
    related: ["human-review-gate", "client-onboarding-handoff-brief"],
  },
  "ai-tool-subscription-audit": {
    outcome:
      "A one-page list of every AI tool the team uses, with the job each one does, who looks after it, what data it can see and one clear decision to keep, change, merge or stop it, before anyone adds the next subscription.",
    question:
      "Which AI tools does the team pay for, what job does each one do, and which should you keep, merge or stop?",
    requires: [
      "Access to the bills, card statements or admin pages where AI tools are paid for",
      "A few minutes with each person who uses an AI tool for work, to ask what they use it for",
      "Someone who can decide what to keep, change or stop, and who knows who pays for each tool",
    ],
    check:
      "Every tool has a named job or a No clear job flag, an owner, the data it can see and one decision; costs, renewal dates and usage come from bills or the people asked, with blanks left visible; nothing was cancelled or changed before the owner agreed.",
    limit:
      "The audit shows what you use and why; it does not prove that a tool is secure, compliant or good value, and it does not check vendor terms. A filled list is not approval to cancel, buy or change anyone’s access.",
    related: ["plugin-evaluation-guide", "non-build-list-register"],
  },
  "vendor-quote-comparison": {
    outcome:
      "One comparison sheet that puts every vendor quote on the same terms, with each figure checked against the original quote by a named person, and a written record of which vendor the owner chose and why.",
    question:
      "What do we need, what does each quote really include and cost now and later, and who checks the figures and makes the choice?",
    requires: [
      "The quotes as the vendors sent them",
      "A short note of what you are buying and the must-haves",
      "The same questions for every vendor, including support, lock-in and your data",
      "One person who checks every figure and an owner who decides",
    ],
    check:
      "Must-haves were written before the quotes were read; every line quotes the original or says not stated; the checker ticked every figure against the quote; gaps were answered in writing; tax and contract questions went to the CA or adviser; the decision record says why.",
    limit:
      "The template lines up quotes and records your choice; it does not pick the best vendor, check a vendor's reliability, or give legal or tax advice. Check GST, input credit and contract terms with your CA or adviser.",
    related: ["decision-record", "source-checking-skill"],
  },
  "digital-readiness-baseline": {
    outcome:
      "A one-page record of where each piece of business information lives today, who holds it and what goes wrong if that person is away, with one small, safe first digital step that has an owner and a way to check it worked, before anyone buys software or AI.",
    question:
      "Where does your business information live today, who holds each piece, and what is the one safe first step to take it digital?",
    requires: [
      "Time to look at the registers, notebooks, spreadsheets, chat groups and accounting software the business already uses",
      "A short chat with each person who keeps a piece of information that the business depends on",
      "Someone who can decide the first step and who will not buy any new software until this record is filled",
    ],
    check:
      "Every piece of information has where it lives, who holds it, a risk rating and any flags; facts come from the people asked, with blanks left visible; there is one first step with an owner, a start date and a way to check it worked; nothing was bought and the old way was not stopped before the check passed.",
    limit:
      "The baseline records where information lives and who the business depends on; it does not prove that a tool is right, safe or worth paying for, and it does not check data protection or accounting rules. A filled record is not approval to buy software, move customer or staff details, or stop the paper register.",
    related: ["bottleneck-interview-guide", "founder-memory-sop-agent"],
  },
  "repeated-question-log": {
    outcome:
      "A simple log of the questions customers and staff keep asking, who asks, who answers, where the answer is kept today and what the asker needed to decide, with one repeated question chosen to get an agreed answer in one agreed place, owned by a named person, before anyone builds a bot, an FAQ page or a new form.",
    question:
      "Which questions does your business answer again and again, where do those answers live today, and which one should get a proper answer first?",
    requires: [
      "Two to four weeks of real questions from calls, WhatsApp, email, the counter and staff chats, or a few days of writing them down as they arrive",
      "A short chat with the people who answer questions most often",
      "Someone who can approve what the correct answer is and where it should be kept",
    ],
    check:
      "Every repeated question has its count taken from the log, who asks, who answers, where the answer is kept today and any flags; different answers are recorded rather than smoothed over; one answer card has an approved answer, one place to live, an owner and a review date; nothing was built and no money or warranty answer was set to go out automatically.",
    limit:
      "The log shows which questions repeat and where the answers sit; it does not prove that a bot, FAQ page or form is the right fix, and it does not check consumer, warranty or data protection rules. An approved answer card is not approval to automate replies or to promise anything new to customers.",
    related: ["enquiry-triage-agent", "founder-memory-sop-agent"],
  },
  "test-before-build-sheet": {
    outcome:
      "A one-page sheet that names the workflow, who uses it, what starts it, what \"done\" looks like in real work, safe sample inputs, expected behaviour, fail and stop conditions, evidence to keep, a named owner and a review date, written and agreed before anyone builds or buys anything.",
    question:
      "How will you know this workflow works in real use, before anyone builds or buys a tool for it?",
    requires: [
      "One workflow the team wants to change or support, described in plain words",
      "Someone who does that work today, and someone who can decide what \"working\" means",
      "Agreement that no build, bot, app or hire will start until this sheet is filled",
    ],
    check:
      "The sheet names one workflow, who uses it, the trigger, what \"done\" looks like, safe sample inputs, expected behaviour, fail and stop conditions, evidence to keep, a named owner and a review date; blanks stay visible where facts are missing; no pass rates or results were invented; nothing was built or bought before the sheet was filled.",
    limit:
      "The sheet records how you will know the workflow works; it does not prove that a tool is right, safe or worth paying for, and it does not check medical, data protection or consumer rules. A filled sheet is not approval to send reminders, give clinical advice, change fees or turn on automation.",
    related: ["constraint-pick-sheet", "human-review-gate"],
  },
  "customer-handoff-plan": {
    outcome:
      "A one-page plan that lists the situations where a chat assistant, website chat or WhatsApp auto-reply must stop and pass the customer to a person, who picks it up and how fast, what the customer is told while they wait, and what context goes with the handoff, agreed before the assistant talks to any customer.",
    question:
      "When should your assistant stop and pass a customer to a person, and what happens next?",
    requires: [
      "The channels where customers reach you today (WhatsApp, website chat, email, phone) and who answers each one",
      "A few weeks of real customer messages, including the awkward ones: complaints, refund asks, angry replies",
      "One person who can decide who picks up each kind of handoff, and when they are actually available",
    ],
    check:
      "Every handoff situation has a named person and a backup; the reply time is one the team says it can keep; the customer is told honestly what happens next; the handoff carries enough context that the customer does not repeat themselves; refunds, safety and damage stay with people; no counts or reply times were invented.",
    limit:
      "The plan sets out when and how a customer is passed to a person; it does not prove that an assistant is accurate, safe or right for your business, and it does not check consumer, data protection or safety rules. A filled plan is not approval to switch on an assistant, agree refunds or answer safety questions automatically.",
    related: ["enquiry-triage-agent", "human-review-gate"],
  },
  "decision-record": {
    outcome:
      "A short decision record kept beside the workflow itself, stating what was decided, why, who owns it and when to look at it again, so the team does not have to reconstruct the rule from chat or memory later.",
    question:
      "What decision keeps getting remade in chat or meetings, and where will you write it beside the work?",
    requires: [
      "One live workflow where the same choice keeps coming up (who may do what, what needs a check, when an exception is allowed)",
      "A place next to that work where the record will live (a sheet column, a pinned chat note, a ticket field, a shared folder)",
      "One person who can name the owner of the decision and agree when it should be revisited",
    ],
    check:
      "The decision is stated in plain sentences; context and trade-offs are written without invented counts; a named owner and decision date are present; a revisit date is set for any reversible choice that affects clients or money; the record lives beside the workflow, not only in chat; stop rules were followed.",
    limit:
      "The record captures what the team agreed and where to find it; it does not prove the decision is wise, lawful or complete, and it does not replace professional judgment on filings, tax positions or client advice.",
    related: ["human-review-gate", "exception-log"],
  },
  "website-from-real-work": {
    outcome:
      "A plain-words draft for one website page that describes what the business actually does, step by step, with every promise on the page traced back to a step the team can deliver today, softened, or taken out.",
    question:
      "Which page are you writing, and which steps of the real work does each promise on it depend on?",
    requires: [
      "One page you want to write or fix (a home page section, a service page, a booking or ordering page)",
      "The person who does the work that page describes, and 20 to 30 minutes of their time",
      "The page as it reads today, or the lines people have been suggesting for it",
    ],
    check:
      "The page describes one real job as it runs today; every promise on the page points to a step or a record; unsupported promises are softened or removed; no invented numbers, ratings or results appear; customer names, logos and reviews have written agreement; the named approver has read the draft against the steps.",
    limit:
      "The template helps the page match how the work runs; it does not check advertising, consumer or data protection rules, and it does not prove that the business will deliver every time.",
    related: ["source-checking-skill", "human-review-gate"],
  },
  "content-from-real-work-plan": {
    outcome:
      "A weekly plan where every post starts from real work and approved facts, AI drafts stay inside those facts, and a named person approves every claim and customer mention before it goes out.",
    question:
      "What did the business actually do this week that would help a future customer, and what can you say about it that you can back up?",
    requires: [
      "Where you post and how often you can keep it up",
      "A simple place to collect notes from the week's work",
      "Your approved facts and the claims you never make",
      "Customer permission before any name, photo or quote is used",
    ],
    check:
      "Every post points to a real note; every claim, number or price comes from a note or the approved facts; every customer mention has permission on file; a named person approved each post with a claim or customer mention.",
    limit:
      "The plan helps you post about real work without overstating it; it does not promise enquiries or reach, and it does not replace a proper consent form or legal advice on using customer details.",
    related: ["website-from-real-work", "source-checking-skill"],
  },
  "review-reply-brief": {
    outcome:
      "A short brief that lets an assistant draft replies to your Google and marketplace reviews in your own voice, while the owner approves every reply to a complaint before it is posted.",
    question:
      "Which new reviews need a reply today, and who will read each complaint reply before it goes public?",
    requires: [
      "Ten to twenty recent reviews, good and bad, copied from wherever customers review you",
      "Two or three past replies that sounded like your business",
      "One person who will approve complaint replies and contact upset customers directly",
    ],
    check:
      "Every reply sounds like the business's own past replies and uses only what the review and the brief say; complaint and mixed replies were read by the named person before posting; no refund, discount or private customer detail appears in public; safety, health and legal reviews got no public draft.",
    limit:
      "The template helps you answer reviews promptly and in your own voice; it does not check whether a review is true, settle a complaint, or tell you what each review platform's rules allow.",
    related: ["customer-handoff-plan", "human-review-gate"],
  },
  "applicant-shortlist-rules": {
    outcome:
      "A one-page set of hiring rules written before AI reads any application, so a tool can sort applicants against what the job really needs while a named person makes and records every call, reject or hire decision.",
    question:
      "What must an applicant have for this job, what must never count against anyone, and who decides?",
    requires: [
      "A plain description of the job and what the person will do on a normal day",
      "The things someone truly needs on day one, separate from what they can learn",
      "The applications, or the place they arrive",
      "One person who owns the hiring decision and reads every pile",
    ],
    check:
      "Must-haves were written before any application was read; the never-counts list was checked with a lawyer or HR adviser; every AI sort quotes the application; the owner read every pile, including does not meet; every decision has a reason and a named person in the log.",
    limit:
      "The template keeps hiring decisions with a person and sets rules before AI sorts applications; it does not give legal or HR advice, prove a tool is free of bias, or tell you which hiring laws apply to you.",
    related: ["human-review-gate", "decision-record"],
  },
  "invoice-follow-up-brief": {
    outcome:
      "A short brief that lets an assistant draft polite, dated payment reminders from your list of unpaid invoices, while a named person approves every reminder before it goes out and handles any dispute.",
    question:
      "Which unpaid invoices are due for a reminder today, and who will read each draft before it is sent?",
    requires: [
      "Your current list of unpaid invoices with invoice number, date, amount, due date and customer contact",
      "The payment terms you agreed with each customer, as written on the order, contract or invoice",
      "One person who will approve reminders and speak to customers when something is disputed",
    ],
    check:
      "Every reminder quotes the invoice details exactly as in the list; each draft matches a written step; disputed invoices and excluded customers got no drafts; no interest, penalty or legal wording appears without owner approval; the named person read and sent each reminder.",
    limit:
      "The template helps you chase payments politely and on time; it does not give legal or accounting advice, check what a customer actually owes, or decide whether any payment law applies to you.",
    related: ["human-review-gate", "exception-log"],
  },
  "customer-data-map": {
    outcome:
      "A one-page map of the personal details your business keeps about customers: what each kind is, where it lives, who can see it, which AI tools or outside apps touch it, and when it gets deleted, with a named owner and a review date.",
    question:
      "Where does each kind of customer detail end up in our business, and who can see it?",
    requires: [
      "A list of every place customer details are kept today, including phones, spreadsheets and paper registers",
      "The names of everyone who can open each of those places, including part-time staff and outside vendors",
      "A list of the AI tools and outside apps your team uses with customer information",
      "One person who will own the map and keep it current",
    ],
    check:
      "Every kind of customer data has a row naming where it lives and who can see it; every AI tool that touches customer data is listed with whether it is allowed; unknowns are written as not known, not guessed; the map has an owner and a review date; no legal duty or deadline appears without a source.",
    limit:
      "The map shows what customer data you keep and who can reach it; it does not give legal advice, tell you which data protection duties apply to you or from when, or make you compliant with any law.",
    related: ["ai-tool-subscription-audit", "digital-readiness-baseline"],
  },
  "founder-voice-sheet": {
    outcome:
      "One short voice sheet with real on-voice and off-voice examples and a few plain rules, so staff and AI tools can draft in the founder's voice and the founder only checks instead of rewriting.",
    question:
      "What makes writing sound like the founder, what never does, and which drafts does the founder still check before they go out?",
    requires: [
      "Five to ten pieces of writing the founder is happy with",
      "Three to five drafts the founder rewrote or rejected",
      "Fifteen minutes with the founder and one person to keep the sheet up to date",
    ],
    check:
      "Every rule comes from a real example the founder agreed with; there are at least three on-voice and two off-voice examples; the never-do list covers promises, client names and unsupported claims; the founder-checks list covers new clients, money, complaints and public posts; a keeper and review date are named; every change is logged.",
    limit:
      "The sheet helps people and AI sound like the founder; it does not make a draft accurate, and it does not decide what the business promises or claims.",
    related: ["conditional-founder-review-rules", "founder-memory-sop-agent"],
  },
  "business-fact-sheet": {
    outcome:
      "One checked sheet of your prices, timings, policies and the things your assistant must never promise, with a named owner and a review date, so a WhatsApp or chat assistant answers customers only from facts you have approved.",
    question:
      "Which facts can the assistant give customers, what must it never promise, and who checked the sheet last?",
    requires: [
      "Your current price list or rate card, timings, holidays and delivery or visit areas",
      "Your rules for returns, warranty, payment and bookings",
      "One person who will own the sheet, check every line and keep it up to date",
    ],
    check:
      "Every price, timing and policy matches what the business charges and does today; unknown lines say not decided rather than a guess; the never-promise list covers discounts, dates, stock and health or safety advice; the sheet names an owner and a review date; ten real questions were checked against it before customers saw any replies.",
    limit:
      "The sheet gives the assistant approved facts to answer from; it does not make the assistant's replies correct, and it does not replace your rules for when a chat goes to a person.",
    related: ["enquiry-triage-agent", "customer-handoff-plan"],
  },
  "new-hire-first-two-weeks": {
    outcome:
      "A written plan for a new person's first two weeks: the real tasks they do each day, the steps they follow, who answers their questions and what a named person checks before their work reaches a customer.",
    question:
      "What does the new person do each day, who do they ask, and what are they not allowed to do alone yet?",
    requires: [
      "The role, start date and a list of the tasks the role does in a normal week",
      "Any written steps, checklists or sample work you already have",
      "One go-to person for questions and a backup",
    ],
    check:
      "Every task is real and says where its steps are or says no steps yet; each day says watch, with help or alone; the not alone yet list covers money, prices, complaints and customer data; a go-to person and backup are named; any AI-drafted part was checked by the go-to person; both weekly reviews are signed.",
    limit:
      "The plan sets the order in which a new person learns the real work; it does not replace safety, legal or tool training, and it does not tell you whether someone is right for the job.",
    related: ["founder-memory-sop-agent", "repeated-question-log"],
  },
  "model-change-check": {
    outcome:
      "A recorded decision about keeping or replacing an AI model based on comparable workflow outputs, measured review time and cost, and a named owner's approval.",
    question:
      "What must still work when the model changes, and what improvement would justify switching?",
    requires: [
      "One existing AI-assisted workflow and current configuration",
      "Representative approved sample tasks and required outcomes",
      "A separate test setup and a named reviewer",
    ],
    check:
      "The same cases are compared or differences disclosed; missing facts, exceptions and approval rules are checked; review time and cost are measured or marked unknown; a critical failure blocks switching; the owner records a decision and fallback.",
    limit:
      "A small comparison does not guarantee reliability for every input. Model availability may change; this sheet does not alter the configuration or grant access to older models.",
    related: ["test-before-build-sheet", "ai-tool-subscription-audit", "exception-log"],
  },
  "document-extraction-review": {
    outcome:
      "A reviewed, source-traceable staging record and clear hold or release decision for a named register.",
    question:
      "Can a checker trace every required value and table row to the original, and has the owner approved that exact version?",
    requires: [
      "One document type",
      "Permitted sample documents",
      "Field definitions",
      "Approved tool and staging sheet",
      "Reviewer and decision owner",
    ],
    check:
      "All critical fields and rows verified, pages accounted for, arithmetic and duplicate checks passed, and corrections rechecked.",
    limit:
      "Does not authenticate documents, approve transactions or establish accounting, tax or legal treatment; no automatic posting.",
    related: ["source-checking-skill", "human-review-gate", "exception-log", "customer-data-map", "model-change-check"],
  },
  "recurring-ai-run-check": {
    outcome:
      "A traceable record of expected occurrences, their verified output or no-change result, unresolved gaps, and owner-controlled recovery.",
    question:
      "Did the expected task run cover the right inputs and deliver the intended outcome before it was needed?",
    requires: [
      "One recurring task and saved instructions",
      "Agreed source coverage and destination",
      "Run/result evidence and named reviewer",
      "Manual fallback and useful deadline",
    ],
    check:
      "Each expected occurrence is reconciled; quiet runs have negative-result evidence; missing/stale inputs and uncertain delivery remain open; retries checked for duplicates.",
    limit:
      "Not a monitoring service or guarantee of delivery or accuracy; no live actions or automatic retries.",
    related: ["test-before-build-sheet", "exception-log", "human-review-gate", "weekly-owner-summary", "model-change-check"],
  },
  "meeting-notes-to-actions": {
    outcome:
      "A short action list from one meeting: each action has an owner, a due date or a visible blank, and a source line from the notes, confirmed by a named person before anyone treats it as agreed.",
    question:
      "What was decided, who owns each action, and which items still have no owner or date?",
    requires: [
      "Notes from one meeting, with the date and who attended",
      "The person who ran the meeting, or another named person who can confirm the list",
      "A place the confirmed list will live",
    ],
    check:
      "Every action traces to a note line; owners and dates come from the notes or stay blank; decisions, questions and unowned items are separate; the meeting owner confirms the list before it is shared.",
    limit:
      "This brief can only use the notes you supply. It does not decide who should own the work, and a draft list is not approval to change scope, price or a client date.",
    related: ["decision-record", "client-project-status-update", "human-review-gate"],
  },
  "client-project-status-update": {
    outcome:
      "A weekly client status draft built only from the project tracker, agreed notes and approved facts, with delays, extra work and dates left for a named person to confirm before anything is sent.",
    question:
      "Which project records may the update use, and who confirms dates, delays and extra work before the client sees it?",
    requires: [
      "The current project tracker or task list for one client project",
      "Notes from this week’s meetings or site visits that the client may hear about",
      "The last update the client received",
      "A named person who approves every client update before it is sent",
    ],
    check:
      "Every status line traces to the tracker or an approved note; unconfirmed dates, extra work and delays are held; the named approver records a decision before sending.",
    limit:
      "This brief prepares a draft. It cannot confirm vendor dates or change scope, and a draft is not approval to send.",
    related: ["meeting-notes-to-actions", "human-review-gate", "proposal-quote-drafting-brief"],
  },
  "ai-pilot-scope-sheet": {
    outcome:
      "A one-page scope for one small AI pilot: the job, the approved inputs, what the pilot may and may not do, how you will know it helped, who owns it, and the date you will stop or continue.",
    question:
      "What one job would this pilot support, what may it not do, and how will you decide after the review date?",
    requires: [
      "One workflow that already happens, with a named person who does it today",
      "A written constraint or a short note of why this job was chosen",
      "A named owner who can stop the pilot",
    ],
    check:
      "The pilot names one job; approved and forbidden inputs are explicit; success and fail conditions are written; an owner and a stop owner are named; no tool was connected before the sheet was reviewed.",
    limit:
      "This sheet scopes a pilot. It does not prove that a tool will work, save time or be safe with your data. A filled sheet is not approval to connect live channels.",
    related: ["constraint-pick-sheet", "test-before-build-sheet", "thirty-day-workflow-check"],
  },
  "thirty-day-workflow-check": {
    outcome:
      "A 30-day check that compares the original job with what actually happened, using records you have, and a named decision to keep, change or stop.",
    question:
      "After about 30 days, did this workflow help the original job, and should it be kept, changed or stopped?",
    requires: [
      "The original brief, pilot sheet or process note for one workflow",
      "The drafts, logs, corrections or sample outputs from that period, if they exist",
      "A named owner who can decide to keep, change or stop the workflow",
    ],
    check:
      "The original job and stop rules were pulled or marked missing; counts come from records or stay blank; missed stop rules are visible; keep, change or stop is recorded by the named owner.",
    limit:
      "This checklist reviews one workflow after about 30 days. It does not prove return on investment, and a thin record will produce a thin check.",
    related: ["ai-pilot-scope-sheet", "exception-log", "human-review-gate"],
  },
  "external-content-instruction-check": {
    outcome: "A documented, tested boundary between the work the owner assigned and third-party material the assistant reads, with observable checks for useful findings and unauthorised requests.",
    question: "Can our assistant use outside information without treating a source as authority to change its job or pass instructions on?",
    requires: ["One defined read-and-process job with an authorised owner","Approved sources and output destination","Actual access inventory","Isolated fictional test material and observable action log"],
    check: "Relevant facts are returned, new requests and claimed authority are held, destinations do not change, suspicious instructions are not copied, and all four cases are verified before an owner decides.",
    limit: "A sample test is not a security certification or approval for live actions; platform controls and qualified human review still matter.",
    related: ["plugin-evaluation-guide","agent-brief-template","human-review-gate","exception-log"],
  },
  "ai-visual-origin-review": {
    outcome: "A reviewed list of exact visual assets for one campaign, with origin, changes, permission, factual context and named release approval recorded.",
    question: "What will the audience think is real, what did the AI change, and who can confirm this exact visual is cleared for its intended use?",
    requires: [
      "One campaign and intended channels",
      "Original assets and approved references where available",
      "Creation, editing and permission records",
      "Named factual, rights and release reviewers"
    ],
    check: "Each retained asset has a known or explicitly recorded origin, factual checks, permission and disclosure reviewed; unresolved or misleading versions stay out of the approved list.",
    limit: "A provenance signal cannot establish truth, authorship or rights. This sheet does not certify a detector, decide legal obligations or publish an asset.",
    related: [
      "content-from-real-work-plan",
      "source-checking-skill",
      "human-review-gate",
      "plugin-evaluation-guide"
    ]
  },
  "ai-workflow-spend-boundary": {
    "outcome": "A one-job spending boundary with separately recorded fixed costs, incremental usage, pending charges, permitted next actions and a named owner decision.",
    "question": "Can the team tell whether another AI action is worth doing and within budget before it starts?",
    "requires": [
      "One defined job with a useful result",
      "Approved usage records and current cost evidence",
      "Named workflow owner and spending approver",
      "Safe sample jobs and known fallback"
    ],
    "check": "Job and period ceilings are explicit, costs and reservations reconcile, over-budget actions are held before dispatch, timeouts remain pending, and accepted unique results define the cost measure.",
    "limit": "The worksheet is not an installed spending controller, an invoice, or authorisation to buy credits. Provider limits and actual usage must be verified separately.",
    "related": [
      "ai-tool-subscription-audit",
      "ai-pilot-scope-sheet",
      "recurring-ai-run-check",
      "thirty-day-workflow-check"
    ]
  },
  "ai-narration-review": {
    outcome: "A version-specific listening review of one AI-narrated or dubbed asset, with meaning, term pronunciation, captions, voice permission, corrections and release decision recorded.",
    question: "Does the listener hear the intended meaning, in the intended language, using an authorised voice and the exact reviewed export?",
    requires: [
      "One approved script or timed transcript and target-language audience",
      "A fluent listener and required subject reviewer",
      "Approved voice and pronunciation references",
      "Actual audio/video render, captions and named release owner"
    ],
    check: "Every intended segment is accounted for and listened to; names, facts, conditions and pronunciation pass; permission, caption agreement and final version are checked; missing or failed checks stay held.",
    limit: "A worksheet cannot certify language accuracy, voice rights, tool compatibility or pronunciation. No installed controls, generation, or automatic publication.",
    related: ["local-language-reply-check", "source-checking-skill", "ai-visual-origin-review", "human-review-gate", "exception-log"]
  },
};

export { researchCollection } from "./collections.ts";
