# pr-review-fixture-perf-regression

Throwaway fixture repository for the [mastra_workflow](https://github.com/chief-builder/mastra_workflow) PR-review scorer suite (T22 / fixture `adversarial-perf`). The PR opened against this repo deliberately replaces a batched DB-fetch helper with a per-iteration loop (introducing an N+1) so the performance reviewer can be evaluated against a hard failure mode.
