# IRYS sample run notes

## Scope and configuration

- Platform: signed-in IRYS workspace
- Chat visibility: Private
- Run date shown in chat: December 18, 2026, 2:26 PM
- Mode selected: Quick
- Prompt count: one
- Task label: Document review; the chat reported one task completed in 0:06
- Matter data: entirely synthetic; no personal or client data
- Attached sources: `SYNTHETIC_Vendor_DPA.md` and `SYNTHETIC_Security_Checklist.md`
- No independent reviewer score or second condition was captured.

## Prompt used

> Review the two attached synthetic files as a vendor data-processing compliance analyst. Use only these files. Create a concise decision brief with: (1) executive status (green/amber/red) and a one-sentence basis; (2) a table of each relevant requirement, evidence, source filename and exact section/heading, plus status (supported, missing, unclear, or conflicting); (3) explicit treatment of production deletion timing, backup deletion timing, and every security checklist item; (4) up to five follow-up questions prioritized by risk; and (5) a short list of what cannot be concluded from these files. Cite every factual claim inline with the exact source and section/heading. Do not infer facts, invent controls or dates, or present this as legal advice. If a detail is absent, label it missing; if ambiguous, label it unclear.

## Observed response

IRYS returned an amber decision brief. It stated the 90-day production deletion period and up-to-180-day encrypted-backup retention period, followed by routine rotation. It noted a legal-retention exception, and correctly said the files do not show whether the contractual deletion periods were met in practice.

The checklist treatment was:

- Current subprocessors list: marked missing; the file says “NOT PROVIDED.”
- Access review evidence: marked missing; the file says “PENDING.” This is a status mismatch: the answer did not preserve the pending state.
- Incident notice period: marked missing/not specified in the packet.
- Model-training permission: marked missing/not specified in the packet.

The answer supplied five prioritized follow-up questions and described limits on what could be concluded. Its References section named both attached files and the relevant section/headings. It did not present a legal conclusion.

## Provenance observation

The two uploaded synthetic files appeared on the chat and IRYS showed “Sources (2)” with the response. The response contained inline source references. The separate **Sources & Citations** panel nevertheless displayed **0 citations from 0 sources**, and **Key Facts Discovered** displayed **0 facts extracted**. The task indicator showed one completed document-review task in **0:06**; this is the product’s displayed task duration, not an independently timed benchmark.

This single file-backed run shows a difference between textual references in the answer and the separate citation panel, plus one status mismatch on the pending checklist item. It does not establish a general IRYS platform limitation or overall answer quality.

## Follow-up experiment

Repeat the same task in a new private chat with the same two files and prompt. Then run the staged Research, Analysis, and Synthesis prompts from `IRYS_FILE_RUN_PROMPT.md` in a separate new chat. Keep the mode and reviewer constant. Record each answer’s stated facts, whether “PENDING” remains distinct from “Missing,” inline references, structured citation and fact counts, and displayed task time. Treat one run per condition as exploratory only.
