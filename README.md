# kOA-Workflow

**Design how work moves across roles and applications.** The *Workflow Codex* gives people and AI assistants a method for organizing the work. Workflow Studio lets a team build a proposed route, change a condition and test what should happen next.

[Read the codex](Workflow-Codex.md) · [52-page PDF](Workflow-Codex.pdf) · [Wiki](wiki/Home.md) · [Studio guide](docs/studio.md) · [Workshop handouts](handouts)

## Open Studio and explore 500 journeys

Open [kOA-Workflow-Studio.html](kOA-Workflow-Studio.html) in a desktop browser. On GitHub, choose **Download raw file** first. The bundle runs offline with its data and fonts included.

Studio opens to **500 journeys**, with five guided rehearsals for each role. Search for `W071-03`, open the journey and use **Next** to follow the event log. **Incident** and **Resolution** jump to saved examples. **Take over here** starts your own attempt from the selected event. Use **100 roles** to switch to the role decision graphs and workshops described below.


## Open a role from OrKestra

[OrKestra](https://github.com/Rejean-McCormick/OrKestra) is the complementary design-time recipe library. Its optional launcher v3 offers the source role and decision links for the selected model. Choose **Related workflows → Open in Workflow Studio**. Studio opens its existing rehearsal at the W/D reference, e.g. `#W071/D03/orkestra`; its engine, graph, prerequisites, events and local session remain authoritative for the simulation. **Return to OrKestra** provides application-switch instructions rather than attempting to launch a desktop process from the browser.

[OrKestra navigation guide](docs/orkestra-navigation.md) · [OrKestra owner Wiki](https://github.com/Rejean-McCormick/OrKestra/wiki). The optional bridge is locally tested; it does not import a composition or grant native execution.

## 100 roles, 100 workflows

[Browse the bilingual index](docs/roles.md) · [Open the 109-page atlas](kOA-Workflow-100.pdf) · [Trace the original Koali roles](docs/koali-roles.md) · [Use the JSON files](data/roles)

Choose a role by the decision you want to test. A parent prepares for a return to school after an absence. A truck driver receives a new dock assignment. A minister has to correct a public statement that extends a two-region pilot to everyone.

![Bilingual role directory in Workflow Studio](docs/images/role-index.png)

## 1.2.1 · Consolidated local snapshot

The 2026-12-21 consolidation reconciled the owner snapshots with the 1.2.0 development. The record documents the shared 1.1.0 baseline, the two owner-supplied Windows utilities as supplied at the time, and the PDF and image resources retained from the repository. See the [consolidation record](docs/consolidation.md) and [file comparison manifest](docs/consolidation-manifest.json).

The owner utilities are not application dependencies. `GitSink.bat` stages all changes, commits and pushes; run it only when deliberately authorizing those operations. No utility or push was executed during this consolidation.

## New in 1.2 · Compose from explicit inputs

Choose **Compose a workflow** from the role directory. Generate an editable, review-required example from named roles, a work item and version, scope items, evidence references, channels and explicit scenario designations. The first two templates cover a municipal street with independent sections and the shared handoff mechanism used by W021 and W062.

[Composition guide and source review](docs/composition.md) · [Saved street input](examples/street-composition-input.json) · [Partial rehearsal](examples/street-partial-session.json) · [Correction rehearsal](examples/street-correction-session.json)

The generated examples do not increase either catalogue count. Protection is replayed from input; refused handoffs retain the current owner, and withdrawal of a published finding creates an assigned correction task. A separate public projection excludes internal evidence and staffing notes. The simulator still has no identity checks or live services.

## Try a role in two minutes

1. Select **100 roles → 12 to try first**. Open the **Brief** for **W031 · Cabinet minister**. The French directory is available under **Index français**.
2. Choose **Rehearse the interruption**. Open D01, set the scope and record sample evidence. The analyst and web editor can work at the same time.
3. Follow both branches. At D04, the editor’s page list and the analyst’s evidence must agree before the notices can be drafted.
4. Inspect R1. An older claim still appears on the homepage. Test the hold before D06 and decide what the editor must show before the release.

## Try a longer workshop

1. Select **100 roles → 14 workshops → 14 · Table 17 waits its turn**. Choose **Try the shipping delay**. A truck arrives for 24 library tables. One still needs reinspection.
2. Inspect **D16**. Two prerequisites are complete. The team has booked the dock and packed 23 tables. Judith must confirm the repair before the complete shipment can leave.
3. Open **D15**, record a correction, and sign off with sample evidence. Accept D16, then reopen the repair at **D13**.
4. Check **History**. The repair, inspection and shipping decisions have reopened. The independent packing and dock records remain accepted.

![Studio shows the packing list and dock booking accepted while shipping awaits the reinspection of table 17.](docs/images/shipping-delay.png)

## Choose your starting point

| Goal | Start here |
| --- | --- |
| Give an AI a concrete design task | [AI workflow instructions](wiki/AI-Design-Brief.md) and [example plan](examples/furniture-plan.json) |
| Observe an application through a worker’s eyes | [Designing workstations](wiki/Designing-Workstations.md) |
| Run a workshop | [14 guided cases](wiki/Case-Library.md) and [14 handouts](handouts) |
| Build a new workflow | [Composition guide](wiki/Building-a-Workflow.md) and [starter recipes](data/recipes.json) |
| Explore the shared vocabulary | [40 principles](data/principles.json), [80 operations](data/operations.json) and [60 patterns](data/patterns.json) |
| Connect an existing training case | [Mosaic integration](wiki/Mosaic-Integration.md) and [stage links](examples/mosaic-links.json) |
| Contribute or verify a change | [Contributor guide](CONTRIBUTING.md) and [file contracts](docs/contract.md) |
| Work on the repository with an AI agent | [Repository instructions for AI agents](AGENTS.md) |

### What the numbers mean

The 100 role exercises each have one interruption. Together they cover 595 baseline decisions and 100 additional checkpoints. The [selection notes](docs/roles.md) explain the balance between everyday activities, common jobs and positions of trust. The [crosswalk](docs/koali-roles.md) traces all 66 original Koali role appearances, including related functions.

The 13 Koali workshops and the furniture pilot contain 170 decisions. Five optional conditions per case give 32 combinations, including the original case. The [448 configurations](examples/variants.csv) exercise dependency and recovery rules. They are variations of 14 stories. Separately, five starter recipes generate editable drafts, and a blank workflow can use any pattern.

### Run from source

Use Node.js 24 from the repository root. The core build, command-line tool and tests use built-in modules only.

```sh
npm test
npm run build
node tools/cli.js roles
node tools/cli.js plan W031 R1
node tools/cli.js list
node tools/cli.js rules 14
node tools/cli.js plan 14 R2 R4
node tools/cli.js replay examples/shipping-delay-session.json
```

[Command reference](wiki/Command-Line.md) · [Engine and file formats](wiki/Engine-and-Files.md) · [Source and publication guide](docs/publishing.md)

On 30 December 2026, `npm test` passed all 34 tests, including the two tests that check and replay all 500 journeys. The [Chromium smoke test](tools/composition-browser-smoke.js) verified the `#W071/D03/orkestra` decision link and the return instructions alongside the composition rehearsal. See the [validation notes](wiki/Validation-and-Field-Testing.md) for scope and reproduction.

### Scope and provenance

This is a design and training environment. Use fictional data. All roles are visible to the facilitator. The engine checks graph structure, actor labels and recorded confirmations. It cannot authenticate a person, determine that evidence is true or authorize real work. No kOA services are connected.

The [source notes](docs/contract.md) distinguish the original workshops and Mosaic tasks from the proposed graph, evidence rules and new pilot. The [DM Sans licence](assets/OFL-DMSans.txt) applies to the included fonts. This edition makes no separate open-source licence grant for project code or workshop materials.
