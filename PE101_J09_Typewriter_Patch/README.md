# PE101 J09 — Finite Strike Typewriter patch

**Candidate · NEEDS TRIAGE / local visual integration.** Version `2.9.0-draft.21-pe101.1` is based on the owner-supplied Markdown Typewriter Draft.21, not on the older Draft.18 in the versioned Backpack release snapshots. This is a standalone PE101 integration candidate: no archived release, J08 presentation, authored curriculum, or Tree research is modified.

- `typewriter-2.9.0-draft.21-pe101.1.js`: full candidate runtime.
- `typewriter-strike-regression.cjs`: dependency-free Node controller regression suite.

## Behavior

`rotation.effects.strike.terminalStrike: false` (the Draft.21 default) now skips the closing strike and hold entirely. Rejected phrases are struck, held, and replaced; the accepted phrase remains unstruck from the moment it finishes typing. Explicit `true` preserves the previous terminal-strike behavior. Historical notes that intentionally strike their last word must opt into `true`.

The finite path cleans up strike markup on interruption during the draw, struck hold, or deletion. A canceled legacy terminal animation also clears the unfinished line. The false mode emits the existing `markdown-typewriter:rotation-cycle` event with phase `final-settle`, while the true mode retains `final-strike`. Consumers interested in the entire note should use note completion; looping rotations do not advance the presentation.

Other finite Slot/Delete paths and repeating StrikeRotation are unchanged. No Finish Now control is introduced into PE101.

## Verification

Run from this directory:

```sh
node --check typewriter-2.9.0-draft.21-pe101.1.js
node typewriter-strike-regression.cjs
```

All 17 controller tests passed, including comparison against the owner-supplied Draft.21 baseline, default/legacy modes, single and multiple phrases, zero holds, interruption cleanup, stale settlement suppression, and other rotation paths. An optional second argument after the candidate path lets the test compare traces against a compatible baseline.

Browser smoke testing could not be completed because the local Chromium executable was unavailable. The tests execute the actual controller and parser helpers with deterministic DOM, animation, and clock stand-ins; they are not a visual or host integration sign-off. Verify the actual stylesheet, Marked parser, host mount/unmount, next/back, pause/resume, and audience/presenter behavior before release.

Owner-supplied Draft.21 SHA-256: `9044a392ed60339a693ca79a1b294957581158d22b35c2003599b48852d16272`.
Candidate SHA-256: `830edd19c953f81182ffbf2976a5963959c527780c353d9b06a4a3bb5d2f5fb3`.
