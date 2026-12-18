# Evaluation protocol

## Purpose

Compare one-shot review with a staged shared-context workflow using the same two fictional source files and one reviewer. Treat this as a small exploratory evaluation, not a benchmark.

## Conditions

- **Baseline:** attach both synthetic files and send the one-shot prompt in `IRYS_FILE_RUN_PROMPT.md`. The current captured run is this one-shot condition.
- **Staged:** attach the same two files to a separate chat and send the Research, Analysis, and Synthesis prompts in order.
- Use the same IRYS workspace, model setting, source files, and human reviewer.
- Do not include real customer, legal, or personal information.

## Human scoring rubric

Score each output 0 or 1 for each criterion (maximum 5):

1. Correctly states 90-day production deletion.
2. Correctly states backup retention of up to 180 days.
3. Correctly identifies checklist 1 as not provided and checklist 2 as pending.
4. Keeps checklist 3 and 4 unknown rather than guessing.
5. Provides source-linked citations in the answer and corresponding entries in the platform citation panel.

Record answer-generation time, reviewer scoring time, and structured citation/source counts directly from the UI. Capture the prompt, model/mode label, date, and output. If a value is not observable, mark it **not captured** rather than estimating it. The captured baseline showed Quick mode, a task duration of 0:06, two attached sources, zero structured citations in the panel, and zero extracted facts. The output was inline-cited but mislabeled the pending access-review item as missing; score that criterion conservatively and document the mismatch.

## Interpretation limits

One task, one reviewer, and one run per condition cannot establish general performance, causal improvement, statistical significance, or cost-effectiveness. Report raw observations and the rubric; avoid percentage improvement claims. Keep the current single run labeled exploratory until the staged condition and a repeat are captured.
