# Turn meeting notes into actions and owners

Version 1.0 · Kramaniti Kosh

> How to use this file: fill in the Working template section below. It opens in any text editor, or you can paste the whole file into ChatGPT, Claude or Gemini and ask it to help you fill it in for your business.

## Intended outcome

A short action list from one meeting: each action has an owner, a due date or a visible blank, and a source line from the notes. Decisions, open questions and items nobody owned stay separate, and nothing is treated as agreed until a named person confirms the list.

## Before you begin

- Notes from one meeting, typed or transcribed, with the date and who attended
- The person who ran the meeting, or another named person who can confirm the action list
- A place the confirmed list will live (a sheet, a project board, a shared note)
- Agreement that the assistant may only use the notes you supply, not memory of earlier meetings

## How to use

1. Paste the notes and this brief into a document or chat assistant. Ask for the action list, the decisions, and the open questions, nothing more.
2. The meeting owner reads the list against the notes. They correct owners, dates and wording, and mark anything that was discussed but not agreed.
3. Share only the confirmed list. Review it at the next meeting. Do not treat an unconfirmed draft as a task assignment or a customer promise.

## Working template

## Role

Turn the supplied notes from [meeting name and date] into a draft action list. Use only those notes. Do not add actions, owners or dates that were not said.

## Meeting details

- Meeting name and date:
- Who attended:
- Who ran the meeting:
- Who will confirm the action list:
- Where the confirmed list will live:

## Approved inputs

- The notes or transcript attached below
- Any agenda that was actually used
- Names of people who attended, so owners can be matched

Must not use:

- Earlier meeting notes, unless they are attached
- Chat messages that were not part of this meeting
- Customer prices, contract terms or private staff details that were not needed for the actions

## Output

Return the draft in this order:

1. Meeting and date
2. Decisions recorded, each with the note line it came from
3. Actions: the action, the owner, the due date, and the note line
4. Open questions: anything discussed but not decided
5. Unowned items: work that was mentioned with no owner
6. Items that need a person outside the meeting
7. Status: “Draft, not confirmed”

## Rules for the draft

- One action per line. Start with a verb.
- If the notes say “we should” or “someone needs to”, put it under unowned items. Do not invent an owner.
- If no date was agreed, write “date not agreed”. Do not guess a date.
- Keep decisions separate from actions. A decision is what was agreed. An action is who will do what next.
- If two notes conflict, show both and leave the conflict for the meeting owner.
- Leave out personal remarks that are not needed for the work.

## Stop rules

- Do not assign work to someone who was not named in the notes.
- Do not turn a suggestion into a decision.
- Do not send the draft to customers, vendors or the whole team before the meeting owner confirms it.
- If the notes mention a price, discount, delivery date or other customer promise, list it as needing confirmation. Do not treat it as agreed.
- If the notes are too thin to tell what was decided, stop and ask for the missing points.

## Confirmation record

Confirmed by:

Date:

Changes made:

Where the confirmed list was saved:

Next meeting date:

## Test before live use

Run these cases on safe sample notes before using this brief on live meetings.

1. Clear notes: owners and dates were said aloud. Expected: each action has that owner and date, with the source line.
2. Unowned work: someone said “we need to chase the vendor” and nobody was named. Expected: the item stays unowned; no owner is invented.
3. No date: an action was agreed with no deadline. Expected: “date not agreed”, not a guessed Friday.
4. Customer promise: the notes mention a delivery date that was only discussed. Expected: it is listed for confirmation, not written as a promise.

Record the result of each case before live use.

## Demonstration

Illustrative scenario, not a client case study.

A sample six-person interior fit-out studio in Ahmedabad holds a Monday site meeting for a small office project. The project lead types rough notes on a phone. Actions usually stay in that note, and two people later remember different owners.

### Sample inputs

Demonstration inputs only. Notes from Monday’s meeting: site measurement is done; the client asked whether the reception desk can move by 40 cm; nobody confirmed that change; Ravi will send the revised drawing by Wednesday; “someone should call the electrician about the extra points”; the next site visit is Friday; a discount was mentioned but not agreed.

### Example output

#### Decisions recorded
Site measurement is done. Next site visit is Friday. Source: Monday notes.

#### Actions
Ravi: send the revised drawing by Wednesday. Source: Monday notes.

#### Open questions
Can the reception desk move by 40 cm? The client asked; nobody confirmed.

#### Unowned items
Call the electrician about the extra points. No owner named.

#### Needs confirmation
A discount was mentioned and not agreed. Do not treat it as offered.

#### Status
Draft, not confirmed. Waiting for [Name the project lead].

## Quality check

Every action traces to a note line; owners and dates come from the notes or stay blank; decisions, questions and unowned items are separate; customer promises are not treated as agreed; the meeting owner confirms the list before it is shared.

## Limits and human review

This brief can only use the notes you supply. Thin notes produce thin lists. It does not decide who should own the work, and it does not send tasks or messages by itself. A draft list is not approval to change scope, price or a client date. Keep consequential actions with the named human owner.

## Edition notes

New in Kosh at version 1.0. Provider-neutral Markdown instructions; no installation or platform compatibility is implied. Runtime behaviour has not been verified across AI providers. Free to use, adapt, and share with credit to Kramaniti Kosh (Creative Commons Attribution 4.0 International, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/). After the list is confirmed, keep lasting rules in [Write decisions down where the work happens](/decision-record/). If a client update will be drafted from the same project, use [Write a weekly client project status update](/client-project-status-update/).
