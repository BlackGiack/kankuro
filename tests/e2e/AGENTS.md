# Terminal E2E runs

Agents may run the model-free `e2e` suite on their own judgment. For Appediff
reviews of terminal UI or workflow changes, run the relevant model-free
journeys and include their available captures and assertion results. Report
skips and blockers.

Keep model-driven tests behind the additional `token_usage` tag. Get the
user's explicit approval before enabling that tag or running
`./tests/e2e/run token-usage`. Confirm the provider, model, total token budget,
and number of attempts, including any retries. Report observed usage when
available, including cached or reasoning tokens if reported. Label any usage
estimate as an estimate.

Follow the root instruction on commits.
