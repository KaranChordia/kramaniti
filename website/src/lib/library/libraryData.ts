export type LibraryKind = 'Agent' | 'Skill' | 'Plugin guide' | 'Governance';

export type LibraryItem = {
  id: string;
  kind: LibraryKind;
  category: 'Research & evidence' | 'Workflow design' | 'Tools & connections' | 'Human oversight' | 'Client work';
  title: string;
  summary: string;
  useWhen: string;
  includes: string[];
  format: string;
  download: string;
  status: 'Starter template';
  /**
   * Date the template was first published, as 'YYYY-MM-DD' (IST). Required for
   * every new template: use the date of the commit that first adds it.
   */
  created: string;
};

export const libraryKinds: LibraryKind[] = ['Agent', 'Skill', 'Plugin guide', 'Governance'];

/** Plain-language labels shown to readers. The internal kind values stay unchanged. */
export const kindLabels: Record<LibraryKind, string> = {
  Agent: 'AI assistant setup',
  Skill: 'How-to guide',
  'Plugin guide': 'Tool setup guide',
  Governance: 'Checklist',
};

const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Formats a 'YYYY-MM-DD' created date as '4 Oct 2026'. Parses the string by hand
 * so the output never depends on the server or browser locale or timezone.
 */
export function formatCreatedDate(created: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(created);
  if (!match) throw new Error(`Invalid created date: ${created}`);
  const [, year, month, day] = match;
  const monthIndex = Number(month) - 1;
  const dayNumber = Number(day);
  if (monthIndex < 0 || monthIndex > 11 || dayNumber < 1 || dayNumber > 31) {
    throw new Error(`Invalid created date: ${created}`);
  }
  return `${dayNumber} ${shortMonths[monthIndex]} ${year}`;
}

export type LibrarySort = 'newest' | 'oldest' | 'az' | 'za' | 'category';

/** Sort options for the library page, in the order they appear. The first one is the default. */
export const librarySortOptions: { value: LibrarySort; label: string }[] = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'az', label: 'Title A to Z' },
  { value: 'za', label: 'Title Z to A' },
  { value: 'category', label: 'Category' },
];

export const defaultLibrarySort: LibrarySort = 'newest';

/** Reads a sort value from the URL. Anything unknown falls back to the default. */
export function parseLibrarySort(value: unknown): LibrarySort {
  return librarySortOptions.some((option) => option.value === value)
    ? (value as LibrarySort)
    : defaultLibrarySort;
}

/**
 * Returns a sorted copy of items. 'created' is 'YYYY-MM-DD', so comparing the
 * strings compares the dates. Ties always resolve by position in `order`
 * (libraryItems by default), which is the order templates were added:
 * - Newest first: on the same date, the template added later comes first.
 * - Oldest first: on the same date, the template added earlier comes first.
 * - Title and category sorts keep the added order for equal values.
 */
export function sortLibraryItems<T extends Pick<LibraryItem, 'id' | 'created' | 'title' | 'category'>>(
  items: readonly T[],
  sort: LibrarySort = defaultLibrarySort,
  order: readonly Pick<LibraryItem, 'id'>[] = libraryItems,
): T[] {
  const position = new Map(order.map((item, index) => [item.id, index]));
  const added = (item: T) => position.get(item.id) ?? Number.MAX_SAFE_INTEGER;
  const byAdded = (a: T, b: T) => added(a) - added(b);
  const byDate = (a: T, b: T) => (a.created < b.created ? -1 : a.created > b.created ? 1 : 0);
  return [...items].sort((a, b) => {
    switch (sort) {
      case 'oldest':
        return byDate(a, b) || byAdded(a, b);
      case 'az':
        return a.title.localeCompare(b.title, 'en') || byAdded(a, b);
      case 'za':
        return b.title.localeCompare(a.title, 'en') || byAdded(a, b);
      case 'category':
        return a.category.localeCompare(b.category, 'en') || a.title.localeCompare(b.title, 'en') || byAdded(a, b);
      case 'newest':
      default:
        return byDate(b, a) || byAdded(b, a);
    }
  });
}

export const libraryItems: LibraryItem[] = [
  {
    id: 'research-synthesis-agent',
    category: 'Research & evidence',
    kind: 'Agent',
    title: 'Research a decision with sources you can check',
    summary: 'Turn one decision question into a short brief from sources you approved, with unknowns left visible and the decision left with a named person.',
    useWhen: 'You need research you can trust before a decision, not a confident answer with no sources behind it.',
    includes: ['Decision question', 'Approved sources', 'Stop rules', 'Review record'],
    format: 'Markdown',
    download: '/kosh/research-synthesis-agent.md',
    status: 'Starter template',
    created: '2026-08-29',
  },
  {
    id: 'weekly-owner-summary',
    category: 'Workflow design',
    kind: 'Agent',
    title: 'Get a weekly numbers summary you can trust',
    summary: 'An assistant writes a one-page weekly summary of sales, stock and dues from your sheets, shows each number’s source, and a named person checks gaps.',
    useWhen: 'For family-run shops and small firms where the owner pieces the week together from billing software, a stock register and a dues sheet, and wants one page they can rely on.',
    includes: ['Sources and owners', 'Numbers we want', 'Checks and flags', 'Checker sign-off'],
    format: 'Markdown',
    download: '/kosh/weekly-owner-summary.md',
    status: 'Starter template',
    created: '2026-10-29',
  },
  {
    id: 'workflow-diagnostic-skill',
    category: 'Workflow design',
    kind: 'Skill',
    title: 'Find where a process gets stuck',
    summary: 'Walk one real instance of a messy process, mark where work waits or repeats, and choose one small next fix with an owner.',
    useWhen: 'A team says a process is slow or unclear, but no one has yet named where it actually breaks.',
    includes: ['Real-instance map', 'Friction register', 'Smallest next fix', 'Review record'],
    format: 'Markdown',
    download: '/kosh/workflow-diagnostic-skill.md',
    status: 'Starter template',
    created: '2026-08-29',
  },
  {
    id: 'source-checking-skill',
    category: 'Research & evidence',
    kind: 'Skill',
    title: 'Check the facts before you publish',
    summary: 'Check each claim in a draft against approved sources, then keep, soften or remove wording a named reviewer has not cleared.',
    useWhen: 'You are preparing strategy, research, or public copy where unsupported claims would create avoidable risk.',
    includes: ['Claim register', 'Evidence labels', 'Stop signs', 'Reviewer decision'],
    format: 'Markdown',
    download: '/kosh/source-checking-skill.md',
    status: 'Starter template',
    created: '2026-08-29',
  },
  {
    id: 'plugin-evaluation-guide',
    category: 'Tools & connections',
    kind: 'Plugin guide',
    title: 'Check a new app before you connect it',
    summary: 'See what a new app can access, what data it would see, how to switch it off, and who decides before you connect it.',
    useWhen: 'A new app or plugin looks useful, but what it can access, how it could fail and who looks after it are not yet clear.',
    includes: ['Permission inventory', 'Data boundary', 'Failure and revoke path', 'Decision record'],
    format: 'Markdown',
    download: '/kosh/plugin-evaluation-guide.md',
    status: 'Starter template',
    created: '2026-08-29',
  },
  {
    id: 'agent-brief-template',
    category: 'Workflow design',
    kind: 'Agent',
    title: 'Write clear instructions for an AI assistant',
    summary: 'Set out one recurring job for an AI assistant: approved inputs, the output it must return, when it must stop, and who receives the work.',
    useWhen: 'You want an AI assistant to help with a regular task and need its job, inputs and handover agreed before you choose a tool.',
    includes: ['Job and approved inputs', 'Output contract', 'Stop and handover rules', 'Sample test record'],
    format: 'Markdown',
    download: '/kosh/agent-brief-template.md',
    status: 'Starter template',
    created: '2026-08-29',
  },
  {
    id: 'human-review-gate',
    category: 'Human oversight',
    kind: 'Governance',
    title: 'Get sign-off before anything important goes out',
    summary: 'Pause one live action, like a quote, payment, price list or customer message, until a named person records whether it goes out.',
    useWhen: 'Work is about to leave the team or change a live system, and it matters more that the right person decides than that it moves fast.',
    includes: ['Exact action waiting', 'Evidence pack', 'Named approver', 'Recorded decision'],
    format: 'Markdown',
    download: '/kosh/human-review-gate.md',
    status: 'Starter template',
    created: '2026-08-29',
  },
  {
    id: 'exception-log',
    category: 'Human oversight',
    kind: 'Governance',
    title: 'Keep a record of when the AI gets it wrong',
    summary: 'Write down each time someone has to correct the AI, then fix repeat problems at the source.',
    useWhen: 'Your team keeps correcting, overriding or explaining the same kind of AI output by hand.',
    includes: ['What to record', 'Types of problem', 'Review questions', 'How to close each entry'],
    format: 'Markdown',
    download: '/kosh/exception-log.md',
    status: 'Starter template',
    created: '2026-09-25',
  },
  {
    id: 'local-language-reply-check',
    category: 'Human oversight',
    kind: 'Governance',
    title: 'Check AI replies in Kannada, Hindi or Tamil',
    summary: 'A fluent person checks AI replies in each language your customers use, logs every mistake, and the owner decides when a language is ready.',
    useWhen: 'For shops, clinics and small firms that answer customers on WhatsApp or chat in Indian languages with an AI assistant and cannot read every language themselves.',
    includes: ['Languages and checkers', 'Words to keep fixed', 'Reply checklist', 'Mistake log', 'When a language is ready'],
    format: 'Markdown',
    download: '/kosh/local-language-reply-check.md',
    status: 'Starter template',
    created: '2026-10-30',
  },
  {
    id: 'enquiry-triage-agent',
    category: 'Client work',
    kind: 'Agent',
    title: 'Sort and answer WhatsApp and email enquiries',
    summary: 'Sort incoming enquiries, draft routine replies and hand the rest to the right person.',
    useWhen: 'Customer enquiries arrive on WhatsApp and email faster than one person can answer them, and the same questions keep coming back.',
    includes: ['Answers it may use', 'Types of enquiry', 'When a person takes over', 'Trial run before going live'],
    format: 'Markdown',
    download: '/kosh/enquiry-triage-agent.md',
    status: 'Starter template',
    created: '2026-09-25',
  },
  {
    id: 'builder-exit-handover-test',
    category: 'Workflow design',
    kind: 'Governance',
    title: 'Check your team can run it without its builder',
    summary: 'Find out whether your team can run, pause and fix a new process when the person who set it up is not around.',
    useWhen: 'The person who set up a process or tool is moving on, or everyone still asks them when something breaks.',
    includes: ['Who does what', 'Questions to answer', 'What to do when it breaks', 'Practice runs'],
    format: 'Markdown',
    download: '/kosh/builder-exit-handover-test.md',
    status: 'Starter template',
    created: '2026-09-25',
  },
  {
    id: 'founder-memory-sop-agent',
    category: 'Workflow design',
    kind: 'Agent',
    title: 'Turn the founder’s know-how into written steps',
    summary: 'Record the founder explaining a task, then turn it into steps the team can follow.',
    useWhen: 'A routine task still depends on the founder explaining it each time, and nothing written down matches how it is really done.',
    includes: ['What the draft may use', 'Step-by-step layout', 'Judgment calls', 'Founder sign-off'],
    format: 'Markdown',
    download: '/kosh/founder-memory-sop-agent.md',
    status: 'Starter template',
    created: '2026-09-25',
  },
  {
    id: 'adoption-packet-skill',
    category: 'Human oversight',
    kind: 'Skill',
    title: 'One-page AI rules for your team',
    summary: 'One page that tells your team what an AI tool is for, what stays with people and who to ask for help.',
    useWhen: 'Your agency or firm is about to start using an AI tool for client work, or people already use one without agreed rules.',
    includes: ['What it may be used for', 'What client information can go in', 'When to ignore the AI', 'Who to ask for help'],
    format: 'Markdown',
    download: '/kosh/adoption-packet-skill.md',
    status: 'Starter template',
    created: '2026-09-25',
  },
  {
    id: 'client-onboarding-handoff-brief',
    category: 'Client work',
    kind: 'Agent',
    title: 'Hand a new client from sales to delivery',
    summary: 'Set out what sales must pass to delivery, and what an AI assistant may and may not do along the way.',
    useWhen: 'A new client deal has closed and delivery keeps chasing sales for scope, contacts, approvals or files.',
    includes: ['What sales must hand over', 'What was and was not sold', 'What the AI assistant may and may not do', 'Who owns each step'],
    format: 'Markdown',
    download: '/kosh/client-onboarding-handoff-brief.md',
    status: 'Starter template',
    created: '2026-09-28',
  },
  {
    id: 'non-build-list-register',
    category: 'Workflow design',
    kind: 'Governance',
    title: 'Decide which AI ideas to build or leave alone',
    summary: 'Sort each AI idea into build, assist, keep with people, defer or reject, with a reason and a named owner.',
    useWhen: 'A startup or SMB has a pile of AI ideas and needs a clear yes, no or not-now before anyone spends time or money.',
    includes: ['Decision options', 'Reason codes', 'Named owner', 'Review date'],
    format: 'Markdown',
    download: '/kosh/non-build-list-register.md',
    status: 'Starter template',
    created: '2026-09-29',
  },
  {
    id: 'conditional-founder-review-rules',
    category: 'Human oversight',
    kind: 'Governance',
    title: 'Decide when the founder needs to review work',
    summary: 'Set clear rules for what the founder must sign off and what can move with a lighter check.',
    useWhen: 'The founder is the permanent review queue for proposals, copy, hires or tool changes, and work waits on them even when someone else could safely decide.',
    includes: ['Work categories', 'Founder-only triggers', 'Lighter review paths', 'Stop rules'],
    format: 'Markdown',
    download: '/kosh/conditional-founder-review-rules.md',
    status: 'Starter template',
    created: '2026-09-30',
  },
  {
    id: 'bottleneck-interview-guide',
    category: 'Workflow design',
    kind: 'Skill',
    title: 'Find where work waits by asking your team',
    summary: 'A short interview that shows where work waits, repeats or depends on one person, before you decide what to build.',
    useWhen: 'A family business or small team knows something is slow, but nobody has yet asked the people who do the work where it actually sticks.',
    includes: ['Who to ask', 'Waiting and repeats', 'One-person bottlenecks', 'What to fix first'],
    format: 'Markdown',
    download: '/kosh/bottleneck-interview-guide.md',
    status: 'Starter template',
    created: '2026-10-01',
  },
  {
    id: 'constraint-pick-sheet',
    category: 'Workflow design',
    kind: 'Skill',
    title: 'Pick the one problem to fix before you build',
    summary: 'Name the single constraint to fix first, with evidence and an owner, before anyone chooses a tool.',
    useWhen: 'Your team keeps jumping to apps and builds before naming the one delay or handoff that actually limits the work.',
    includes: ['Constraint statement', 'Evidence', 'Named owner', 'Stop rules'],
    format: 'Markdown',
    download: '/kosh/constraint-pick-sheet.md',
    status: 'Starter template',
    created: '2026-10-02',
  },
  {
    id: 'proposal-quote-drafting-brief',
    category: 'Client work',
    kind: 'Agent',
    title: 'Draft proposals and quotes you can deliver on',
    summary: 'Put a draft proposal or quote together from agreed scope notes and your own rates, then have a named person check every price and promise before it goes out.',
    useWhen: 'The founder ends up rewriting every proposal because drafts guess at prices, mix up what is included or promise dates nobody agreed.',
    includes: ['Agreed inputs only', 'Price and terms review', 'Named reviewer', 'Hold rules'],
    format: 'Markdown',
    download: '/kosh/proposal-quote-drafting-brief.md',
    status: 'Starter template',
    created: '2026-10-05',
  },
  {
    id: 'ai-tool-subscription-audit',
    category: 'Tools & connections',
    kind: 'Skill',
    title: 'See which AI tools you pay for and why',
    summary: 'List every AI tool the team uses, the job it does, who looks after it and what data it sees, then decide what to keep, merge or stop.',
    useWhen: 'People have signed up for AI apps on their own, and nobody can say for sure which ones are still used, who pays for them or what they can see.',
    includes: ['Tool list', 'Job and owner', 'Data each tool sees', 'Keep, merge or stop'],
    format: 'Markdown',
    download: '/kosh/ai-tool-subscription-audit.md',
    status: 'Starter template',
    created: '2026-10-06',
  },
  {
    id: 'vendor-quote-comparison',
    category: 'Research & evidence',
    kind: 'Skill',
    title: 'Compare vendor quotes side by side',
    summary: 'Line up every quote on the same terms, from price and scope to support and lock-in, then have a named person check each figure before you choose.',
    useWhen: 'For owners buying software, machinery, logistics or services who have quotes in different formats and cannot easily tell which is cheaper or what each one really covers.',
    includes: ['Must-haves first', 'Side by side comparison', 'Figure check against the quote', 'Decision record'],
    format: 'Markdown',
    download: '/kosh/vendor-quote-comparison.md',
    status: 'Starter template',
    created: '2026-10-28',
  },
  {
    id: 'digital-readiness-baseline',
    category: 'Workflow design',
    kind: 'Skill',
    title: 'See where your business information lives',
    summary: 'Write down where each piece of business information is kept and who holds it, then pick one small, safe first step before buying any software.',
    useWhen: 'You want to move off paper registers, notebooks or WhatsApp, but nobody has yet written down what is kept where, or which person the business depends on to find it.',
    includes: ['Where information lives', 'Who holds each piece', 'Risk if someone is away', 'First safe step'],
    format: 'Markdown',
    download: '/kosh/digital-readiness-baseline.md',
    status: 'Starter template',
    created: '2026-10-07',
  },
  {
    id: 'repeated-question-log',
    category: 'Workflow design',
    kind: 'Skill',
    title: 'Track the questions you answer again and again',
    summary: 'Write down the questions customers and staff keep asking and who answers them, then give one an agreed answer kept in one agreed place.',
    useWhen: 'The same questions keep coming in on calls, WhatsApp and at the counter, and the answers live in one or two people’s heads, so they get answered from memory every time.',
    includes: ['Question log', 'Who asks and who answers', 'Where the answer lives', 'One answer to fix first'],
    format: 'Markdown',
    download: '/kosh/repeated-question-log.md',
    status: 'Starter template',
    created: '2026-10-08',
  },
  {
    id: 'test-before-build-sheet',
    category: 'Workflow design',
    kind: 'Skill',
    title: 'Agree how you’ll know it works before you build',
    summary: 'Write what working looks like for one workflow, with safe examples, fail conditions and an owner, before anyone builds or buys a tool.',
    useWhen: 'The team is ready to pick an app, bot or build, but nobody has yet agreed how you will know the workflow is working in real day-to-day use.',
    includes: ['What done looks like', 'Safe sample inputs', 'Fail and stop conditions', 'Named owner'],
    format: 'Markdown',
    download: '/kosh/test-before-build-sheet.md',
    status: 'Starter template',
    created: '2026-10-09',
  },
  {
    id: 'customer-handoff-plan',
    category: 'Human oversight',
    kind: 'Governance',
    title: 'Decide when a customer chat goes to a person',
    summary: 'List the moments a chat assistant or WhatsApp auto-reply must pass a customer to a real person, who picks it up, how fast, and what the customer is told.',
    useWhen: 'You are about to let an assistant or auto-reply answer customers, but nobody has agreed when it should stop and hand over to someone on the team.',
    includes: ['When to hand over', 'Who picks it up', 'What the customer is told', 'What goes with the handoff'],
    format: 'Markdown',
    download: '/kosh/customer-handoff-plan.md',
    status: 'Starter template',
    created: '2026-10-12',
  },
  {
    id: 'decision-record',
    category: 'Human oversight',
    kind: 'Governance',
    title: 'Write decisions down where the work happens',
    summary: 'Keep a short note of what was decided, why, who owns it and when to revisit, next to the work itself.',
    useWhen: 'For teams where decisions live only in chat, meetings or one person’s head and later nobody remembers why a rule or exception exists.',
    includes: ['What was decided', 'Why and trade-offs', 'Named owner', 'When to revisit'],
    format: 'Markdown',
    download: '/kosh/decision-record.md',
    status: 'Starter template',
    created: '2026-10-13',
  },
  {
    id: 'website-from-real-work',
    category: 'Client work',
    kind: 'Skill',
    title: 'Write your website from how the work gets done',
    summary: 'Write one website page from the steps your team really follows, and keep only the promises you can deliver.',
    useWhen: 'For owners whose website, or a friend’s draft of it, says more than the business can back up, or says it in words customers would not use.',
    includes: ['How the work runs', 'Promises you can keep', 'Plain-words page draft', 'Owner sign-off'],
    format: 'Markdown',
    download: '/kosh/website-from-real-work.md',
    status: 'Starter template',
    created: '2026-10-14',
  },
  {
    id: 'content-from-real-work-plan',
    category: 'Client work',
    kind: 'Skill',
    title: 'Plan what to post each week from real work',
    summary: 'Plan weekly posts from jobs you actually did and facts you approved, with AI drafting and a named person approving any claim or customer mention.',
    useWhen: 'For agencies, consultants and local businesses that post on Instagram, LinkedIn or WhatsApp status in bursts, run out of ideas, or end up posting things the work cannot back up.',
    includes: ['Approved facts', 'Notes from the week', 'Weekly post plan', 'Rules for AI drafts', 'Approval and permission'],
    format: 'Markdown',
    download: '/kosh/content-from-real-work-plan.md',
    status: 'Starter template',
    created: '2026-11-02',
  },
  {
    id: 'review-reply-brief',
    category: 'Client work',
    kind: 'Agent',
    title: 'Reply to customer reviews in your own words',
    summary: 'An assistant drafts replies to your Google and marketplace reviews in your voice, and the owner approves every reply to a complaint before it is posted.',
    useWhen: 'For restaurants, clinics, salons and local shops whose reviews go unanswered, get answered too sharply, or all get the same copied reply.',
    includes: ['How we sound', 'Reply rules by review type', 'Complaint route', 'Owner approval'],
    format: 'Markdown',
    download: '/kosh/review-reply-brief.md',
    status: 'Starter template',
    created: '2026-10-19',
  },
  {
    id: 'applicant-shortlist-rules',
    category: 'Human oversight',
    kind: 'Governance',
    title: 'Shortlist job applicants fairly with AI help',
    summary: 'Write down what the job needs and what must never count against anyone before AI sorts applications, and keep every hiring call with a named person.',
    useWhen: 'For small businesses hiring telesales, field sales, support or accounts staff who want AI to help sort a pile of applications without it quietly dropping good people.',
    includes: ['Must-haves', 'Never counts list', 'What the AI may and may not do', 'Decision log'],
    format: 'Markdown',
    download: '/kosh/applicant-shortlist-rules.md',
    status: 'Starter template',
    created: '2026-10-26',
  },
  {
    id: 'invoice-follow-up-brief',
    category: 'Client work',
    kind: 'Agent',
    title: 'Follow up on unpaid invoices politely',
    summary: 'An assistant drafts polite, dated payment reminders from your invoice list, and a named person approves each one and handles any dispute.',
    useWhen: 'For suppliers, manufacturers, agencies and service firms that chase payments by memory, too late or too bluntly, and want to keep good customers.',
    includes: ['Reminder steps', 'Tone rules', 'Dispute route', 'Owner approval'],
    format: 'Markdown',
    download: '/kosh/invoice-follow-up-brief.md',
    status: 'Starter template',
    created: '2026-10-15',
  },
  {
    id: 'customer-data-map',
    category: 'Human oversight',
    kind: 'Governance',
    title: 'Know what customer data you keep and who sees it',
    summary: 'List each customer detail you keep, where it lives, who and which AI tools can see it and when it is deleted, so you can take a clear picture to your lawyer.',
    useWhen: 'For clinics, labs, shops and startups that hold customer phone numbers, IDs, health or payment details in several places and want to get ready for India\'s data protection rules.',
    includes: ['Data map', 'AI tool list', 'Customer requests', 'Questions for your lawyer'],
    format: 'Markdown',
    download: '/kosh/customer-data-map.md',
    status: 'Starter template',
    created: '2026-10-16',
  },
  {
    id: 'founder-voice-sheet',
    category: 'Client work',
    kind: 'Skill',
    title: 'Write in the founder’s voice without rewrites',
    summary: 'Collect real examples of writing that does and does not sound like the founder, plus a few plain rules, so staff and AI can draft in that voice.',
    useWhen: 'The founder still rewrites most emails, proposals or posts that staff or AI draft, and you want drafts that only need a quick check.',
    includes: ['How the founder sounds', 'On-voice and off-voice examples', 'Never do list', 'When the founder still checks'],
    format: 'Markdown',
    download: '/kosh/founder-voice-sheet.md',
    status: 'Starter template',
    created: '2026-10-23',
  },
  {
    id: 'business-fact-sheet',
    category: 'Client work',
    kind: 'Skill',
    title: 'Give your WhatsApp assistant the right facts',
    summary: 'Write one checked sheet of your prices, timings, policies and the things your assistant must never promise, with a named owner and a review date.',
    useWhen: 'For shops, clinics and service businesses switching on WhatsApp Business AI or any chat assistant that will answer customers about prices, timings and policies.',
    includes: ['Prices and what is included', 'Timings and policies', 'Never promise list', 'Owner and review date'],
    format: 'Markdown',
    download: '/kosh/business-fact-sheet.md',
    status: 'Starter template',
    created: '2026-10-20',
  },
  {
    id: 'new-hire-first-two-weeks',
    category: 'Workflow design',
    kind: 'Skill',
    title: 'Get a new hire doing real work in two weeks',
    summary: 'Plan a new person’s first two weeks of real tasks, the steps they follow, who answers their questions and what gets checked before customers see it.',
    useWhen: 'You are taking on frontline or junior staff and the first weeks usually mean the owner explaining the same things again and again while the new person waits for work.',
    includes: ['Day-by-day plan', 'Go-to person and backup', 'Not alone yet list', 'Weekly review notes'],
    format: 'Markdown',
    download: '/kosh/new-hire-first-two-weeks.md',
    status: 'Starter template',
    created: '2026-10-22',
  },
  {
    id: 'model-change-check',
    category: 'Tools & connections',
    kind: 'Skill',
    title: 'Check a new AI model before switching your team\'s work',
    summary: 'Compare an existing AI setup with a proposed model using the same tasks and quality rules before deciding whether to switch.',
    useWhen: 'Your team uses AI for regular work and a new version, provider change or model retirement makes you consider switching.',
    includes: ['Current and proposed setup', 'Paired sample task sheet', 'Quality and cost comparison', 'Stop conditions and fallback', 'Owner decision'],
    format: 'Markdown',
    download: '/kosh/model-change-check.md',
    status: 'Starter template',
    created: '2026-12-26',
  },
  {
    id: 'document-extraction-review',
    category: 'Research & evidence',
    kind: 'Governance',
    title: 'Check AI-extracted data before it reaches your records',
    summary: 'Check every required value and table row from an AI-read document against its original, then hold incomplete, conflicting or duplicate records before they enter your register.',
    useWhen: 'Your team receives invoices, delivery notes, forms or stock statements as PDFs, scans or photos and wants to turn them into reliable rows without silently missing values or copying the wrong ones.',
    includes: ['Required field definition', 'Value and page evidence register', 'Page and row completeness checks', 'Correction and exception log', 'Owner release decision'],
    format: 'Markdown',
    download: '/kosh/document-extraction-review.md',
    status: 'Starter template',
    created: '2026-12-27',
  },
  {
    id: 'recurring-ai-run-check',
    category: 'Workflow design',
    kind: 'Skill',
    title: 'Check that a recurring AI task actually did its job',
    summary: 'Reconcile expected AI task runs with real input coverage, results and destinations, so silence or a completed status cannot conceal missed work.',
    useWhen: 'Your team uses scheduled AI reports, monitors, reminders or recurring workflows and needs to know whether a specific run actually delivered its intended business outcome.',
    includes: ['Run contract and useful deadline', 'Occurrence and attempt log', 'Quiet-run evidence', 'Safe retry and fallback decision', 'Review counts'],
    format: 'Markdown',
    download: '/kosh/recurring-ai-run-check.md',
    status: 'Starter template',
    created: '2026-12-28',
  },
  {
    id: 'meeting-notes-to-actions',
    category: 'Workflow design',
    kind: 'Agent',
    title: 'Turn meeting notes into actions and owners',
    summary: 'Turn one meeting’s notes into a draft action list with owners, dates or visible blanks, then have a named person confirm it before anyone treats it as agreed.',
    useWhen: 'Meeting notes stay in a phone or chat, and later two people remember different owners, dates or promises.',
    includes: ['Approved notes only', 'Actions and owners', 'Unowned items', 'Confirmation record'],
    format: 'Markdown',
    download: '/kosh/meeting-notes-to-actions.md',
    status: 'Starter template',
    created: '2026-12-28',
  },
  {
    id: 'client-project-status-update',
    category: 'Client work',
    kind: 'Agent',
    title: 'Write a weekly client project status update',
    summary: 'Draft a weekly client update from the project tracker and approved notes, and hold dates, delays and extra work for a named person before anything is sent.',
    useWhen: 'Client updates are written from memory, and drafts sometimes mention dates, extra work or progress the tracker does not support.',
    includes: ['Approved project sources', 'Held items', 'Source list', 'Approver decision'],
    format: 'Markdown',
    download: '/kosh/client-project-status-update.md',
    status: 'Starter template',
    created: '2026-12-28',
  },
  {
    id: 'ai-pilot-scope-sheet',
    category: 'Workflow design',
    kind: 'Skill',
    title: 'Scope a small AI pilot before anyone builds',
    summary: 'Write one small AI pilot: the job, approved inputs, stop rules, success test, owner and review date, before anyone buys a tool or connects a live channel.',
    useWhen: 'The team wants to try AI on one recurring job, but nobody has written what the pilot may do, what it must not do, or how you will know it helped.',
    includes: ['One pilot job', 'Approved inputs', 'Stop rules', 'Review decision'],
    format: 'Markdown',
    download: '/kosh/ai-pilot-scope-sheet.md',
    status: 'Starter template',
    created: '2026-12-28',
  },
  {
    id: 'thirty-day-workflow-check',
    category: 'Human oversight',
    kind: 'Governance',
    title: 'Check after 30 days whether a workflow actually helped',
    summary: 'After about 30 days, compare the original job with what actually happened, using records you have, then have a named owner keep, change or stop the workflow.',
    useWhen: 'A workflow or assistant has been in use for a few weeks, and the team needs a plain check before adding users, dropping the old method or calling it a success.',
    includes: ['Original job and stop rules', 'What actually happened', 'Missed exceptions', 'Keep, change or stop'],
    format: 'Markdown',
    download: '/kosh/thirty-day-workflow-check.md',
    status: 'Starter template',
    created: '2026-12-28',
  },
  {
    id: "external-content-instruction-check",
    kind: "Governance",
    category: "Human oversight",
    title: "Check how your AI assistant handles outside instructions",
    summary: "Test one assistant with fictional outside content to check that it uses relevant facts without adopting new instructions, changing destinations or passing those instructions on.",
    useWhen: "Your AI assistant reads emails, webpages, documents or customer messages and may have access to connected tools.",
    includes: ["Job and authority boundary","Content-to-action map","Handling and return rules","Four safe practice cases","Owner decision and stop rules"],
    format: "Markdown",
    download: "/kosh/external-content-instruction-check.md",
    status: "Starter template",
    created: "2026-12-29",
  },
  {
    id: "ai-visual-origin-review",
    kind: "Skill",
    category: "Client work",
    title: "Check AI-made visuals before you publish them",
    summary: "Keep a record of where each visual came from, what AI changed, whether it represents the real thing accurately, and who approved the exact version for use.",
    useWhen: "Your team uses AI-assisted images or videos in client, product or social content and needs to check origins, accuracy and permission before release.",
    includes: [
      "Asset and origin register",
      "Provenance result record",
      "Audience and accuracy review",
      "Permission and disclosure check",
      "Final version approval"
    ],
    format: "Markdown",
    download: "/kosh/ai-visual-origin-review.md",
    status: "Starter template",
    created: "2026-12-30"
  },
  {
    "id": "ai-workflow-spend-boundary",
    "kind": "Governance",
    "category": "Tools & connections",
    "title": "Set a spending limit for one AI workflow",
    "summary": "Agree how much one AI job may consume, reserve enough for each next action, account for failures and uncertain charges, and stop before exceeding an approved budget.",
    "useWhen": "Your AI workflow uses multiple model calls, tools, retries or shared usage allowances, and you need a cost boundary before the next action starts.",
    "includes": [
      "Fixed and incremental cost map",
      "Job and period budget",
      "Pre-action reservation check",
      "Run and settlement ledger",
      "Owner decision and fallback"
    ],
    "format": "Markdown",
    "download": "/kosh/ai-workflow-spend-boundary.md",
    "status": "Starter template",
    "created": "2026-12-31"
  },
  {
    id: "ai-narration-review",
    kind: "Skill",
    category: "Client work",
    title: "Check AI narration and dubbing before you publish",
    summary: "Review what listeners actually hear against an approved script, confirm local and specialist terms, check the exact final audio and captions, and hold any errors or unresolved permissions.",
    useWhen: "Your team makes AI-narrated or dubbed videos, tutorials or announcements and needs to protect meaning, pronunciation and voice authenticity before release.",
    includes: [
      "Source script and audience",
      "Voice permission record",
      "Pronunciation and meaning register",
      "Timed listening and correction log",
      "Final export approval"
    ],
    format: "Markdown",
    download: "/kosh/ai-narration-review.md",
    status: "Starter template",
    created: "2027-01-01"
  },
];
