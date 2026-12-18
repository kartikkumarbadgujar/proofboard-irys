# Event submission draft

## Project name

**Proofboard — Stateful work, made inspectable**

## Short description

Proofboard is a lightweight prototype for showing how a stateful swarm can carry useful context across specialist handoffs. Each role publishes a source-linked artifact to one shared board. A final synthesis preserves unresolved evidence gaps and leaves the decision with a human reviewer.

## Problem

Multi-step AI work can lose evidence and context between agents. Reviewers then have to reconstruct where a statement came from, what changed, and what still needs checking. That makes quality difficult to inspect and makes comparisons between a stateful workflow and a one-shot baseline hard to repeat.

## Solution

Proofboard makes the shared state visible. In the demo, configurable specialists publish sample source references, questions, and handoff notes to one board. Citation policy can hold an unsupported note; a reviewer gate can require an explicit local sign-off before the run is marked approved. The proof trail fingerprints each record locally, while preserving the distinction between evidence, an evidence gap, and a human decision.

## What was built

- A responsive, dependency-free browser prototype.
- An append-only workflow replay that publishes three additional sample artifacts.
- Source labels, timestamps, local fingerprints, and a visible human-review checkpoint.
- Three synthetic scenario templates and configurable role, citation, work-style, and human-review policies.
- A run log with JSON/Markdown exports and a paired-run calculator for user-entered measurements.
- A manually observed run in the signed-in IRYS workspace using fully fictional vendor excerpts.
- A polished animated interface with adjustable motion intensity and operating-system reduced-motion support.
- Smooth section navigation, reading-progress feedback, and local autosave for the demo configuration and run log.

## Value hypothesis and evaluation plan

The initial file-backed IRYS run produced a structured review brief from two fictional attachments. It repeated the 90-day production deletion and up-to-180-day backup retention terms, identified checklist gaps, and made no legal conclusion. The answer cited both files inline, while the separate Sources & Citations panel displayed 0 citations from 0 sources and the extracted-facts panel showed 0 facts. It also labeled access-review evidence “Missing” even though the source marked it “PENDING.” This is one exploratory observation, not a benchmark or a conclusion about IRYS generally; the repeat-run protocol is in [MEASUREMENT_PROTOCOL.md](MEASUREMENT_PROTOCOL.md).

The broader hypothesis is that a shared, inspectable board reduces time spent reconstructing context while preserving or improving review quality. Test it on the same approved, anonymized task using (A) a one-shot baseline and (B) a stateful workflow. Have the same reviewer assess both outputs against the same checklist. Record checklist coverage, citation/source accuracy, time to first useful draft, reviewer edit time, model calls, and estimated cost. Repeat enough runs to show variation. The local calculator accepts measured elapsed time and cited checklist counts; it does not validate task quality or causality.

## Build and contribution path

The event page lists the public `dl1683/irys-stateful-swarms` repository as a suggested place to contribute. This standalone artifact is a candidate contribution concept: a small source-provenance demo and measurement protocol for shared state. It is not yet submitted upstream. Before opening a pull request, align its format and terminology with the repository maintainers and obtain their review.

## Demo

Open `index.html`, choose a synthetic scenario and policies, and click **Run the workflow**. The demo also documents the separate IRYS sample run and citation-panel observation. Optionally record the reviewer gate, enter evaluation measurements, and export the run report. No live service, credentials, network access, or real matter data are required to replay the demo.

## Ready-to-paste form copy

- **Application:** Proofboard — Stateful work, made inspectable
- **Product sense:** Proofboard helps teams review multi-step AI work by keeping specialist handoffs, source labels, and unresolved evidence on one shared board. It is for reviewers who need to see where claims came from and what still needs a human decision.
- **What it is built on:** Select **Other** if the form offers that option. This is a standalone prototype inspired by the shared-blackboard idea; it is not a fork, upstream contribution, or official IRYS integration.
- **Coolest thing:** An evidence gap remains visible through the workflow and can block approval at a human checkpoint. Each artifact retains its source label and timestamp, and the local fingerprint is clearly marked as a demo integrity hint rather than an on-chain proof.
- **Elevator pitch:** AI workflows often lose context between specialist steps, leaving reviewers to reconstruct sources and unresolved questions. Proofboard makes the shared state inspectable, preserves evidence gaps, and gives people a clear checkpoint before approval.
- **Walkthrough:** Follow [`WALKTHROUGH_SCRIPT.md`](WALKTHROUGH_SCRIPT.md); keep the posted recording under three minutes.
- **Repository URL after creation:** `https://github.com/kartikkumarbadgujar/proofboard-irys`
- **Likely GitHub Pages URL after publication:** `https://kartikkumarbadgujar.github.io/proofboard-irys/`
- **Walkthrough post URL:** Add only after the video is recorded and posted.

## Limits

This is a front-end proof of concept with synthetic sample content. It does not call an AI model, integrate with IRYS, persist to a server, store data on-chain, provide legal advice, or report measured benchmark outcomes. The fingerprints identify local demo records only.

## Submission checklist to complete

- Add the public demo URL and repository URL after publishing.
- Record and post the required walkthrough of no more than three minutes.
- Run a second independent IRYS chat if comparative results are needed; do not claim a staged-vs-one-shot benchmark from the current single run.
- Confirm team, platform-access, and licensing details required by the event form.
- The Hack2Skill dashboard currently says submissions are open, but its Submissions tab reports “There are no ongoing submission rounds.” Confirm the active form/round with the organizers before uploading.
