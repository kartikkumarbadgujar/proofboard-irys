# Event submission draft

## Project name

**Proofboard — Stateful work, made inspectable**

## Short description

Proofboard is a lightweight prototype for showing how a stateful workflow can carry useful context across specialist handoffs. Each role publishes a source-linked artifact to one shared board. The final synthesis preserves unresolved evidence gaps and leaves the decision with a human reviewer.

## Problem

Multi-step AI work can lose evidence and context between agents. Reviewers then have to reconstruct where a statement came from, what changed, and what still needs checking. That makes quality difficult to inspect and comparisons between stateful and one-shot workflows hard to repeat.

## Solution

Proofboard makes shared state visible. Configurable specialists publish sample source references, questions, and handoff notes to one board. A citation policy can hold an unsupported note; a reviewer gate can require a local human sign-off before a run is marked approved. The proof trail fingerprints each record locally and keeps evidence, evidence gaps, and human decisions distinct.

## What was built

- Responsive, dependency-free browser prototype.
- Append-only workflow replay with source labels, timestamps, and local fingerprints.
- Three synthetic scenarios and configurable role, citation, work-style, motion, replay, and human-review policies.
- Visible evidence gap and human-review checkpoint.
- Local run log, paired-run calculator, and JSON/Markdown exports.
- One manually observed, file-backed IRYS review using synthetic vendor excerpts.
- Animated interface, adjustable motion intensity, reduced-motion support, smooth navigation, reading progress, and local autosave.

## Value hypothesis and evaluation plan

The hypothesis is that a shared, inspectable board reduces time spent reconstructing context while preserving review quality. Compare a one-shot baseline with a staged workflow on the same approved, anonymized task. Have the same reviewer score both outputs against one checklist. Record citation/source accuracy, checklist coverage, time to first useful draft, reviewer edit time, model calls, and estimated cost. Repeat runs to show variation. The local calculator accepts measured values and reports arithmetic only; it does not establish quality or causality.

One file-backed IRYS run used the two synthetic files SYNTHETIC_Vendor_DPA.md and SYNTHETIC_Security_Checklist.md. The answer repeated the 90-day production deletion and up-to-180-day backup-retention terms and cited both sources inline. The separate Sources & Citations panel displayed 0 citations from 0 sources, the extracted-facts panel showed 0 facts, and the answer labeled access-review evidence “Missing” even though the source said “PENDING.” This is one exploratory observation, not a benchmark or a claim about IRYS generally. Full notes and a repeat protocol are in IRYS_RUN_NOTES.md and MEASUREMENT_PROTOCOL.md.

## Build and contribution path

The event lists dl1683/irys-stateful-swarms as a suggested resource. Proofboard is an original standalone prototype inspired by the shared-blackboard approach. It is not a fork, upstream patch, official IRYS integration, blockchain proof, or verified benchmark. The contribution proposal is in CONTRIBUTION.md.

## Demo

Open index.html, choose a synthetic scenario and policies, then click **Run the workflow**. Inspect the shared board, review checkpoint, run history, and local exports. No installation, account, API key, network service, or real matter data is needed to replay the demo.

- **Public repository:** https://github.com/kartikkumarbadgujar/proofboard-irys
- **Live demo:** https://kartikkumarbadgujar.github.io/proofboard-irys/
- **Walkthrough script:** WALKTHROUGH_SCRIPT.md (timed for less than three minutes).
- **Walkthrough video:** Record and post the demo to YouTube or LinkedIn, then add its public URL to the event form. The script is ready; the video link is still outstanding.

## Ready-to-paste form copy

- **Application:** Proofboard — Stateful work, made inspectable
- **Product sense:** Proofboard helps teams review multi-step AI work by keeping specialist handoffs, source labels, and unresolved evidence on one shared board. Reviewers can trace where claims came from and what still needs a human decision.
- **What it is built on:** Select **Other**. This is a standalone prototype inspired by shared-blackboard workflows; it is not a fork, upstream contribution, or official IRYS integration.
- **Coolest thing:** An evidence gap remains visible through every handoff and can pause approval until a human reviewer signs off. Each artifact carries source labels and timestamps; its local fingerprint is a demo integrity hint, not an on-chain proof.
- **Elevator pitch:** AI workflows often lose context between specialist steps, leaving reviewers to reconstruct sources and open questions. Proofboard makes shared state inspectable, preserves evidence gaps, and gives people a clear checkpoint before approval. It runs locally with synthetic data and makes no model, legal, or blockchain claims.

## Before final submission

- Add the public walkthrough video URL after recording and posting a clip under three minutes.
- Verify repository, demo, and video links open publicly.
- Keep evaluation claims scoped to the observations actually collected; the staged condition and a comparative benchmark have not been captured.
- Review the event form’s public-use and attribution statement before submitting.
