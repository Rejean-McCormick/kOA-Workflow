# Explicit-input composition · 1.2.0

This is the first working composition milestone. The generated examples are fictional, review-required proposals, not additional W roles or Koali workshops. They use the same engine, pattern definitions, editions and event history as the existing simulations.

## Run the examples

Open the rebuilt [offline Studio](../kOA-Workflow-Studio.html). In the role directory choose **Compose a workflow** (or **Studio → Create → Compose from explicit inputs**). Select a sample, edit its JSON input, generate the draft, review the steps and open it in Studio.

- [Street input](../examples/street-composition-input.json) and [resolved plan](../examples/street-composition-plan.json): commission CH-DEMO-17, separate section versions P2-A and P1-B, named scenario roles and explicit fictional mandate references.
- [Partial session](../examples/street-partial-session.json): A's notice is accepted and its resident has confirmed it; B's plan is accepted but its other evidence is missing. L25, the whole-street decision, waits. [Public notice](../examples/street-public-notice.json) contains only A's approved projection.
- [Refusal session](../examples/street-refusal-session.json): proposed receiver Morgan declined L06. Recovery C001 belongs to Alex at the staffing refusal station. No assignment has transferred.
- [Correction session](../examples/street-correction-session.json): the designated alternate Taylor accepted the offer after recovery, then the inspector reopened A's L10 finding. C002 awaits the designated city official. B's independent accepted plan survives. [Public correction view](../examples/street-correction-public-notice.json) no longer presents A's former reopening claim.
- [W021 input](../examples/w021-composition-input.json), [plan](../examples/w021-composition-plan.json) and [session](../examples/w021-composition-session.json): a restricted record handoff, not clinical advice or a real clinical record.
- [W062 input](../examples/w062-composition-input.json), [plan](../examples/w062-composition-plan.json) and [session](../examples/w062-composition-session.json): a site-shift handoff with the same fragment.

Use **Files → Open a saved session or composition input** for these sessions or inputs. The browser keeps one custom slot; export the previous run before replacing it. Use the resident preview and the separate public-notice export, never the full plan or session, for a public-view demonstration.

### Before and after: refusal at the noon shift

| Point | Station | Current responsible owner | Evidence and next action |
| --- | --- | --- | --- |
| Offer pending (L06) | Orgo · CH-DEMO-17 → Accept shift | Alex · outgoing foreperson | Reviewed cutoff, commission-v1, A @ P2-A, B @ P1-B, coverage and first open action. Morgan is a proposed receiver only. |
| Declined (C001) | Orgo · Staffing · CH-DEMO-17 → Refused handoff | Alex · outgoing foreperson | Decline recorded with the same case and scope. Review DEMO-COVERAGE-02 and route the offer to Taylor. |
| Reoffered (L06) | Orgo · CH-DEMO-17 → Accept shift | Alex until acceptance | Taylor opens the same active work, restates versions/holds and explicitly confirms acceptance. |
| Accepted (L06) | Orgo · CH-DEMO-17 → Accept shift | Taylor · designated alternate | Accepted receipt and version; the owner field changes only after acceptance. The refusal and correction remain in history. |

No real reassignment, staffing action, civil-engineering authorization or notification is performed. This is a proposed responsibility protocol; even an explicit scenario mandate reference is not real authority.

## What is reused, and what is not

| Source case | Actual source decisions | Reusable idea and difference |
| --- | --- | --- |
| W035 | D02 M38, D03 M17, D04 M23, D05 M48, D06 M36 | Distinguish permission, observed access, publication and recipient confirmation. A market gate is narrower than a two-section project. |
| W061 | D02 M39, D03 M38, D04 M37, D05 M35, D06 M31 | Keep holds and plan revision scoped. Work-refusal law and safety clearance are not inferred from a generic staffing refusal. |
| W062 | D01 M22, D02 M11, D03 M32, D04 M29, D05 M27, D06 M47 | Verify the offer and roster in parallel, join them, then accept a shift. R1 asks for replacement acceptance. |
| W063 | D02 M38, D03 M09, D04 M03, D05 M33, D06 M16 | Verify the source and scope of the approved plan. Independent engineering review is a separate professional question; the generated route records a supplied mandate, not a new engineering approval. |
| W064 | D02 M42, D03 M38, D04 M32, D05 M22, D06 M26 | Match the finding to its correct version and transfer a file without implying city approval. |
| W021 | D02/D03 M38, D04 M23, D05 M27 | A restricted amended record goes to the incoming nurse with a read-back. Preserve the split between source records and the shared board; no clinical details are required. |
| ksm-roadworks | D04 M17, D05 M40, D06 M16, D08 M27, D10 M32, D11 M36, D12 M35, D13 M50, D14 M54 | Original fictional scenario addresses sector A, with B accessible. Separate A and B decisions and two findings are new, explicitly supplied design rules, not claims about the original workshop. |

The [pattern grouping export](../examples/composition-pattern-groups.json) traverses exactly 595 baseline decisions across the 100 role cases; the groups are disjoint by pattern. It includes counts and real case/step examples. The additional roadworks references are illustrative, not part of those counts. Pattern choice is editorial, not a learned or validated semantic equivalence.

| Purpose | Evidence shared across examples |
| --- | --- |
| Identify and scope | Work item, mandate boundary, version and acceptance criteria. |
| Collect and verify evidence | Dated observation or source reference, record match and version. |
| Coordinate and transfer | Coverage, verified cutoff, open work, identified receiver and explicit acceptance. |
| Check and authorize | Scope-specific review, criteria, designated decision-maker and receipt; authority remains domain-specific. |
| Hold, correct and resume | Conflict or missing prerequisite, owned recovery, updated evidence and dependent invalidation. |
| Project and confirm | Audience-specific fields, reviewed release, channel and recipient confirmation. |
| Other supporting patterns | The remaining patterns are counted separately, without implying that they belong to the same fragment. |

The street generator reuses the existing `publish` recipe's scope, verification, audience projection, review, authorization and publication patterns, adapting the graph to each section. The actual-access checkpoint comes from M50, not from editorial publication. The reusable handoff fragment M22 → parallel M11/M32 → M29 → M27 is used unchanged in both handoff examples. It deliberately omits professional decisions that cannot be transferred between domains.

## Input and protection model

`koa.compose/1.0` has two template families: `street` (one to four scope items) and `handoff`. Both use explicit named roles, a durable work item, a case version, per-item versions, work descriptions, channel labels, evidence references, authority references, a separate-review flag and selected interruption prompts. See the complete input examples above.

- Evidence references are candidate material; the engine never accepts them automatically. Missing references are review gaps. A user may add fictional observed evidence in the rehearsal; the simulator cannot verify it.
- Authority references are explicit scenario inputs. Missing incoming, engineer, inspector or city designations prevent acceptance of their affected checkpoints. A missing or exhausted standby designation prevents refusal recovery. Job titles imply no authority.
- Each compiled step includes pattern, scope, case and version, source case IDs, a reason per prerequisite, and an authority reference where required. Display is editable before rehearsal (title, scenario prose, stations and notes). Protected roles, IDs, patterns, dependencies and sign-offs must be changed through an explicit new composition.
- The optional `custom.composition` field preserves input in the original `koa.workflow/1.0` container. On replay the generated graph is rebuilt and compared against its protected definition. The generated session is frozen against edits once events exist: export before starting a new draft. Existing non-generated session formats and behavior are unchanged.
- `block` at the generated M27 step means a refusal in this exercise. It creates an immediate recovery task for the outgoing owner. A new `recover` event targets the affected step, requires that task's matching owner and explicit confirmation, and selects only the predesignated standby. The alternate resumes the held step and accepts it explicitly. A second refusal with no further approved candidate remains unresolved.
- Reopening an accepted publication or a dependent predecessor adds a correction task for the designated publisher. Earlier accepted evidence stays in the event log. The old claim is no longer included in the public projection. The correction must be recorded and the dependencies reaccepted before republishing. Notice version numbers increase upon successive publication acceptances.
- The separate `koa.public-notice/1.0` read model contains only section, notice version, timing, access, public feedback route and status for accepted notices. A pending or resolved withdrawal has section and status only until a new publication. It never copies event notes, evidence references, staffing or union records. The supplied public field values still require human review; field projection is not content redaction, access control or a production privacy guarantee.
- Selected interruptions control the generated tabletop prompts. Recovery protections remain active regardless of selected prompts.

A full plan retains all step definitions and internal design inputs; a session retains full rehearsal history. Neither is a public export. Invalid prerequisites, cycles and unauthorized actor changes are rejected. The generated format is an extension of the same session version, not a new reference catalogue entry; use 1.2 or later to replay it.

## Compare with the supplied ecosystem corpus

The supplied kOA IA total structure export is marked PARTIAL: 96 selected projects, 6,337 files, 103 exclusions, zero missing sources. It is a documentary corpus, not a current checkout. SHA-256 was compared with its manifest for these eight reviewed documents:

| Archive source (relative to its project documents) | Verified SHA-256 |
| --- | --- |
| kOA Digital Ecosystem: docs/inventory/GRAPH_REGISTRY.md | 42de6a36d88fb740b9396853a40f3504acda2a65445ba9bc51c8e182ab20dc00 |
| kOA Digital Ecosystem: docs/inventory/GRAPH_FOCUS.md | 2551d7ac74ed54fbc8e4e03477f0421757843e73a630c6f95c8980cf0c395adb |
| kOA Digital Ecosystem: docs/2-Technical-Reference/40-integration/orgo-konnaxion/index.md | 4b2458f7a45bfce57e8a3d721c353942ccc62b06632db54c98b2ed1afe95802e |
| kOA Audit: README.md | aed7ceabb4869c36e838c9114b6d7ac192e64e7bd81bbe25623ad6c80190197a |
| kOA Audit: wiki/Architecture-and-Trust-Boundaries.md | 52faf9f7e0eaa9e5271e9ce38ab0c58541b14aecf8210c67d04f4018da3775d2 |
| Koali Scenario Mosaic: README.md | 2af9051ab2247f44734f2de7628ac0cb1038f8664ca4f3369fe10e3c80e384e5 |
| Koali Scenario Mosaic: docs/06_SCENARIO_MODEL.md | cae92d7f1b733dd5fa04a12d73a414521cb32550ffe792b3a755f319d04c6078 |
| Koali Scenario Mosaic: docs/18_ROLE_ENTRY_POINTS.md | f5ac7853699d7611c09ab355ff24316c3c0c94721d10c1f378e5b21e5be74d25 |

**Graph:** architectural paths identify owners, edges, evidence and scope-limited maturity; they are not mandatory global pipelines. The generated work graph is a local case-specific proposal. Do not add its edges to the owner registry or claim qualified contracts.

**Audit:** documentary trust boundaries preserve owner code, historical evidence and allowlisted public aggregates. Workflow likewise separates full internal history and the public notice projection. A replay acceptance is not a certification, field validation or production verdict.

**Mosaic:** its documented role entry points lead to patterns rather than isolated product taxonomies; scenario derivation and runtime evidence are separate. The two generated templates are composed, unverified designs. The 13 original Mosaic world references remain unchanged.

**Orgo and Konnaxion:** the supplied documentation reports scope-limited local qualification of explicit decision-execution and impact-publication profiles, with durable receipt and idempotency semantics. The Workflow route respects decision/operation ownership and separates authorization from observed access and recipient confirmation. No service source or profile was executed here. It does not implement those contracts, authenticate envelopes, persist an outbox, or change either owner repository.

## Verification and reproducibility

```sh
node tools/cli.js compose examples/street-composition-input.json
node tools/cli.js compose-plan examples/street-composition-input.json
node tools/cli.js replay examples/street-correction-session.json
node tools/cli.js public-notice examples/street-partial-session.json
node tools/cli.js composition-groups
node tools/composition-examples.js --check
npm run build
npm run check
python3 tools/role-index.py --check
```

The input/model, example generator and tests are in [src/composer.js](../src/composer.js), [tools/composition-examples.js](../tools/composition-examples.js) and [tests/composition.test.js](../tests/composition.test.js). The full embedded page script also has a [minimal DOM execution test](../tests/studio-runtime.test.js). An optional [browser smoke script](../tools/composition-browser-smoke.js) requires Playwright and a local Chromium binary (set CHROME_BIN as needed). The build and Node tests pass independently of that optional browser environment.

Measured results are graph structure, replay outcomes, retained state and rejected events. Expected benefits are clearer assignment, less duplicate navigation, safer scope changes and reviewable public projections. No elapsed time, workplace validation, real user research, source integration or deployment was established.

[Local verification record](composition-verification.txt).
