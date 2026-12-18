# Proofboard walkthrough script

**Target runtime:** about 2 minutes 40 seconds. Keep the recording under the event’s 3-minute limit. Record the public demo in a clean browser window; use only the built-in synthetic scenarios.

## 0:00–0:15 — Opening

**On screen:** Proofboard title and animated evidence network.

**Voice-over:** “This is Proofboard: a small prototype for making multi-step AI work easier to inspect. It gives each specialist a shared board, connects claims to source labels, and keeps unresolved evidence visible for a human reviewer.”

## 0:15–0:40 — Configure a scenario

**On screen:** Select Vendor review. Show the role, work-style, citation, and reviewer controls.

**Voice-over:** “I’ll use a fictional vendor review. The workflow settings let you change the specialist mix, pace, citation policy, and whether a human sign-off is required. Everything here runs locally in the browser.”

## 0:40–1:15 — Run and inspect the board

**On screen:** Run the workflow. Pause on the shared board and artifact list. Point to source labels, timestamps, and fingerprints.

**Voice-over:** “Each step appends an artifact to one shared board. You can inspect what was added, where its source label came from, and when the step ran. The fingerprint is a local integrity hint for this demo; it is not an on-chain receipt.”

## 1:15–1:40 — Human review

**On screen:** Show the evidence gap and reviewer gate. Enter a short synthetic sign-off only if the interface requests it.

**Voice-over:** “When the workflow reaches an evidence gap, it leaves that gap visible and pauses at the review checkpoint. A human can inspect the trail before recording a local sign-off.”

## 1:40–2:05 — Replay and export

**On screen:** Show replay controls, run history, and JSON or Markdown export buttons.

**Voice-over:** “You can replay a scenario, review earlier runs, and export a local JSON or Markdown snapshot. Settings and run history stay in this browser; the demo does not send them to a server.”

## 2:05–2:25 — Evaluation panel

**On screen:** Show the paired-run calculator with no fabricated measurements. Briefly point out which values are entered by a reviewer.

**Voice-over:** “The paired-run calculator is ready for measured time and checklist coverage. It only does arithmetic; it does not invent benchmark results or claim that this prototype improves quality.”

## 2:25–2:40 — IRYS observation and close

**On screen:** Show the IRYS run-notes panel in the project, or briefly show the private fictional run if recording from the signed-in workspace. Avoid exposing unrelated account information.

**Voice-over:** “I also ran one private IRYS document review using synthetic files. The answer included inline source references, while the separate citation panel showed zero structured citations, and one pending checklist item was labeled missing. That is one observation to investigate, not a general platform conclusion. Proofboard is a prototype for keeping those distinctions visible.”

**End card:** “Proofboard — Stateful work, made inspectable” and repository URL after publication.
