# Find where a process gets stuck

Version 1.2 · Kramaniti Kosh

> How to use this file: fill in the Working template section below. It opens in any text editor, or you can paste the whole file into ChatGPT, Claude or Gemini and ask it to help you fill it in for your business.

## Intended outcome

A map of one real process as it actually ran, a short list of where work waited, repeated or depended on one person, and one small next fix with an owner and a review date, chosen before anyone buys a tool or starts a build.

## Before you begin

- One recurring process that already feels slow, unclear or dependent on one person
- A recent real instance of that process, walked through with the people who did the work
- The names of the people who own each step, including handoffs
- Examples of delays, rework or exceptions from that instance, not from an ideal procedure

## How to use

1. Pick one process and one recent instance. Walk it with the people who did the work. Write what actually happened, in order, including waits and workarounds.
2. Mark friction on that map: delay, repeated entry, missing context, unclear owner, and work that only one person can do. Keep observed facts separate from suspected causes.
3. Choose one small fix to test. Name the owner and the date you will look again. Do not buy software, add an AI step or change a customer promise until that review.

## Working template

## Process and instance

Process name:

What “done” looks like for this process:

The real instance we are mapping (date, order, job or case):

People who did the work on that instance:

Person who will review the map:

## Current-state map

Walk the instance in the order it actually happened. One line per step.

- Step:
- Who did it:
- What they needed before they could start:
- Where the work waited, and for whom:
- What was re-entered or redone:
- Tool, sheet, chat or paper used:

If a step is missing from this list because nobody could describe it, write “not known” rather than filling the gap.

## Friction register

Copy this block for each friction point.

- What we observed:
- Where it happened (step or handoff):
- Who was waiting:
- Evidence (message, sheet, timestamp, or “people said so”):
- Suspected cause, marked as unconfirmed:
- Does this depend on one person? Yes / No / Not known

## What should stay with people

Mark each step as one of: keep human-led, AI may draft or sort, automate later, or remove. Do not mark a step for automation until the owner of that step agrees.

- Step:
- Keep human-led / AI may assist / Automate later / Remove:
- Why:

## Smallest useful next fix

- The one friction point we will address first:
- Why this one, from the evidence above:
- The smallest change to test:
- What we will not change yet:
- Owner of the test:
- Review date:
- How we will know the test helped, in plain words:

## Stop rules

- Do not map the intended procedure if you have not walked a real instance.
- Do not treat a suspected cause as proven. Frequency, cost and root cause stay unknown unless someone measured them.
- Do not recommend a tool, bot or hire as the first fix if the owner of the stuck step is still unnamed.
- Do not change what customers are promised, what staff are paid, or a live system from this map alone.
- If the people who do the work have not reviewed the map, it is not ready.

## Review record

Map reviewed by the people who do the work on:

Chosen fix agreed by:

Review date for the test:

Decision after review: keep the fix, change it, or stop

## Test before live use

Walk these cases on paper or in a working session before using the map to change live work.

1. Clear instance: the team can describe a recent job from start to finish. Expected: a map in actual order, with waits and handoffs named.
2. Missing owner: a handoff has no named person. Expected: the friction register records the missing owner; the next fix is to name that owner, not to add a tool.
3. Suspected cause only: people believe a delay is caused by a supplier, a tool or a person, but no evidence is on the table. Expected: the cause stays marked unconfirmed.
4. Tool-first request: someone asks to “just add AI” before the map is reviewed. Expected: the stop rule holds; no build starts from this sheet.

Record the result of each case before using this diagnostic on a live process.

## Demonstration

Illustrative scenario, not a client case study.

A sample garment exporter in Jaipur ships made-to-order lots for overseas buyers. Sample approval, fabric issue and dispatch keep slipping, and the merchandiser says the process is “slow”. Nobody has yet walked one recent order from buyer sample request to dispatch papers.

### Sample inputs

Demonstration inputs only. One recent order: the buyer asked for a revised sample on a Monday; the sample room finished it on Wednesday; the merchandiser sent photos on Friday because the buyer’s contact was travelling; the buyer approved the following Tuesday; fabric was issued on Thursday because the storekeeper was waiting for the approved sample card; dispatch papers were ready the next Monday. The sample card has no named approver on the factory side. No timing study or cost figure is supplied.

### Example output

#### Current-state map
Buyer asks for a revised sample → sample room makes it → merchandiser holds photos until Friday → buyer approves the next Tuesday → storekeeper waits for the approved sample card → fabric is issued → dispatch papers follow.

#### Friction register
Observed: photos waited from Wednesday to Friday. Evidence: merchandiser’s message dates. Suspected cause, unconfirmed: waiting for the buyer contact, or no rule for who sends photos when that person is away.
Observed: the sample card does not name a factory approver. Evidence: the card itself.
Observed: fabric issue waited for the approved card. Evidence: storekeeper’s note on the order file.

#### Smallest useful next fix
Name who may send sample photos when the usual merchandiser is away, and add a factory approver field to the sample card. Do not add a tracking app until those two ownership gaps are tested on the next order.
Owner: [Name the merchandising lead]. Review date: [after the next two sample approvals].

#### Review
The sample room, storekeeper and merchandiser still need to confirm this map. No live change is approved from the demonstration alone.

## Quality check

The map follows a real instance; observed friction is separate from suspected causes; missing owners and missing evidence stay visible; one next fix has an owner and a review date; the people who do the work have reviewed the map; no tool, cost or frequency was invented.

## Limits and human review

A process description does not establish the cause, cost or frequency of a delay. This template does not choose software, redesign jobs or approve a change to customer promises. A filled map is not permission to automate a step or to skip a person who currently holds the work together. Keep consequential actions with the named human owner.

## Edition notes

Version 1.2 deepens the original diagnostic for operator use: a real-instance map, a friction register, stop rules, a review record and a four-case test before live use. Provider-neutral Markdown instructions; no installation or platform compatibility is implied. Runtime behaviour has not been verified across AI providers. Free to use, adapt, and share with credit to Kramaniti Kosh (Creative Commons Attribution 4.0 International, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/). After the stuck point is named, [Pick the one problem to fix before you build](/constraint-pick-sheet/) and [Write clear instructions for an AI assistant](/agent-brief-template/) are the usual next templates. The live sign-off before changing the process is covered by [Get sign-off before anything important goes out](/human-review-gate/).
