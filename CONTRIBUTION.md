# Contribution proposal

## Proposed contribution

Offer a compact, source-aware shared-board example for the event's **Build & Contribute** track. The event's Resources tab points contributors to [`dl1683/irys-stateful-swarms`](https://github.com/dl1683/irys-stateful-swarms), a public codebase whose project description and README center on stateful swarms and shared blackboard coordination.

## Suggested upstream shape

After checking current maintainer conventions, propose a self-contained example under the repository's existing examples or demo area that:

1. Shows specialist agents publishing typed artifacts to one shared board.
2. Records source references and role metadata beside each artifact.
3. Surfaces unresolved evidence as a human checkpoint instead of silently completing the task.
4. Includes a small, repeatable comparison protocol for baseline versus stateful runs.

## What this package does and does not claim

The included browser prototype is an original standalone event artifact. It is not an upstream patch, fork, official IRYS integration, blockchain proof, or verified benchmark. No pull request has been opened. Ask maintainers whether the example fits the repo before investing in an adapter or claiming compatibility.

## Possible acceptance criteria for a future patch

- The example follows repository conventions and runs with documented setup.
- A reviewer can trace each generated conclusion to a board artifact and source reference.
- A missing source is visible and blocks unsupported conclusions.
- The evaluation separates quality, review effort, latency, and cost.
- Synthetic fixtures are clearly distinguished from measured results.
