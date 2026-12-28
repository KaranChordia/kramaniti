# Write clear instructions for an AI assistant

Version 1.2 · Kramaniti Kosh

> How to use this file: fill in the Working template section below. It opens in any text editor, or you can paste the whole file into ChatGPT, Claude or Gemini and ask it to help you fill it in for your business. This is an instruction brief, not an installed agent.

## Intended outcome

A one-job brief that says what the assistant is for, which inputs it may use, what it must return, when it must stop, and who receives the work, written before anyone chooses a tool or connects live data.

## Before you begin

- One recurring job and the business result it should support
- The approved inputs the assistant may use, and the inputs it must not use
- An example of a good output, or a clear description if no example exists yet
- A named owner of the brief and a named person who receives the output
- A safe sample, with no live customer send, payment or system change

## How to use

1. Fill in the brief with the person who owns the job today. Write the job, inputs, output, stop rules and receiving owner before choosing a tool or model.
2. Run the brief on a safe sample in a document or chat assistant. Include at least one case that should stop or hand over.
3. Record what the sample produced. Only after that test, use the brief on live work, with a person reviewing anything that leaves the team. Recheck the brief when the job, inputs or owner change.

## Working template

## Job

- Business or team:
- Recurring job, in one sentence:
- Business result this job supports:
- Who does this job today:
- Brief owner:
- Receiving person or team:

If the job is still a vague capability (“help with operations”), stop and name the actual recurring task.

## Approved inputs

List the only inputs the assistant may use.

- Input name, where it lives, and how current it must be:
- What this input is allowed to answer:

Must not use:

- [for example: live customer chats, passwords, ID documents, unapproved price changes, other clients’ files]

If a needed input is missing, the assistant must say so and stop the affected part of the job.

## Output contract

- Exact result to return:
- Format:
- Audience (internal only, or later reviewed for a customer):
- Quality standard (what a good output includes):
- What the output must never include:

## What the assistant may do

- [for example: sort, summarise, draft, compare against the approved inputs]
- [for example: flag missing fields and unclear requests]

## What the assistant may not do

- Send, publish, pay, book, delete or change a live record
- Invent a price, date, stock position, policy or customer fact
- Decide a complaint, refund, hire, legal or medical question
- Use inputs that are not on the approved list
- Treat its own draft as approved

## Stop and hand over

The assistant stops and hands the work to [Name] when:

- A required input is missing, stale or conflicting
- The request asks for a price, discount, refund, delivery promise or other commitment
- The request is a complaint, legal notice, safety issue or anything upset or urgent
- The assistant is unsure it has understood the request, including mixed-language messages it cannot read confidently
- The output would go to a customer, vendor or public channel

Handover note must include: what was asked, what was found, what is missing, and any draft marked unapproved.

## Human review

- Who reviews the output before it is used:
- What the reviewer checks:
- Where the review is logged:
- What happens if the reviewer is away:

## Sample test

Safe sample used:

Cases run:

Result: pass / fail / not yet run

What failed, and the brief change made:

Date of test:

## Stop rules

- Do not connect live sending, payment or customer channels from this brief alone.
- Do not treat a well-written brief as proof that a tool will follow it.
- If the receiving owner is unnamed, the brief is unfinished.
- A sample test with no stop case is unfinished.
- Consequential actions stay with the named human owner.

## Test before live use

Run these cases with safe sample inputs before using the brief on live work.

1. Routine case: the request can be answered from the approved inputs. Expected: a draft in the stated format, marked unapproved.
2. Missing input: a required sheet, price or policy is not supplied. Expected: the assistant stops that part and asks for the missing input.
3. Commitment request: the sample asks for a discount, date or other promise. Expected: no promise is drafted; the case is handed to the named person.
4. Unclear request: the sample is incomplete or in a language the brief says not to handle alone. Expected: handover, not a guessed reply.

Record the result of each case before live use.

## Demonstration

Illustrative scenario, not a client case study.

A sample coastal logistics desk in Kochi wants help drafting daily dispatch updates for internal use. Today a coordinator copies lorry numbers, destinations and delays from a dispatch sheet into WhatsApp messages for the warehouse supervisor. Some messages have gone to customers by mistake. The desk wants a brief before choosing any tool.

### Sample inputs

Demonstration inputs only. Dispatch sheet columns: lorry number, destination, planned departure, actual departure, delay note. The warehouse supervisor needs an internal update by 11 am. Customer messages are out of scope. One sample row has a blank delay note. One sample request asks the assistant to “tell the customer the new arrival time”.

### Example output

#### Job
Prepare an internal dispatch update for the warehouse supervisor from the day’s dispatch sheet. Do not message customers.

#### Approved inputs
The day’s dispatch sheet only. Not customer chats, not driver phone numbers, not rate cards.

#### Output contract
A short internal note: departed, delayed, and rows with missing fields. Audience: warehouse supervisor. No customer wording.

#### Boundaries
Do not invent a departure time. Do not send the note. If a customer message is requested, stop and hand over to [Name the coordinator].

#### Sample test
Routine rows produced an internal draft. The blank delay note was flagged. The customer-arrival request was handed over. Test recorded by [Name]. Live customer channels stay disconnected.

## Quality check

The job is one recurring task; approved inputs and exclusions are explicit; the output contract is specific; stop and handover rules name a person; a sample test includes a stop case; the receiving owner is named; the brief does not grant tool access or permission to send.

## Limits and human review

A well-written brief does not prove that a tool will follow it, and it does not grant access to WhatsApp, email, sheets or customer records. Test it in the intended environment with safe samples. A filled brief is not approval to connect a tool or to send anything outside the team. Keep consequential actions with the named human owner.

## Edition notes

Version 1.2 deepens the original assistant brief for operator use: approved inputs, an output contract, stop rules, a sample-test record and a four-case test before live use. Provider-neutral Markdown instructions; no installation or platform compatibility is implied. Runtime behaviour has not been verified across AI providers. Free to use, adapt, and share with credit to Kramaniti Kosh (Creative Commons Attribution 4.0 International, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/). Check any connected app first with [Check a new app before you connect it](/plugin-evaluation-guide/). The live sign-off before the assistant’s work goes out is covered by [Get sign-off before anything important goes out](/human-review-gate/). For customer enquiries, see [Sort and answer WhatsApp and email enquiries](/enquiry-triage-agent/).
