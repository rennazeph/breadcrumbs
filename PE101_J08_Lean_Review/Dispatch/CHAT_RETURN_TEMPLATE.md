# Return through chat only

## Master LLM (primary)
```text
M## | BLOCKER / CLARIFY / OK / UNKNOWN
Location: path :: cue ID / beat (if applicable)
Observed: one concrete source or behavior (or source-only / not tested)
Interpretation: what is unclear or would break
Action/question: smallest correction or owner decision
```
No hard cap. First provide a relay digest containing only issues that require action or a decision in the original authoring environment; one line per issue, stable unique IDs such as M02.01. Then retain the detailed findings in the external chat, using the same IDs. Mark informational findings LOCAL-ONLY if they do not need manual transfer. Deduplicate; do not suppress material findings for length. If a term is clear, say so in one line rather than expanding it. Do not send files, giant code blocks or full copied slides. An exact one-line replacement is useful when it is strictly mechanical; do not approve authorial language.

## Tree investigator (secondary)
```text
T## | OBSERVED / REPORTED / INCONCLUSIVE / NOT RUN
Finding: one bounded statement
Basis: model/session if known; relevant input difference and observation (summary acceptable)
Limit: what it cannot establish; UNKNOWN if not available
Teaching moment: proposed cue placement and purpose (or omit)
Next check: only if needed
```
No hard cap; put only research findings that change the local curriculum, or decisions needing local input, in the relay digest. Detailed observations can remain in the external chat. No transcript export required. OBSERVED refers to investigator's own direct observation, not proof available to the local authoring environment. Counts need denominators and conditions; if unavailable, do not manufacture them. Preserve null/contrary findings.

## Owner relay (optional, if messages must be very short)
`M02.01 | SR-03C beat 2 | issue: ... | proposed action: ...` or `T01 | reported | finding: ... | limit: ... | after: ...`.

No remote response is automatically an accepted change. Local owner resolves decisions and records results in the correction register. Research teaching moments are investigator-owned and validated with the owner.
