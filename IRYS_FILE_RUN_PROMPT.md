# IRYS file-backed review prompts

Attach `SYNTHETIC_Vendor_DPA.md` and `SYNTHETIC_Security_Checklist.md` to a new private IRYS chat. These are fictional fixtures only. The first prompt below is the exact one-shot prompt used in the captured run and supports a repeat under the same conditions.

## One-shot prompt

> Review the two attached synthetic files as a vendor data-processing compliance analyst. Use only these files. Create a concise decision brief with: (1) executive status (green/amber/red) and a one-sentence basis; (2) a table of each relevant requirement, evidence, source filename and exact section/heading, plus status (supported, missing, unclear, or conflicting); (3) explicit treatment of production deletion timing, backup deletion timing, and every security checklist item; (4) up to five follow-up questions prioritized by risk; and (5) a short list of what cannot be concluded from these files. Cite every factual claim inline with the exact source and section/heading. Do not infer facts, invent controls or dates, or present this as legal advice. If a detail is absent, label it missing; if ambiguous, label it unclear.

## Optional staged condition

Use the same attachments in a separate new chat, then send these prompts in order:

1. **Research:** Extract each fact and uncertainty from both files. Give the exact filename and section/heading for each. Preserve source wording such as “NOT PROVIDED” and “PENDING.” Do not assess risk or recommend an outcome.
2. **Analysis:** Map each checklist item to the extracted facts as supported, missing, pending, unclear, or conflicting. Cite each status and state which facts are absent. Do not change a pending item to missing.
3. **Synthesis:** Turn the accumulated analysis into a concise reviewer brief with a status, prioritized follow-up questions, and limitations. Preserve the source labels and unresolved states. Do not add facts or give legal advice.

Keep the mode, attachments, and human reviewer the same across conditions. Record raw outcomes; one run per condition is exploratory, not a benchmark.
