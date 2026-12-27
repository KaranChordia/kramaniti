# Check AI-extracted data before it reaches your records

Version 1.0 · Kramaniti Kosh

> How to use this file: fill in the Working template for one type of document your team receives regularly. Use your approved AI tool to prepare a draft table, then have a person check each required value against the original before it enters a business record. No connection to a live system is needed to use this checklist.

## Intended outcome

A reviewed set of records that can be traced back to the exact original document, with missing, conflicting or incorrect values held for a person to resolve. A neat spreadsheet is not enough: the team needs to know whether the numbers, dates and line items actually came from the right places.

## Before you begin

- One document type, such as a supplier invoice, delivery note, service order or stock statement.
- A small batch of fictional or approved, appropriately anonymised documents, including a multi-page or hard-to-read example.
- The fields the receiving register needs, including their meaning, units and format.
- A permitted extraction tool or manual transcription method; a separate staging sheet with no live accounting, stock or payment connection.
- A named checker who can open the original documents, and a person authorised to decide whether reviewed data enters the register.

Do not upload a document to an AI service simply because the service can read it. First establish that the tool and data are approved for this purpose.

## How to use

1. Decide what the receiving register needs before extraction. For each field, write what it means and whether an absent value blocks the record.
2. Give every original a stable reference. Record the pages received, version and expected page count if known. Keep the original unchanged.
3. Ask the tool to extract only the required fields, leaving absent or unreadable values blank. Keep the printed value and the source location alongside any normalised value. Require a source for each row of a table.
4. A checker opens the original, verifies each required field and counts table rows independently. Recalculate applicable totals from the original figures and check duplicates against the approved receiving register. A confidence score helps prioritise attention; it never replaces checking.
5. Keep unverified records in the staging sheet. Correct the draft visibly, rather than overwriting the source. If pages are missing, figures disagree or a duplicate is unresolved, hold the whole affected record.
6. The authorised owner approves a specific reviewed version for one named destination or returns it for correction. Moving reviewed data into the live register is a separate human-controlled action.

## Working template

### 1. Name the intake

Business or team:

Document type:

What arrives, from whom and in which format:

What the receiving record is used for:

Approved input location and permitted extraction method:

What must not be shared with the extraction tool:

Staging location (not a connected live register):

Checker:

Decision owner and backup:

Destination register and permitted next action:

How we will reference the original and its version:

### 2. Define the fields before reading

Replace the example field names below. Copy as many rows as needed. A required field may be present but unreadable; that is different from an absent optional value.

| Field | Meaning and source to look for | Format/unit | If missing or unclear | Checker |
| --- | --- | --- | --- | --- |
| [Document reference] | [Exact identifier as printed; not a similar reference] | Text, preserve leading zeros | Hold | [Name] |
| [Document date] | [Which date, not due date or received date] | [Agreed format; keep raw text] | Hold | [Name] |
| [Party / item reference] | [Which party or item] | [Identifier or exact text] | Hold | [Name] |
| [Quantity / value] | [Which table column and currency/unit] | [Unit, currency, precision] | Hold | [Name] |
| [Optional note] | [What to read, if printed] | Text | Blank, mark not stated | [Name] |

Define the row structure, if any (for example item reference, quantity, unit, unit price and line amount):

How to distinguish one row from the next and carry column headers across page breaks:

Which fields are critical to downstream decisions:

Any agreed normalisation rules (date convention, currency, unit conversions, rounding):

If no unambiguous normalisation rule applies, preserve the printed value and mark the normalised field unresolved. Do not infer a currency, date convention or unit from appearance alone.

### 3. Record the document and extraction draft

Copy this block for each original.

- Original file reference and version:
- Source document identifier, if readable:
- Received pages and evidence of expected page count:
- Extraction tool/version or manual method:
- Extraction date/run reference:
- Draft output version:
- Extraction outcome: complete / partial / unreadable / unknown
- Did the tool report a missing page, error, truncation or conflicting values?
- Data shown to the tool matched the approved boundary: yes / no / unknown

For every required scalar field and each table cell bearing a critical value, retain the following. Record a stable page/region (such as page 2, items table, row 3, quantity column); if a tool supplies a page-area reference, keep it too.

| Field or row/cell ID | Printed text | Draft normalised value | Source page/region | Tool confidence, if supplied | Checker outcome and corrected value |
| --- | --- | --- | --- | --- | --- |
| [Field] | [Exact text or blank] | [Value or blank] | [Reference] | [Reported value / not supplied] | [Pending] |
| [Field] | | | | | |
| [Row/cell] | | | | | |

Use these checker outcomes:

- **Verified:** the source supports the exact value and any normalisation.
- **Corrected:** a person found and fixed a draft error; record the original draft, corrected value and source.
- **Not stated:** the value does not appear in the supplied original. Do not create it.
- **Unreadable or conflicting:** cannot safely establish the value. Hold if required.
- **Not yet checked:** the result is still a draft.

A derived number belongs in a separate calculated field with its formula and source inputs. Never label a calculated number as something printed on the page.

### 4. Check completeness and consistency

Fill in the checks that apply. Mark non-applicable checks with a reason, never by leaving them silently unchecked.

| Check | Evidence and result (pass / hold / not applicable) |
| --- | --- |
| Every page accounted for; page-version matches original | |
| Every required field and critical table cell checked against original | |
| Item or record count independently reconciled, including continuation pages | |
| Quantities, currency, and units match the correct columns | |
| Applicable arithmetic independently recalculated from verified rows; printed subtotal/total reconciled | |
| Duplicate check against approved receiving register; matched document identity/version if any | |
| No inferred or unresolved required values enter the reviewed table | |
| Every correction preserved in a correction or exception log | |

For duplicate checks, agree a document identity rule appropriate to your workflow (for example supplier reference plus document number). A matching amount alone is not proof of a duplicate; a repeated document identifier may be a correction or revised issue. Do not merge or discard records automatically.

If the original itself contains inconsistent amounts or conflicting versions, hold the record and ask the authorised owner to resolve it. Do not change the original or make it balance by inventing a missing value.

### 5. Decide what can move forward

- Original reference and reviewed output version:
- Required fields: [total] / verified or corrected and rechecked: [count] / unresolved: [count]
- Table rows: expected [count or unknown] / extracted [count] / verified [count]
- Exceptions and their owners:
- Any unresolved duplicate, incomplete page set or calculation mismatch:
- Checker and date:
- Decision owner and date:
- Decision: approve this reviewed version for the named register / hold for correction / reject
- Reason and evidence:
- Named next owner and exactly what may happen next:
- Where the evidence and decision will be retained:

Only release the reviewed version if all required checks pass and the decision owner approves the destination. Mark a corrected value as verified only after it is checked again against the source. An approval to prepare data does not approve a payment, filing, customer message or deletion.

### 6. Keep a small correction log

| Document and draft version | What went wrong | Correction or missing evidence | Who resolves it | Recheck due | Status |
| --- | --- | --- | --- | --- | --- |
| [Reference] | [Wrong column / row missing / ambiguous date / duplicate / other] | | | | |

Review repeat errors to improve field definitions, scan quality or intake instructions. Keep an example of each recurring failure in a safe test set; retest any change on that failure before applying it to real work.

## Demonstration

This is an illustrative scenario, not a client case study or a measured result. All documents, names, identifiers, values and review outcomes below are fictional paper examples. No tool was connected to a live register, and no extraction accuracy was measured.

A small Bengaluru packaging supplier receives PDF supplier invoices from several vendors. Its accounts assistant wants to turn the documents into a staging spreadsheet for review, without letting an AI tool post to its accounts or move money.

### Sample inputs

Two invoices from a fictional vendor, Northline Supply.

- Document A, INV-017, one page: date printed as 24 Dec 2026; INR; one line, 4 cartons at ₹250 each, line amount ₹1,000; printed subtotal ₹1,000, printed tax ₹180, printed total ₹1,180. No duplicate exists in the demonstration register.
- Document B, INV-018, pages 1 and 2 of 2: date printed as 25 Dec 2026; INR. Page 1 contains 3 rolls at ₹400, line amount ₹1,200. Page 2 continues the table: 2 packs at ₹300, line amount ₹600; printed subtotal ₹1,800, printed tax ₹324 and printed total ₹2,124. The fictional extraction draft returns only the first line while correctly reading the header and printed total. The omitted row is not reported as an error by the tool.

Required fields in this example: vendor, invoice number, invoice date, currency, every item row and amount, subtotal, tax and total. The checker opens both originals. Bank details are not needed or extracted. These sample tax amounts are supplied fictional invoice figures, not tax advice or an example of how to decide a tax rate.

### Example output

#### Reviewed draft excerpts

| Document and field | Source and printed value | Extracted draft | Checker result |
| --- | --- | --- | --- |
| A, invoice number | Page 1, header: INV-017 | INV-017 | Verified |
| A, date | Page 1, header: 24 Dec 2026 | 2026-12-24 | Verified normalisation |
| A, item line | Page 1, items row 1: 4 × ₹250 = ₹1,000 | 4 / 250 / INR 1000 | Verified |
| A, total | Page 1, total: ₹1,180 | INR 1180 | Verified |
| B, item line 1 | Page 1, items row 1: 3 × ₹400 = ₹1,200 | 3 / 400 / INR 1200 | Verified |
| B, item line 2 | Page 2, continued table row 2: 2 × ₹300 = ₹600 | Missing | Not yet checked in draft; record exception |
| B, total | Page 2, total: ₹2,124 | INR 2124 | Printed total verified; draft NOT complete |

The partial excerpt shows how the review works; the fictional checker also checks the remaining required fields for A and B before recording the document decisions.

#### Completeness and arithmetic

| Document | Expected rows / draft rows / verified draft rows | Check | Outcome |
| --- | --- | --- | --- |
| A | 1 / 1 / 1 | ₹1,000 + ₹180 = ₹1,180; all required fields checked; identity absent from demo register | Pass for staging review |
| B | 2 / 1 / 1 | Draft rows sum to ₹1,200, not printed subtotal ₹1,800; difference ₹600. Printed subtotal plus printed tax equals the printed total, but this does not prove the draft rows are complete. | Hold |

#### Correction and decision record

Document A: [Illustrative decision] the fictional accounts owner approves this reviewed staging row for a manual register-entry step. No actual data entry has happened.

Document B: [Recommendation] hold the entire record and add the missing page 2 item as a visible correction to a new draft version. A checker must confirm all fields and both rows again: ₹1,200 + ₹600 = ₹1,800; ₹1,800 + ₹324 = ₹2,124. Recheck document identity against the receiving register before the actual owner decides. The corrected arithmetic is a paper check only; approval remains pending. Do not post either additional data or payment from this example.

Log: INV-018 / draft v1, continuation row missing, source page 2, correction owner [accounts assistant], recheck owner [accounts checker], status open.

## Quality check

- Pass only if the original, version and page coverage are traceable; the reviewer can open the exact source for every required value.
- Every required field and critical table cell is verified or corrected and rechecked; optional missing values remain marked not stated.
- Table row counts are reconciled independently with the original. Applicable arithmetic and duplicate checks must pass; missing or conflicting source evidence prevents release.
- Reported confidence, valid JSON or clean formatting is not treated as proof of correctness.
- Original drafts and corrections are retained where authorised, with a named reviewer and owner; approved data is visibly separated from held data.
- Only the exact reviewed version can move to the named destination, and only after the owner records approval. No submission, payment or external communication is triggered by this template.

## Limits and human review

This checklist helps review data transcribed or extracted from documents. It does not authenticate a document, prove its sender or contents are genuine, determine whether an invoice is payable or establish legal, accounting or tax treatment. Ask the appropriate person or adviser to resolve such questions. An approved transcription is not approval of the underlying transaction.

The template is intended for small, human-reviewed batches; do not infer that an untested extraction tool can safely process larger batches unattended. Use permitted tools and retain only necessary information according to your approved policy.

## Edition notes

New in Kosh at version 1.0. Provider-neutral Markdown instructions; no installation, tool access or platform compatibility is implied. Runtime behaviour has not been verified across AI providers. The demonstration is a manually reasoned illustration, not live tool testing. Reuse terms have not yet been published.
