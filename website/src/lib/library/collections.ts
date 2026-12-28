export type CollectionStep = {
  id: string;
  step: string;
  handoff: string;
};

export type KoshCollection = {
  slug: string;
  number: string;
  title: string;
  summary: string;
  description: string;
  intro: string;
  caption: string;
  leaveWith: string;
  steps: CollectionStep[];
};

export const koshCollections: KoshCollection[] = [
  {
    slug: "research-a-decision",
    number: "01",
    title: "Research a decision",
    summary:
      "A three-part collection: research a question, check the evidence and prepare a human decision.",
    description:
      "Begin with a question. Follow the evidence. Give the final call to someone who owns it.",
    intro: "Research a decision.",
    caption:
      "Bring a specific decision, approved sources and a named owner. Each step produces the input for the next. These are templates to use in your own tools, not an automated workflow.",
    leaveWith:
      "A source-backed brief, a checked claim register and an explicit approval record. If evidence or authority is missing, the next step is to resolve it, not to imply a decision has been made.",
    steps: [
      {
        id: "research-synthesis-agent",
        step: "Frame the decision",
        handoff: "Produce the evidence brief and name what is still unknown.",
      },
      {
        id: "source-checking-skill",
        step: "Check the claims",
        handoff: "Carry the brief forward. Verify the wording against its sources.",
      },
      {
        id: "human-review-gate",
        step: "Make the human call",
        handoff:
          "Present the checked brief and exact next action to the decision owner.",
      },
    ],
  },
  {
    slug: "whatsapp-assistant",
    number: "02",
    title: "Set up a WhatsApp assistant",
    summary:
      "A four-part collection: approve the facts, sort enquiries, decide when a person takes over, and check replies in each customer language.",
    description:
      "Give the assistant checked facts. Sort the enquiry. Hand the hard cases to a person. Check the language before customers rely on it.",
    intro: "Set up a WhatsApp assistant.",
    caption:
      "Start with the facts the business already gives customers. Then set the enquiry route, the handover rules and the language check. These are templates to use in your own tools, not a connected WhatsApp bot.",
    leaveWith:
      "A checked fact sheet, an enquiry brief, a handover plan and a language check. If a price, complaint, refund or language is unclear, a named person takes the chat.",
    steps: [
      {
        id: "business-fact-sheet",
        step: "Approve the facts",
        handoff:
          "Write the prices, timings, policies and never-promise list the assistant may use.",
      },
      {
        id: "enquiry-triage-agent",
        step: "Sort the enquiry",
        handoff:
          "Use only those facts to draft routine replies and pass everything else on.",
      },
      {
        id: "customer-handoff-plan",
        step: "Hand over to a person",
        handoff:
          "Name when the chat must stop, who picks it up, and what the customer is told.",
      },
      {
        id: "local-language-reply-check",
        step: "Check the language",
        handoff:
          "Have a fluent person check replies in each customer language before lighter review.",
      },
    ],
  },
  {
    slug: "find-the-bottleneck",
    number: "03",
    title: "Find and pick the bottleneck",
    summary:
      "A four-part collection: map the process, ask the people who do the work, pick one constraint, and agree how you will know a fix worked.",
    description:
      "See where work waits. Ask the people who do it. Pick one constraint. Agree the test before anyone builds.",
    intro: "Find and pick the bottleneck.",
    caption:
      "Stay with one recurring process. Each step uses the previous record. Do not choose a tool until the constraint and the test are written down.",
    leaveWith:
      "A real-instance map, interview notes, one chosen constraint and a test sheet. If evidence is missing, collect it before anyone buys or builds.",
    steps: [
      {
        id: "workflow-diagnostic-skill",
        step: "Map the real process",
        handoff:
          "Walk one recent instance and mark where work waited, repeated or depended on one person.",
      },
      {
        id: "bottleneck-interview-guide",
        step: "Ask the people who do the work",
        handoff:
          "Confirm the stuck points with the owner and a frontline person, without inventing causes.",
      },
      {
        id: "constraint-pick-sheet",
        step: "Pick one constraint",
        handoff:
          "Choose the single problem to address first, with evidence, an owner and a review date.",
      },
      {
        id: "test-before-build-sheet",
        step: "Agree the test",
        handoff:
          "Write what working looks like, the fail conditions and the owner before any build starts.",
      },
    ],
  },
  {
    slug: "say-what-you-can-back-up",
    number: "04",
    title: "Say only what you can back up",
    summary:
      "A three-part collection: write the website from real work, plan posts from jobs you actually did, and keep drafts in the founder’s voice.",
    description:
      "Describe the work as it runs. Post from jobs you did. Keep the founder’s voice without unsupported claims.",
    intro: "Say only what you can back up.",
    caption:
      "Start from how the work is done today. Then plan public posts from that same record, and keep the founder’s voice rules beside the drafts. These templates do not publish anything by themselves.",
    leaveWith:
      "A website page tied to real steps, a weekly post plan from real work, and a voice sheet with examples. If a claim, customer mention or promise cannot be backed up, take it out.",
    steps: [
      {
        id: "website-from-real-work",
        step: "Write from the real work",
        handoff:
          "Draft one page from the steps the team can deliver today, and drop promises it cannot keep.",
      },
      {
        id: "content-from-real-work-plan",
        step: "Plan posts from real jobs",
        handoff:
          "Turn approved facts and notes from the week into posts a named person can check.",
      },
      {
        id: "founder-voice-sheet",
        step: "Keep the founder’s voice",
        handoff:
          "Use real on-voice examples so staff and AI drafts need a check, not a full rewrite.",
      },
    ],
  },
];

export const researchCollection = koshCollections[0].steps;

export function getKoshCollection(slug: string) {
  return koshCollections.find((collection) => collection.slug === slug);
}
