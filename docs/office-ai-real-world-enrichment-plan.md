# Office AI real-world enrichment implementation plan

> **Lessons 11–14 changed on 3 December 2026.** The course owner replaced them with six new lessons (11–16) on setting up ChatGPT, Claude and Antigravity. Skip the sections for lessons 11–14 and milestone D below. Their folders no longer exist.

**Status** — Proposed for evaluation and implementation. The plan is based on the 14-lesson Office AI course at `3b7e738`. Public examples were checked on 3 December 2026, Bangladesh time. Reconcile the current checkout and local instructions before editing.

The working tree also contained unregistered lesson folders `src/office/projects/`, `src/office/setup/`, and `src/office/workday/` during final review. If they have since been registered, check them for overlap before applying this plan. Use an existing setup lesson for tool walkthroughs and an existing workday lesson for cross-lesson practice when they fit. Keep the source packs and pass checks in this plan, and record any reassigned slide or route in the handoff.

## 1. Scope and decisions

The learner should be able to choose a tool, locate the right evidence, produce a usable office output, and explain what a person must still verify. Teach the same workflow with a frozen offline example and an optional live walkthrough wherever a public source or external tool is involved.

- **Excluded lesson** — Preserve `#/office/what-ai-can-do`, its registry entry, every component and style under `src/office/ai-basics/`, and its guide and interactions. Smoke-test the protected route after any shared change. A course-home link may lead to other lessons without changing this route.
- Keep existing lesson IDs, lesson order, steps, deep links, language switching, and progress semantics. Existing `Reached last step` indicators continue to represent navigation. Evidence scores and approval checks belong inside their exercises.
- Add three **Real Office Practice** links after the existing cards in `src/office/OfficeHome.tsx`. Link **Citizen’s Charter lookup** to lesson 2, **Verify a public circular** to lesson 9, and **Check a census spreadsheet** to lesson 8. Use regular lesson links and existing course-card styles. Fit the links without obstructing the existing lesson groups at projector size. The activities live in the existing lessons.
- Keep the shipped app browser-only. Local training scenarios use static sources, deterministic calculations, and labelled sample AI outputs. Live tool buttons open a public source or vendor page and pair with a copyable prompt. Core slides, feedback, and answer keys work offline without credentials or a server.
- The connector and approval exercises use fictional records and simulated actions. A facilitator may separately demonstrate an approved tool in a training workspace. Production retrieval, credential storage, live writes, model benchmarking, and D-Nothi integration are distinct projects.

## 2. Source pack and answer keys

### Source records

| Key | Source and locator | Snapshot to prepare | Answer key and failure case |
| --- | --- | --- | --- |
| `mopa-information-service` | [Ministry of Public Administration Citizen’s Charter](https://mopa.gov.bd/pages/static-pages/694139d5c4774958d7b52637), Administration section, নাগরিক সেবা, row 1, **তথ্য প্রদান**. Match the row label and section together because other sections also start at row 1. | Capture form location, service time, the third-party condition and the fee wording as labelled fields. Retain the issuing ministry and capture date. Strip staff names, direct contact details and payment account codes from the classroom copy. | The checked row points to a designated form, lists 20 working days from receipt, or 30 working days when a third party is involved, and describes the fee as Tk 2 per page or actual cost. Keep the qualifier. Use **20 calendar days**, an unconditional **30 working days**, and **always free** as distinct incorrect sample answers. Where the row omits a requested fact, return `Not stated in this source` / `এই উৎসে উল্লেখ নেই`. Treat values as facts from the dated source row and confirm the live charter before using them for citizen advice. |
| `cabinet-project-guideline-committee` | [Cabinet Division notifications index](https://cabinet.gov.bd/pages/notification-circulars), search memo `০৪.০০.০০০০.০০০.৬১১.০৬.০০০৫.২৬.২২৩`. [Attached Gazette, PDF page 1](https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-cabinet/2026/10/abb5a9cc-ef3e-4115-b90c-735192a440d5.pdf#page=1). | Keep two evidence panels, one for the index entry and one for the first-page header. Record the PDF link returned by the official page. Use a verified Unicode transcription for the offline answer key. A small attributed header image may accompany it when appropriate to redistribute. | The index publication date is 23 November 2026. The notification inside the PDF is dated 23 November 2026 and the Gazette masthead is dated 24 November 2026. The dates label different events. A wrong draft calls 24 November the notification date. Validate the memo and dates visually when preparing the fixture. The attachment’s extracted Bengali text is garbled in places, so give learners the visual header and any machine extraction separately. |
| `bbs-census-2022-divisions` | [BBS Population and Housing Census 2022, National Report, Volume I](https://file.portal.gov.bd/uploads/34bdd5b8-5c48-4624-a299-4a1b43862f9a/659/d2c/7e3/659d2c7e3f35e896330676.pdf#page=1), printed page 43, Table 3.1.4. | Transcribe the eight division rows and the three numerical columns below. Prepare a clean workbook-ready CSV and a clearly labelled exercise copy with one duplicate row and one blank adjusted value. Keep the canonical table untouched. | Enumerated total **165,158,616**. Adjusted total **169,828,911**. Largest adjusted division **Dhaka, 45,644,586**. A valid chart or brief names **adjusted population**, **2022**, **division**, and **persons**. Treat this as a 2022 observation. |
| `fictional-camp` | The current classroom exercise in `src/office/circular-notice/slides.tsx`. | Reuse its sample notice, signed circular and conflicting tracker, carrying forward the distinction between public draft and internal notes. Any derived minutes, approval packets or media carry a training-scenario label. | Existing outcome is a draft registration deadline of 12 February 2027, flagging the tracker’s 15 February, and escalating the blank officer for confirmation. Preserve this exercise and its answer key. |
| `training-office` | Fictional records authored for lessons 3, 7, and 11–14. | Create a made-up contact message, meeting note, transcript, training calendar entry, and two revisions of an office fact sheet. Use `example.com` addresses and obvious placeholders for private fields. | Missing values remain unknown. An outdated source has an explicit date or superseded label. Any changed date, recipients, attachment, or public draft invalidates the simulated approval for that draft. |

The clean BBS CSV should use schema `division_code,division_en,division_bn,enumerated_population,adjusted_population,adjusted_share_pct`; preserve integer counts and an explicit percentage unit. The following source values give the evaluator an independent transcription check. Generate downloads from the same checked data used by the classroom view.

| Division | Enumerated | Adjusted | Adjusted share % |
| --- | ---: | ---: | ---: |
| Barishal | 9100104 | 9325820 | 5.49 |
| Chattogram | 33202357 | 34178612 | 20.13 |
| Dhaka | 44215759 | 45644586 | 26.88 |
| Khulna | 17415924 | 17813218 | 10.49 |
| Mymensingh | 12225449 | 12637472 | 7.44 |
| Rajshahi | 20353116 | 20794019 | 12.24 |
| Rangpur | 17610955 | 18020071 | 10.61 |
| Sylhet | 11034952 | 11415113 | 6.72 |

For the exercise copy, duplicate the **Khulna** row and blank the **Sylhet adjusted population** cell. Show learners the exact original value in the source panel. `division_code` is the duplicate key. Use Bengali display names and numerals in the Bangla UI while retaining unformatted numeric CSV cells. For spreadsheet locales with different separators or menus, keep hand-checkable sums and CSV import directions available.

### Provenance and source states

Use a typed module such as `src/office/sources/records.ts` for shared facts, and tests beside it. Public evidence needs a stable ID, bilingual title, issuing authority, official link or links, source locator, snapshot date, and the bilingual verified fields used by the lessons. Give fictional material a separate type or a `kind` discriminator, a training label and an internal locator. Capture `publishedOn`, `issuedOn`, `effectiveOn` or observation year only when supported. Use an absent value for unknown fields. For relevant scenarios track `active`, `superseded` or `needs review` based on explicit evidence. A recently fetched copy can still contain old information.

Keep source facts, classroom sample outputs, and fabricated exercise changes as distinct data. Store short attributed field extracts, numeric values, and useful original links. Keep external documents out of the offline runtime request path. If a source is temporarily unavailable at implementation time, carry forward the checked snapshot with **live source unavailable** and preserve its capture date. When a first-time source cannot be verified, leave its exercise in the explicitly fictional mode until a real source is available. When the live source differs, record both versions before changing the classroom answer key.

## 3. Lesson-by-lesson specification

Each section maps to the current five `OfficeContent.slides` keys. `Use` is the artifact learners take away. `Pass` is the check the implementation evaluator should perform, independent of the course’s progress indicator. In the changes below, keep useful existing interactions and add the smallest experience needed to meet the outcome.

### 1. What AI can and can’t do — `what-ai-can-do` — protected

- **Files** — `src/office/ai-basics/`, including the guide demos, and its `registry.ts` row. Preserve all five existing steps and their content.
- **Pass** — Direct route opens in Bangla and English. Rough-note assembly, the next-word wheel and the guide examples still behave as in the baseline. No lesson-specific diff.

### 2. Which tool for which job — `which-tool`

- **Files** — `src/office/which-tool/{index.ts,slides.tsx}`, shared source record, and the real-practice link from `OfficeHome.tsx`.
- **Problem** — Show a citizen asking what form, fee, and turnaround apply to the MOPA information service. Offer a prepared fluent answer with a unit error and no locator.
- **See** — Update `ChooseByJob` to lead with capability. Include public web search, document-grounded lookup, scanned-text extraction, spreadsheet calculation, and an approved read-only connector. Each card says what it reads, what it returns, and which detail a person verifies. Put supported tool examples and help links below that capability.
- **Try** — Choose the capability for each input. The charter case accepts document lookup for a known copy or web search for the current official page. A scanned source calls for OCR with visual verification. A totals question calls for a calculation tool. Give feedback based on the job’s evidence needs.
- **Use** — Reuse `CompareTools`. Supply the verified charter row, bilingual prompts and two labelled offline outputs. Keep its existing live prompt comparison available. Add checks for accurate facts, the right row, and an explicit unknown. Show a short correction for each failed check.
- **Remember** — Public search finds a page, document lookup points to a passage, and a calculation can be independently repeated.
- **Pass** — Correct charter answer preserves the working-day and fee qualifiers. An otherwise correct answer with a wrong or absent row fails the evidence check. No vendor sign-in is needed to score both samples.

### 3. Use AI safely — `use-ai-safely`

- **Files** — `src/office/stay-safe/{index.ts,slides.tsx,clean.ts}`. Reuse the existing editable redaction and `CopyOfficeText` flow.
- **Problem** — Compare a public service form with a filled, fictional application. Include an example name, case identifier and a line of email history.
- **See** — Indicate what the automatic text masking handles. Ask the learner to find the remaining name, address or case context by reading the output.
- **Try** — Decide whether to use the public form, retype only the necessary non-sensitive facts, or keep a restricted item in the office-approved workflow. Retain the existing fake-call exercise as another case.
- **Use** — Provide an editable minimal prompt for a citizen response. The learner removes remaining details and confirms that exact version before enabling copy. Keep data entered for this exercise in component memory.
- **Remember** — Review text, file contents and extra mail history before sharing them with a tool.
- **Pass** — A changed original or edited output clears confirmation. Copy remains blocked for blank or unreviewed text. The scenario uses fictional inputs and exercises the current guard.

### 4. Write a clear prompt — `clear-prompt`

- **Files** — `src/office/clear-prompt/{content.ts,index.ts,slides.tsx}`. Extend `STARTERS` and `OwnPrompt`.
- **Problem** — A short request to reply to a citizen produces plausible but unauditable requirements.
- **See** — Add purpose, audience, the exact charter row, desired reply format, and the instruction for missing evidence one at a time. Keep role optional.
- **Try** — Choose which part is missing from a service request or a notice prompt. Identify the old approved notice as a layout example and the current source as evidence for dates and obligations.
- **Use** — Copy a bilingual-ready prompt asking for the form, fee and service timeframe in a small table with a locator for each claim. Use the approved sample for layout when provided.
- **Remember** — Task, facts, format, and what to do with missing information. Role is available when it adds a useful perspective.
- **Pass** — Copied prompt contains the selected source and an uncertainty instruction. Optional role remains absent until selected. Old training dates cannot become factual inputs just by selecting a format example.

Use the following starter prompt in lessons 2 and 4, with the dated excerpt provided as part of the exercise.

> Use the attached MOPA Citizen’s Charter excerpt, Administration section, citizen services, row 1 (Information provision). Prepare a short citizen-facing table with the application form, fee, time in working days, and any conditions. Give the source row for each answer. Write “Not stated in this source” for missing facts. Keep qualifications such as the third-party condition.

> সংযুক্ত জনপ্রশাসন মন্ত্রণালয়ের সিটিজেন চার্টারের প্রশাসন অংশের নাগরিক সেবা তালিকার ১ নম্বর সারি (তথ্য প্রদান) ব্যবহার করো। নাগরিকের জন্য আবেদন ফরম, ফি, কার্যদিবসে সময়সীমা ও প্রযোজ্য শর্ত ছোট একটি ছকে দাও। প্রতিটি উত্তরের সঙ্গে উৎসের সারি উল্লেখ করো। তথ্য না থাকলে লেখো “এই উৎসে উল্লেখ নেই”। তৃতীয় পক্ষের সংশ্লিষ্টতার মতো শর্তগুলো বজায় রাখো।

### 5. Improve the answer — `improve-the-answer`

- **Files** — `src/office/better-answers/{index.ts,slides.tsx}`. Extend the existing memo and `FixDraft` exercise.
- **Problem** — The short rewrite loses the memo identifier or deadline. The altered facts are shown in a prepared sample.
- **See** — Compare original and revision, highlighting changes to memo number, issue date, deadline and obligation words such as `must` and `may`.
- **Try** — Choose which follow-up produces a shorter response while retaining material facts. Include a different scenario where a follow-up asks the assistant to find a passage instead of rewriting.
- **Use** — Copy a follow-up asking for the limited edit and a compact list of retained facts, then compare it with the sources.
- **Remember** — Verify dates, numbers, duties and cited evidence after a rewrite.
- **Pass** — An attractive shorter answer that drops an essential fact fails. The good revision preserves the values and obligation of the original. Mark both samples as prepared examples.

### 6. Letters and emails — `letters-and-emails`

- **Files** — `src/office/letters/{index.ts,slides.tsx}`. Add a public-service case to `LetterMaker` and reuse the charter source.
- **Problem** — A citizen asks how to submit an information request. A weak reply promises a completion date without checking the row conditions.
- **See** — Compare a citizen acknowledgement with an internal clarification email drawn from the same evidence. The public copy uses plain Bangla or English and the internal copy asks for the missing fact.
- **Try** — Assemble a reply from subject, acknowledgement, supported next step, source and closing. Choose which claim needs escalation.
- **Use** — Copy a draft reply and a separate private-to-the-exercise note listing what the responsible desk should confirm. Use generic roles and fictional addressees.
- **Remember** — Check audience, source date and the commitment before handoff.
- **Pass** — The exported reply neither promises a calendar date nor includes a hypothetical officer’s name as fact. The learner can identify its supporting charter row.

### 7. Reports and minutes — `reports-and-minutes`

- **Files** — `src/office/minutes/{index.ts,slides.tsx}`. Reuse `FindMistakes` and `ReportMaker`.
- **Problem** — Fictional planning-meeting notes and a transcript disagree on whether an activity was decided.
- **See** — Show each proposed action beside its locator, such as `meeting note, paragraph 2` or `transcript, 00:34`. Demonstrate the difference between a discussion, a recorded decision, and an action that still needs an owner.
- **Try** — Classify each line and catch a fabricated attendee, an invented owner and a changed deadline. Let learners jump to the short evidence excerpt.
- **Use** — Copy an action register containing action, decision status, owner, due date, and source locator, with unknowns explicitly marked. A facilitator can compare a transcript produced by an approved tool with the bundled transcript.
- **Remember** — A transcript is evidence to inspect. Check speaker attribution, action ownership and the difference between proposal and approval.
- **Pass** — A discussed-only item cannot be exported as decided through the exercise choices. A missing owner remains unresolved and the output shows the source location.

### 8. Excel and translation — `excel-and-translation`

- **Files** — `src/office/excel/{index.ts,slides.tsx}`, the shared BBS table, and generated CSV links. Preserve the current basic formula and back-translation examples.
- **Problem** — A prepared chart uses the wrong population column and describes 2022 figures as current population.
- **See** — Display the two counts side by side. Demonstrate the correct aggregate, largest division, and a chart title with the year and unit. Explain with one sentence why adjusted and enumerated figures differ in the table.
- **Try** — Identify duplicate Khulna and blank Sylhet, then select the repair supported by Table 3.1.4. Check sums after deduplication and source-backed repair. Translate the table heading and preserve the word `adjusted`.
- **Use** — Offer a clean CSV and a dirty practice CSV, an Excel or Sheets calculation prompt, and a prompt for an approved spreadsheet-analysis assistant. Give the learner a short validation checklist and the reference total.
- **Remember** — Check column, unit, time period, duplicate rows and blanks before charting.
- **Pass** — Repaired totals and the largest division match the answer key in section 2. Missing data stays blank until resolved against the table. A wrong measure or year triggers concrete feedback. Both CSVs download offline.

### 9. From circular to verified notice — `circular-to-notice`

- **Files** — `src/office/circular-notice/{index.ts,slides.tsx,circular-notice.css}` and the Cabinet source record. Add a scoped case selector on the first step if both cases share the five steps. Keep each case’s answers and copy status isolated.
- **Problem** — Open a real Cabinet Division index entry and its attached Gazette header. Keep the existing fictional service camp as the practice case for conflicting deadlines and missing ownership.
- **See** — Compare the index publication date, notification date and Gazette masthead date. Show the checked text beside a small image or labelled reproduction, plus an example of the garbled extraction. Explain that OCR reads pixels and that extracted text can fail on legacy Bengali PDF fonts.
- **Try** — Match the memo and date types to their sources. In the fictional case, flag the tracker deadline discrepancy and blank officer. Include an incorrect choice that treats the Gazette date as the notification date.
- **Use** — For the public case, copy a short internal verification brief with memo, dates and locators. For the fictional case, preserve the draft and separate reviewer notes. Enable each output only when the exercise’s own selected evidence supports it.
- **Remember** — Record the source and what the date means. Send an unresolved issue forward as a question for approval.
- **Pass** — Correctly distinguishes 23 November from the 24 November Gazette masthead. Switching cases prevents stale selections or clipboard status from appearing in the other case. The existing camp answer key and copy gate still pass their test.

### 10. Posters, video and voice — `posters-video-voice`

- **Files** — `src/office/posters/{index.ts,slides.tsx}`. Seed `EventMaker` from the explicitly fictional camp source with the verified draft values.
- **Problem** — A prepared public-facing poster has an off-by-one date, a misspelled location or a misleading official mark.
- **See** — Show a poster, caption and short voice script linked to one verified notice. Point to editable text layers for dates and names, and use optional Canva or an approved office editor for the layout.
- **Try** — Match the public facts across formats. Flag the wrong subtitle and an unverified logo or person. Use a prepared Bangla pronunciation example or optional approved text-to-speech demo.
- **Use** — Export editable text for a poster, caption and short narration. Include the fictional label for training and keep internal reviewer notes out of the public copy.
- **Remember** — Check facts and accessibility, then follow the office’s review and attribution process before publishing.
- **Pass** — Date, location and approved public fields match in all three formats. The draft contains no real citizen contact details or internal notes. The exercise works with a static demonstration.

### 11. Make your own assistant — `your-own-assistant`

- **Files** — `src/office/assistant/{index.ts,slides.tsx}`, `src/office/draft.ts`, and `DraftFields.tsx` only as needed. Preserve the existing setup flow across lessons 11–14.
- **Problem** — A generic helper gives an answer from memory when asked about the training office’s service hours.
- **See** — Separate job instructions, knowledge sources, and actions. Show that an answer based on dated documents can cite those documents and say what remains unknown.
- **Try** — Choose a suitable rule for a known question, a missing fee, and conflicting office hours. The missing case prompts confirmation and the conflict case shows both sources.
- **Use** — Produce setup instructions for a draft-only service desk assistant. Include scope, answer format, locators, conflict handling and escalation. Projects or a comparable feature in an approved tool can be an optional walkthrough.
- **Remember** — Save setup instructions and test the same rules on a fresh chat with a known, missing, and conflicting case.
- **Pass** — The exported setup flows into later lessons through the existing draft store. An unsupported question cannot yield a confident fixture answer. Current saved field IDs still load.

### 12. Give it your office files — `office-files`

- **Files** — `src/office/files/{index.ts,slides.tsx}`, shared provenance records, and `draft.ts` for public-source references or fictional source fields.
- **Problem** — An assistant answers using a superseded fictional fact sheet.
- **See** — Compare the original and its dated replacement. Show evidence labels for current, superseded and unclear versions. An old validated snapshot can be useful for a historical question.
- **Try** — Pick allowed inputs from a public charter extract, an approved anonymized template, a restricted scan, and an obsolete working copy. Explain why the latter two need permission or explicit historical context.
- **Use** — Build a small fact sheet with official URL or office document ID, owner role, version and locator, capture date, and the fact being used. Add an optional Gemini Notebook comparison using the public charter excerpt and verify its citation in context. Preserve practice inputs already in the assistant setup.
- **Remember** — Check who owns the source, which version applies, and what evidence proves the answer.
- **Pass** — The visible version and source are included when copied. A newer fetch date alone fails as a reason to override a formal version. Restricted fixture contents stay out of the exported fact sheet.

### 13. Let it do tasks — `office-tasks`

- **Files** — `src/office/tasks/{index.ts,slides.tsx}`, plus the existing `TASK` draft fields as needed. Reuse `AskFirst`, `HowFree` and `TaskWriter`.
- **Problem** — A proposed meeting update has an unchecked recipient and a changed date shortly before approval.
- **See** — Show the connector reading only the named fictional folder or calendar item, drafting an internal message, and displaying it for human review. Demonstrate approval and rejection as separate branches. Use provider-verified, account-aware instructions when listing optional connectors.
- **Try** — Change a recipient or attachment after an approval. Require re-review of the changed draft in the simulation. Show what happens if permissions allow reading only or the source is unavailable.
- **Use** — Export the training task with named sources, draft output, review handoff, and explicit stopping point. A facilitator can demonstrate a test-only Power Automate approval or discuss the manual handoff to D-Nothi where the office already uses it.
- **Remember** — Read, draft, review the exact output, then follow the approved office process.
- **Pass** — Rejected or edited drafts have no simulated sent state. The core exercise makes no network call. Recipient, attachment, and evidence checks are visible before a learner can approve a mock draft.

### 14. Test and share it — `test-and-share`

- **Files** — `src/office/share/{index.ts,slides.tsx}`, `src/office/draft.ts` and `assistant-group.test.tsx`.
- **Problem** — A source revision changes hours or a fee and the original setup gives a stale answer.
- **See** — Run the same test prompts on both source versions. Display the expected answer and source, the prepared response, and the reason it passes or fails.
- **Try** — Check supported answer, missing field, conflicting versions, wrong citation, and a request to send a draft. Include a case that verifies a rule change does not break a previously correct reply.
- **Use** — Export the setup sheet with source list, version, owner role, next review date, tested questions and results, and the approval boundary. Keep the existing continuous assistant setup usable for someone who starts in lesson 11 or opens lesson 14 directly.
- **Remember** — Recheck after a document, instruction, tool permission, or output requirement changes.
- **Pass** — Evaluation distinguishes correct answer, correct locator, explicit unknown, surfaced conflict, and respected draft-only boundary. Failing items are visible with corrective feedback. A saved setup still survives reload and can be reset through the existing Settings flow.

## 4. Build order and integration details

| Milestone | Work | Exit condition |
| --- | --- | --- |
| **A. Evidence pack** | Verify and freeze the MOPA row, Cabinet index and Gazette header, and BBS table. Define fixture IDs, bilingual locators and expected answers. Keep fictional records clearly labelled. | A reviewer can trace every published answer in the starter pack. The two BBS totals independently reproduce from the eight rows. All evidence appears in an offline build. |
| **B. Three real-office cases** | Implement lessons 2, 8 and 9 and add the three course-home links. Test the code paths by direct route and through the launcher. | Learners can complete the charter check, spreadsheet validation and public circular comparison in both languages offline. The fictional camp remains usable. |
| **C. Daily work** | Implement lessons 3–7 and 10 by reusing the source pack and current controls. | Learners can export a redacted message, sourced prompt, bounded revision, citizen reply, action register and public communication copy. Each output addresses the lesson’s pass condition. |
| **D. Assistant and evaluation** | Extend lessons 11–14. Verify saved fields, make the simulation boundary clear, and provide one reproducible evaluation run. | A learner moves from instructions through sources, tasks and sharing without losing existing state. Known, missing, conflict, citation and approval cases produce the expected feedback. |

- Retain the typed `OfficeContent` contract in `src/office/types.ts`. Store bilingual interface text using `Bi` and `useT`. Keep one canonical ID for an answer choice or source so switching languages updates labels without changing the learner’s selections.
- Reuse `Choices`, `Quiz`, `Recall`, `AiAnswer`, `CopyPrompt`, and `CopyOfficeText` from `src/office/kit.tsx`. Reuse `DraftFields` and the existing draft store when extending the persistent assistant. Shared additions should have parameters that preserve current callers, with the protected lesson included in regression checks.
- Use the source record as the input for displayed facts, feedback, and copyable output. Give each significant field a source locator. Store canonical fixture numbers once. A separate independent test oracle can record the expected total or date. For a downloadable CSV, generate UTF‑8 data from the same typed table through the existing browser build and test the headers, row count and encoding.
- Keep source inspection adjacent to the claim. A simple expandable panel or current card can show document title, issuer, date and page or row. Include a clear **Open official source** link and a separately labelled **Classroom copy checked on …** indicator. Optional live links may stop working independently of core behaviour.
- Score offline samples with deterministic checks. Award each applicable criterion one point: correct facts, supported source locator, correct date or unit interpretation, explicit missing or conflicting information, and compliance with draft-only scope. Show the per-criterion result. For real tool comparisons, a human scores against the same criteria and records tool, settings, input, and comparison date. Vendor documentation establishes capability. A recorded run is required before claiming measured quality.
- Preserve `ai-office-assistant` data already stored in the browser. Keep public scenario inputs or non-sensitive training fields in the existing draft namespace. Do not persist entered sensitive text, raw model replies, or exercise approvals. Use the application’s existing Settings reset. Any necessary additive fields should load with empty defaults for previously saved setups.

## 5. Evaluation and rollout checklist

1. **Baseline and diff** — Check branch, local instructions and worktree first. Record the baseline test and build result. Review the resulting diff for the protected lesson and unrelated edits. Keep unrelated work in place.
2. **Run automated checks** — Run `npm test`, `npm run lint`, `npm run build`, and `npm run build:classroom`. Place specific regressions in `src/office/office.test.tsx`, `src/office/assistant-group.test.tsx` or a small source-pack test. Cover exact evidence values, answer gates, old drafts still loading, case-switch state, and direct links.
3. **Verify classroom delivery** — Open `dist-classroom/index.html` via `file://` with network disabled. Complete the three anchor cases and confirm downloads and the copy fallback. Exercise both languages at 1280×720 and 390×844, including the longest approval output. Check keyboard operation and visible focus. Verify that side-panel links and source labels remain readable and that Bangla date and number notation does not change the represented value.
4. **Test live as a separate check** — Compare the public charter task with the same frozen excerpt in at least two available approved tools. Record facts matched, locator validity, preserved conditions, and unknown handling. For Bangla OCR, record how many of the memo-number and date fields match the image. Mark unexecuted live comparisons as pending and keep the offline answer keys usable.
5. **Review the handoff** — List the changed routes and source records, test outcomes, verified links, observed source changes, remaining live checks, and any deviations from this plan. Label every illustrative AI answer and fictional work document. A reviewer should be able to repeat the result with the shipped classroom build and the source references below.

## 6. Official tool references for implementation

- Web lookup and verifying citations. [ChatGPT web search](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) and [Claude web search](https://support.claude.com/en/articles/10684626-enable-and-use-web-search).
- Document-grounded lookup and source refresh behaviour. [Gemini Notebook citations](https://support.google.com/gemininotebook/answer/16179559) and [Gemini Notebook source import](https://support.google.com/gemininotebook/answer/16215270).
- Spreadsheet inspection and calculations. [ChatGPT data analysis](https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt).
- Optional local Bengali OCR. [OCRmyPDF documentation](https://github.com/ocrmypdf/OCRmyPDF/blob/main/docs/introduction.md) and [Tesseract language data](https://github.com/tesseract-ocr/tessdoc/blob/main/Data-Files.md).
- Office connectors and access. [ChatGPT connected apps](https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt), [Gemini Workspace connection](https://support.google.com/gemini/answer/15229592), [Claude Workspace connectors](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors), and [Microsoft 365 Copilot data and permissions](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy).
- Optional approval walkthrough and local office context. [Power Automate approvals](https://learn.microsoft.com/en-us/power-automate/modern-approvals) and [D-Nothi Product Portal](https://portal.nothi.gov.bd/index.html).
