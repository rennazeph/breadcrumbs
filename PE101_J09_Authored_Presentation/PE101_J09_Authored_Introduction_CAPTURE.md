# Prompt Engineering 101 — Authored introduction
J09 candidate · NEEDS TRIAGE · 2026-12-17

## Status and provenance

Owner-authored introduction received in chat on 2026-12-17. Section A is preserved verbatim, including spelling, punctuation, placeholders and the author's marker convention: `>` = announcer; unmarked lines = presentation content. Filename, animation and slot annotations are implementation directions embedded in the source, not confirmed audience copy. Section B is a derived authoring/runtime capture. Section C constitutes proposed technical review only; nothing there silently replaces the author's wording. No HTML, J08 registry, pacing script, renderer or research record has been modified. No claim of rehearsal or asset approval. **Active owner decisions are in Section E:** they supersede conflicting earlier capture/proposals, while preserving Section A and the earlier technical/source history.

## A — Verbatim authoring source

```text
Prompt Engineering 101 
Welcome!
js animation in loop.
> Welcome everyone to the Pompt engineering 101. 
> I am Renna. I will be your presenter today.
> We will divide this presentation in two. First, How do I engineer a prompt for the AI, and second, how do I guide the Artifitial Inteligrnce towards what I want? we will take a prompt a get it from a simple idea and directing all the way to a finished end product.
>AI has been presented as the allmighty powerful tool here to solve all our mortal needs and worries. But as with any tool, it's power only comes from the beholder. So lets understand what do we have in our hands when we open a new chat with an AI. Lets step ground.

>This, is a computer.
Woah_slow_down_brainy.jpg

> These are some examples of interactions you have with computers.
> Turn off your alarm at the morning / Pay for your Public transport / Liking cat posts
> What do these things have in common?
> They all have a clear, defined use. We know how these computers work because we know what will happen.
> Turn off your alarm at the morning(youll be late) / Pay for your Public transport(you will be charged a fixed amount) / Liking cat posts in your phone (A red heart will appear)
> But interacting with an AI is a bit different. What we have been calling AI is an abstraction of how Foundation Models (We will call them LLMs for simplicity) GPT, Claude, Deepseek, Gemini, Grok,copilot [in slot rotation] process our inputs and what these models output.

We can now get to our first definition.
>Prompt engineer image_meme .png
Prompt : An input given to a Model

Therefore, anything that the Model receives is considered an input.
The Model will Weight this input against their own knowledge and produce an output.
Due to -Capitalism -stealing data -security concerns, most of the market's Models hide their weights from the public. These models become impossible to predict with reliability.
These Models become black boxes.
Fine, keep your model obscure. We are testers. We turn Black Boxes into Testing subjects [istqb quote]

Naturally, we cannot evaluate all outputs from an AI. But we can with some degree of certainty ensure a pass ratio.
But to even start engineering a prompt, we need the goal itself! What do I want to create?
Ill ask you to open a Notepad or in your notebook. Brainstorm any ideas of processes, apps or even games you would like to generate with AI. 
A single sentence or two is fine. We want to capture the essence of what we want. No longer than half a page is good enough.
You got it? Don't worry if you don't. We'll pick one from the carroussel. Lets say... the Pomodoro Tree.
A little introduction, Pomodoro is a studying/working productivity tool. Its nothing more than a timer really. How hard could it be, right?
Lets write this idea. Looking good! but its missing something, right?

01 - Drafting
```

## B — Derived capture (not a rewritten script)

### Narrative and style

- Establish the presenter and the two distinct halves: engineer the prompt, then direct the work toward the intended product.
- Deflate the all-powerful-tool framing; establish authorial agency before introducing technical abstractions.
- Start with three recognizable computer interactions, then revisit the **same three** with their expected consequences. The comparison itself is the teaching mechanism; do not replace it with a generic definition slide.
- Introduce the model through observable inputs and outputs, then acquire the first explicitly authored definition: Prompt.
- Use the black-box turn to activate existing QA knowledge. The ISTQB reference supports the local curriculum, not a separate testing lesson.
- Move from what testers can evaluate to what this participant wants in the first place. The participant writes an initial idea; select the Pomodoro Tree as the shared fallback, not as a mandatory individual workshop deliverable.
- Finish the opening on the unresolved idea: “Looking good! but its missing something, right?” The question motivates entering Drafting rather than repeating another opening agenda.
- Voice: conversational, direct, gently irreverent, alternates an illustrative reveal with a question or consequence. Preserve “This, is a computer.” and “Fine, keep your model obscure. We are testers.” as voice anchors. Avoid inserting decorative headings or redundant explanations.
- Audience material and presenter narration are separate channels. The author explicitly marked announcer lines; do not silently demote long unmarked content to notes. Propose reveal beats or copy refinement separately.

### Cue reconciliation proposal (IDs are mapping targets, not a new registry)

| Authored moment | J08 relationship | Delivery/behavior |
|---|---|---|
| Welcome/title | PRE-00 / O01-C | Looping JS visual; presenter GO controls advancement. |
| Renna, two halves, agency | O02 / O03 / O04 | Name, two course questions, tool framing. Credentials and benchmark wording from the older opening are not repeated here; disposition pending owner review. |
| “This, is a computer.” | New opening scene | Meme asset reference `Woah_slow_down_brainy.jpg`; asset not supplied. |
| Three familiar interactions / same examples with outcomes | New opening scene | Staged comparison, manual reveal. These are marked spoken; any matching on-screen visual is a proposal. |
| Models / names in rotation | New opening scene | Terminology slot, distinct from later idea carousel. |
| First definition | New opening scene | `Prompt : An input given to a Model`; meme reference `Prompt engineer image_meme .png` is ambiguous (announcer marker + asset-like text). Confirm asset. First explicit acquisition candidate; do not expose its D card before the teaching reveal. |
| Observable input/output, black box, ISTQB | New opening scenes or beats | Keep external quote reference verifiable; do not turn authored rhetoric into an attributed quotation. |
| Brainstorm / carousel / Pomodoro Tree | Reposition old O02 invitation | Audience writing happens after the conceptual grounding, not while the presenter introduces themself; short idea, optional fallback. |
| “missing something” → 01 — Drafting | Before SR-01A1 | Direct narrative handoff; no intervening opening quote. |

Maintain stable identities for existing scenes where possible; do not blindly reuse an old cue ID for a materially different semantic anchor. Exact cue/beat splits, timings, pacing, acquisition approval and dependent references require local reconciliation. No automatic timed advance and no automatic DCQ merely because a rhetorical question is asked.

### Typewriter / rotating slot contract

| Use | Explicitly authored | Safe derived requirement |
|---|---|---|
| Terminology | GPT, Claude, Deepseek, Gemini, Grok,copilot [in slot rotation] | Rotate the named tokens inside a stable surrounding composition. The list mixes models/model families and assistant products; label accordingly. |
| Ideation | Choose from the carroussel; select Pomodoro Tree | Keep multiple candidate ideas available, and let the presenter deliberately select/settle one before continuing. The complete slot list is not authored here. |
| Welcome | js animation in loop | Hold independently of presenter navigation; this is not necessarily a Typewriter instance. |

Shared engine is a proposal, not a confirmation of existing runtime. Preserve manually controlled cues and beats; animation may change text within an active scene, not move the stage, create research evidence, or render model-generated text live by implication. Keep enough dwell time for projected reading, verify reset/entry/exit/back/preview behavior, provide a static/reduced-motion mode, and preserve surrounding text during each rotation. No exact frequency, typing speed, erasure mode, order beyond supplied list, or automatic selection rule was authored; the historical approximate 12-second idea rotation is not a newly approved requirement. Record each decision during the local visual pass.

### Knowledge and evidence boundaries

- Prompt: first explicit definition; owner-authored course wording. Differentiate later from user message, model-facing context, and all model inputs if needed.
- Model / LLM / input / output / black box: general introduction vocabulary. No automatic extra D/C/R cards without author approval.
- ISTQB is a familiar reference that validates a method of testing without inspecting internal implementation, not evidence of any assertion about LLM internals. Proposed citation: CTFL v4.0.1 §4.1 (p.39), see Section C.
- Pass ratio: an observable measure over scoped trials with a defined oracle, not a guarantee over future outputs.
- Pomodoro Tree: the introduction now names this as the locally authored shared idea specimen. This does NOT grant authority to invent Tree investigator findings, select her methods or teaching moments, or imply completion of historical experimental runs. Reconcile with the existing research attachment and neutral fallback before inserting evidence. The initial idea may be introduced without findings.
- Wittgenstein: omit from the introduction. Candidate destination Intention → Meaning as a reflection after the difference between desired intent and the expression is experienced; final placement/translation not approved.

### Integration gates

1. Confirm how the unmarked prose should be staged: entire material is presentation content by the owner's convention, but scene boundaries and reveal sequence are not specified.
2. Keep both named memes as asset references pending availability/rights/visual review.
3. Clarify whether “finished end product” is a guided narrative/example trajectory or an actual live deliverable during the theory-only session; do not promise the latter without an explicit scope change.
4. Decide whether older Fidelity/Agency/Continuity learning aims and presenter credentials are spoken elsewhere or omitted; the new introduction doesn't explicitly place them.
5. After owner approval, reconcile `Notes/rundown.json`, both embedded data copies, `STAGE_HTML`, pacing, main information, acquisition/reference anchors and generated captures. Do not rebuild from stale J05 templates over J06. Test the actual local motion and manual reveal chain.

## C — Technical review candidates (not authored replacements)

| Original claim/term | Concern | Suggested correction for owner review |
|---|---|---|
| Familiar computers “we know what will happen” | Idealized examples; use expected response rather than implying all software is predictable. Turning off an alarm doesn't necessarily cause lateness. | “We know what we expect to happen.” Consequences can remain humorous illustrations. |
| All foundation models referred to as LLMs; list includes Copilot | Foundation model is a broader category. Copilot is an application/assistant that can use multiple models. | “Today we're focusing on LLM-powered AI assistants.” Preserve rotation as familiar names, not a taxonomy of model types. |
| “Prompt : An input given to a Model” / anything received is an input | Useful introductory scope. A model may receive additional inputs beyond the user's authored prompt. The full model input and user prompt need not be identical. | Keep the first definition simple; distinguish full model-facing context later. |
| “Weight this input against their own knowledge” | Confuses trained parameters with a process of weighing instructions against a knowledge store. | “A model processes its input using what it learned during training and produces an output.” |
| Hidden weights attributed to capitalism, stealing data, security | Speculative motives and an unsupported market-share generalization. Closed weights and output variability are different issues. | Keep the irreverent rhetorical voice, but make the factual statement that some deployed models don't disclose their learned parameters or implementation; don’t attribute unverified motives. |
| Hidden weights make outputs impossible to predict reliably | Availability of weights does not determine predictability. Same or similar prompts can generate varying outputs; systems and configurations differ. | “Even without access to the model’s internal implementation, we can observe its behavior. Some outputs can vary across runs.” |
| “ensure a pass ratio” | Cannot guarantee a future pass rate by sampling. Define what passes, use repeated trials, observe the rate under stated test conditions. | “We can define what a pass looks like and measure how often the model meets it across our tests.” |
| Black boxes → ISTQB | A black-box technique is specification-based; it does not require model internals. The fact a model is closed is not itself a test technique. | Announcer: “Fine, keep your model obscure. We are testers. We can test behavior even when we don't know the implementation.” Keep the user's own punchline if preferred. |

### Source candidate for the ISTQB reveal

ISTQB Certified Tester Foundation Level syllabus v4.0.1, §4.1, p.39 (2024-09-15). Exact short phrase: **“without reference to its internal structure.”** Surrounding paraphrase: black-box techniques derive tests from a test object's specified behavior, rather than its internal structure. The examples and use in LLM testing are our application of that principle.

- ISTQB official syllabus: https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=39
- NIST foundation-model definition: https://csrc.nist.gov/glossary/term/foundation_model
- NIST on foundation models and the LLM subset: https://pages.nist.gov/Agentic-SI-in-AM/sections/core-technologies/foundation-models.html
- Microsoft on Copilot's use of multiple underlying models: https://learn.microsoft.com/microsoft-365/copilot/microsoft-365-copilot-overview
- OpenAI: Evaluation best practices (generative variability and continuous measurement): https://developers.openai.com/api/docs/guides/evaluation-best-practices

Source verification date: 2026-12-17. These are support for the technical review, not newly approved presentation copy. No research result has been asserted.


## D — Actual Typewriter implementation addendum (owner-supplied)

The owner provided `typewriter.js` after the initial authoring capture. It is the project's own Markdown Typewriter v2, version `2.9.0-draft.19`, 328552 bytes, SHA-256 `50ea795069317a25ad1964e10ad76ac8a2a001c82f079669712b3a5731c5b858`. Original owner-supplied source retained locally; its private library reference is intentionally omitted from this public repository export. Source is unchanged. `node --check` passed. Source inspection only; browser motion, CSS dependencies and host integration are unverified.

This supersedes the placeholder-engine interpretation in Section B: use the actual Markdown Typewriter, rather than inventing a separate rotating-text implementation around J08's `typeSlot()`. Exact authored presentation presets remain unapproved.

### Native command syntax and meaning

The Marked extensions recognize HTML-comment-like commands, case-insensitively; rotation arguments split on `|` and are trimmed, so multiword phrases are supported. Source: 1809–1835, 1964–1996, 5460–5500.

```md
<!--SlotRotation:GPT|Claude|Deepseek|Gemini|Grok|copilot-->
```

The above is the owner's exact name list, now expressed in the native command syntax; normalization of capitalization is a separate proposed copy correction.

| Native command | What it actually does | Potential course use |
|---|---|---|
| `SlotRotation` | Type the initial phrase, then repeatedly rotate faces vertically in a cube-like transition while the surrounding note can continue. | Model-name rotation and, if desired, idea carousel. |
| `Slot` | Same face transition, but finite; ends on last supplied phrase. | A deliberately authored progression that settles on the final phrase. |
| `DeleteRotation` / `Delete` | Backspace and type alternatives, repeating / finite. | Illustrating replacement/refinement, not required in introduction. |
| `StrikeRotation` / `Strike` | Strike a phrase, hold, then replace; repeating / finite (finite ends by striking the last phrase). | Showing discarded alternatives when pedagogically justified. |
| `typo`, `tempo`, `textcolour`, `textbg`, `HeadingLine` | Other source-level dynamic or formatting commands. | Preserve as available authored primitives; no blanket requirement. |

The carousel phrase list beyond Pomodoro Tree has not been supplied. Do not invent final contents. An explicit presenter action to settle on Pomodoro Tree is preferable to hoping a timed cycle stops on the right term. There is no dedicated inline-slot selection or per-slot stop method found in the exposed API; finite `Slot` can author an ordered settle but timing is then predetermined, while a host can deliberately replace an active loop with a static selected phrase. Do not use `finishNow()` as a stop-rotation guarantee: it reconstructs the note and the persistent loop clock remains live (7360–7384, 7925–7945).

### Default timing versus course preset

Source defaults (257–273): base transition 500 ms, visible hold 1000 ms, blank hold 250 ms, with effect-specific overrides under `rotation.effects`. The Slot family uses `rotation.effects.slot.speedMs` and `rotation.effects.slot.holdMs` with inherited global fallbacks. Motion pace scales with the effective owner cadence; holds remain literal duration (5177–5227). At effective rate 1 the ordinary slot cycle is roughly one second dwell plus half-second transition, excluding initial typing. Do not treat these defaults (or our historic ~12s idea dwell) as approved course settings. Establish longer projection-appropriate carousel holds separately from the short-name slot. The host can supply per-note parameters or runtime configure overrides.

### Integration lifecycle

- Requires `window.marked` with the Marked extension API available before the Typewriter script executes (1835–1929). Owner supplied JS only; the matching stylesheet/host HTML and parser bundle/version have not been provided in this turn. The engine outputs classed elements including `.rotation-slot`, `.rotation-slot-sizer`, `.rotation-slot-inner` and `.rotation-face`; confirm actual CSS before evaluating geometry.
- Set `window.MARKDOWN_TYPEWRITER_HOST_MODE = true` and `window.MARKDOWN_TYPEWRITER_AUTOSTART = false` **before** script loading for an embedding host. Use `window.MarkdownTypewriter.createInstance()` when separate host runtimes/preview isolation are needed, `mount(output)`, then `loadNote({ id, markdown, parameters })`; `pause()`, `resume()`, `restart()`, `unmount()` are available. Fresh note loads reset to default + note parameters; restart preserves live configuration. Configuration is not restored from browser storage. (5726–5745, 7767–7857, 8248–8317.)
- Repeating rotations type the first phrase and detach the repeating loop (5418–5469); finite content proceeds without awaiting perpetual loops. `note-complete` is not evidence all animations have ceased. Manual presentation GO/cue state remains outside the engine.
- The engine dispatches browser events such as `markdown-typewriter:rotation-cycle` (noteId, effect, word, cycle, phase, timing); observe for tests/preview sync, never use a loop cycle as a presentation-advance command. State by effect is not a distinct ID per repeated slot. Instances dispatch to the common window; scope host handlers using known note identities.
- Slot geometry explicitly adds a hidden-from-accessibility sizer containing all phrases and uses outgoing/incoming DOM faces. It disables aria-live for rotations and updates aria-label/currentWord for settled values. Verify CSS actually reserves stable width, verify readability with the longest name or sentence, and test a static/reduced-motion host path (no prefers-reduced-motion check found in the supplied JS).
- Local verification: mount on cue/beat entry; avoid unintended reloading active loops when only the presenter/manual beat changes; dispose on scene exit; check direct jump/back, repeated entry, simultaneous audience + notes preview, pause/resume during a hold and transition, selection of the Pomodoro Tree, and absence of late old-note events/animations. Source contains abort/reset and run-token protections; their real lifecycle behavior is not yet exercised.
- The first definition and D/C/R acquisition remain controlled by the presentation registry, not by Typewriter's generic note completion.

### Practical next step

Obtain the matching Markdown parser asset and actual Typewriter stylesheet/host example if we want a faithful local museum/preview. Bind the two intro uses to this existing engine, with note-specific presets, before touching the rest of the J08/J09 presentation. Preserve user-authored scripts and keep the visual pass local. The js is user-owned and should stay version-pinned; do not rewrite it just to fit a one-off slide.


## E — Owner decisions after the initial capture (2026-12-17)

**Status:** These are now the active owner-authored presentation decisions. They supersede any conflicting candidate statements in B–D; A remains a historical, verbatim source. The runtime is not yet updated.

### E01 — Prompt identity and Typewriter grammar

- **Every prompt displayed on screen is typed.** This is a visual identity for the object being authored, distinct from ordinary slide text, headings, definitions or presenter notes. A prompt is not merely another paragraph on the slide. Typing is an authored presentation behavior, not a representation of a fresh model response.
- Longer displayed prompts may include deliberately scripted corrections/typos, for a more human feeling; keep brief prompts clean unless author-directed. The final text must still be the intended authored prompt, with no typo introduced to the underlying specimen or evidence record. Do not add random errors or modify investigator transcripts.
- `SlotRotation` is for perpetual rotation, e.g. model names, idea carousel, and other genuinely multiple examples. It is not a default animation for all text. The active model list omits Copilot:
  ```md
  <!--SlotRotation:GPT|Claude|Deepseek|Gemini|Grok-->
  ```
- **Finite Strike is the humour convention:** type the joke, cross it out, then replace it with the intended, correct final text. The definitive text must remain visible and unstruck once the sequence completes. A joke may be an authored exception (e.g. the quick computer meme / Zoey 101 visual), not a mandate to strike images. Do not persist the joke as a definition or a final answer.
- Apply the same finite-humour convention when staging the original capitalism / stealing data / security concerns passage. The joke must not be mistaken for verified motives. The final factual wording stays subject to the technical copy pass; do not assert a universal reason for keeping weights private.
- **No Finish Now feature for this presentation.** Text is discrete and short enough to complete naturally. Do not expose, bind, or require the `finishNow()` API as a presenter action. Host cue navigation and cleanup are still required.
- Optional source primitives: prompt examples can use native Typewriter note playback; deliberately corrected fragments can use native typo syntax after verification. Preserve manual GO. Slot rotations do not advance a cue. No globally forced animation on non-prompt text.

#### Finite Strike conformance issue — narrow runtime requirement, not implemented

Source inspection confirms that the supplied v2.9.0-draft.19's `runOperation()` first strikes/replaces preceding phrases, then executes an unconditional terminal strike when `meta.effect === 'strike'` (lines 5493–5498; `final-strike` event). Thus a naive `<!--Strike:joke|correct answer-->` would end with the **correct answer also struck**, contrary to the owner's authored requirement. The intermediate joke is struck, held, erased, and replaced; final strike is the mismatch.

Integration must support a finite humour/strike sequence that stops before this terminal strike, leaving the final phrase fully visible and unstruck. Prefer a narrowly scoped, explicitly configurable preserve-final behavior (or approved native semantic change after checking downstream uses); preserve the original JS and avoid globally changing existing Backpack semantics without approval. Do not work around it by calling Finish Now. Tests must verify old/previous humor is crossed out during the transition, final intended phrase is unstruck and stable, and manual nav does not leave stale animations. No patch to the JS is included in this capture.

### E02 — First meme: computer grounding

- One quick slide. Owner descriptor: “The Professor Fry one”; one image of the professor with a PC on the blackboard. Existing source label `Woah_slow_down_brainy.jpg`.
- Announcer: “This, is a computer.”
- No explanation slide, staged multi-part illustration, extra audience copy, or recurring animation. Presenter advances manually. This is a quick joke that grounds the preceding tool discussion.
- Image asset not supplied. Preserve the specification/reference; asset selection/rights review remains pending. No visual asset created.

### E03 — Second meme: title decomposed into three words

- Owner descriptor: Simpsons-related Ricky Mandino defining Prompt Engineering 101 on the blackboard. Existing source label `Prompt engineer image_meme .png`.
- Initial state shows only the three terms in the visual: **Prompt | Engineering | 101**. Each term flips on click and reveals its own corresponding content. No additional definition is visible before the relevant reveal. Manual interaction; no automatic rotation or next-cue advancement.
- Do not reduce this to the prior single Prompt-definition card. The title itself becomes the interactive object. Exact order, keyboard/focus support, flip duration, whether revealed terms remain visible beside other terms, and relationship to presenter beat navigation are local visual decisions. Preserve keyboard-equivalent operation.
- **Prompt** — `An input given to a Model` (exact authored definition).
- **Engineering** — first `The act of restarting a PC` (humorous false definition; finite Strike), then `The process of designing, building and maintaining structures` (exact authored corrected definition; finish unstruck).
- **101** — visual joke using the Zoey 101 title. No final factual 101 definition has been supplied. Treat this as the explicitly authored standalone visual punchline, not a factual term or a new definition card. If a literal educational definition is desired, request owner wording; do not silently supply one.
- The two meme image assets and the Zoey title treatment are not delivered assets; no generation or reproduction requested here.
- Definitions and acquired knowledge remain distinct from transient humour. The joke is not canonical and can't be acquired into D/C/R or recap. Prompt acquisition is eligible at its completed reveal, subject to local registry approval. Do not infer a separate D card for Engineering or 101 merely because the slide has three interactive cells.
- **Technical copy note (proposal only):** Engineering's authored definition uses “structures”; to avoid restricting engineering to civil/building work, the owner may consider “The process of designing, building and maintaining structures and systems.” Do not replace approved wording silently.

### E04 — Tree investigator boundary and handoff

- Introduce the Pomodoro Tree organically as the shared idea after the audience's writing activity. Work through the early drafting steps locally; do not commandeer or reorganize the investigator's research, evidence, teaching points or existing Tree implementation.
- Handoff phrasing supplied by owner: “Lets see how our tree app is going...” This is a natural narrative return to an already introduced idea, not a new research slide or a claim about progress/results.
- Initial idea → first drafting steps → organic return to the Tree app in investigator context. Exact handoff position within Drafting is not authored yet. Use the research material only when the investigator supplies/controls it, and do not substitute invented output, prompts or trials.
- The prior “select Pomodoro Tree” idea-carousel proposal remains a local introduction, not authorization to alter the investigator's branch. Keep the authoring path and the research artifact/authority distinct.

### E05 — Technical review and notes placement

- Remove Copilot from the active audience-facing model rotation. Historical references in A, C and D remain provenance.
- Owner liked the technical review in C. Treat its accuracy refinements as the basis for the next local copy pass, not blanket approval of every proposed verbatim sentence. No new assumption about hidden weights or pass-ratio certainty.
- OpenAI evaluation best practices reference is **notes-only for now**, useful presenter/research background, not another teaching slide, definition, or audience-visible citation. Retain the source already recorded in C.
- ISTQB black-box reference remains the small, familiar audience-facing grounding already intended.
- Wittgenstein remains out of the introduction; Intention/Meaning placement still candidate.

### E06 — Next implementation pass / scope

1. Preserve both original owner script and these decisions; reconcile only the opening and its first Drafting transitions after staging review.
2. Resolve Typewriter stylesheet/parser/host dependency and finite Strike terminal-state mismatch. Implement/test typed-prompt identity, perpetual model/idea slots, finite humour, clickable title-term flips and stable final definitions.
3. Keep the investigator's implementation and research records untouched.
4. Do not introduce Finish Now, spontaneous extra animation, invented definitions, new research claims, or uncontrolled edits to the remaining presentation.
5. Actual cue IDs, timings, assets, visual states, D/C/R acquisition indices and navigation still need a local visual pass. This capture is an authoring checkpoint, not a runnable implementation.


## F — J09 repository review status

The owner subsequently requested the Typewriter change and a presentation review with the investigator. The isolated candidate `2.9.0-draft.21-pe101.1` and controller regression suite are recorded in [the J09 Typewriter patch](../PE101_J09_Typewriter_Patch/README.md). This updates the status of the finite Strike issue described in E01: the correction-mode terminal phrase is never struck in the candidate and 17/17 controller tests passed. The original engine and historical release snapshots remain intact. The candidate is **not** yet staged in J09 audience HTML or visually approved in Backpack/PE101.

For the review, use the authored introduction and active decisions in E as the presentation content authority. The [J08 audience HTML](../PE101_J08_Lean_Review/Presentation.html) is the unchanged playback baseline, not a rendering of the new opening. The investigator may review Typewriter's suitability for the shared presentation; this is not a request to alter Tree research, invent findings, or take responsibility for implementing the renderer. Local author retains curriculum, visual design, and implementation authority.
