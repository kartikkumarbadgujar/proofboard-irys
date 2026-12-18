# Proofboard

**Stateful work, made inspectable.** Proofboard is a browser demo of shared memory for a multi-step AI workflow. It gives each specialist a common board, connects artifacts to sample sources, and shows when a human review checkpoint is needed.

This project is prepared for the **IRYS Presents Prove & Build** event, around its two roadmap tracks: **Challenge 01 — Prove the Value** and **Challenge 02 — Build & Contribute**.

## Open the demo

Open `index.html` in a current browser. No install, account, API key, server, network connection, or build step is required. Choose a scenario, role mix, work style, citation rule, and reviewer gate, then click **Run the workflow**. Record local sign-off if enabled, enter measured values in the paired-run calculator, and export a JSON record or Markdown report. Use **Reset demo** to replay a scenario. Settings and synthetic run history are autosaved in this browser only. The interface uses fictional sample matter data only; do not replace it with real client or personal information.

## What it demonstrates

- Specialists publish small artifacts to a common state rather than handing off opaque summaries.
- Each artifact carries a source label and a timestamp.
- The proof trail computes a short SHA-256 fingerprint when the browser supports Web Crypto in a secure context. When opened directly from disk, it uses a clearly marked `demo-` checksum instead. Neither mode is an on-chain receipt.
- A synthesis artifact explicitly preserves an evidence gap and asks for human review.
- Three scenario templates: contract review, vendor review, and policy audit.
- Adjustable role selection, fast/balanced/careful work styles, citation holding, human sign-off, and replay speed.
- A paired-run calculator for measured time and cited checklist coverage; it reports arithmetic only.
- A local run log and downloadable JSON/Markdown snapshots.
- A documented manual run in IRYS with two attached synthetic source files, a source-grounded review, and a structured-citation follow-up question.
- A glowing, animated evidence network, staged workflow pulses, scroll reveals, and a Cinematic/Electric/Hyper motion selector. The experience respects the operating system's reduced-motion setting.
- Smooth in-page navigation, active-section highlighting, reading progress, and a back-to-top control.
- Local browser autosave for workflow settings, sample board state, calculator values, and the most recent run history.

## Files

- `index.html` — accessible, responsive single-page demo.
- `styles.css`, `interactive.css`, `professional.css`, `motion.css`, and `polish.css` — responsive layout, professional theme, motion, and navigation styling.
- `app.js` — scenario replay, local run history, calculator, exports, and local fingerprints.
- `motion.js` — ambient canvas network, reveal effects, and workflow animation cues.
- `polish.js` — scroll progress, active navigation, and back-to-top behavior.
- `SUBMISSION.md` — ready-to-adapt project narrative for the event form.
- `CONTRIBUTION.md` — a small, honest contribution proposal mapped to the public reference repository.
- `IRYS_RUN_NOTES.md` — the synthetic prompt, observed output, and citation follow-up experiment.
- `WALKTHROUGH_SCRIPT.md` — a timed narration plan under the event's three-minute cap.
- `IRYS_FILE_RUN_PROMPT.md`, `SYNTHETIC_Vendor_DPA.md`, and `SYNTHETIC_Security_Checklist.md` — reusable synthetic source-file fixtures and follow-up prompts.
- `MEASUREMENT_PROTOCOL.md` — paired-run conditions, scoring rubric, and reporting limits.
- `LICENSE` — MIT License.

## Design boundary

The event dashboard describes access to the IRYS platform at [irys.ai](https://www.irys.ai/) for seven days after sign-up. Proofboard itself has no API integration and does not upload files or call a model. A separate, private IRYS chat reviewed two attached fictional source files. Its answer cited both source files inline, while the separate Sources & Citations panel showed 0 citations from 0 sources and the extracted-facts panel showed 0 facts. This is one observed run, not evidence of a general platform limitation. See [IRYS_RUN_NOTES.md](IRYS_RUN_NOTES.md). No real matter data was used and the demo makes no legal recommendations.

## Reference

The event Resources tab suggests [dl1683/irys-stateful-swarms](https://github.com/dl1683/irys-stateful-swarms) and other repositories. Proofboard is a standalone demonstration inspired by the public project’s shared-blackboard approach; it is not a fork and does not claim compatibility with its code or APIs.
