# kOA-Workflow

**Design how work moves across roles and applications.** The *Workflow Codex* gives people and AI assistants a method for organizing the work. Workflow Studio lets a team build a proposed route, change a condition and test what should happen next.

[Read the codex](Workflow-Codex.md) · [52-page PDF](Workflow-Codex.pdf) · [Wiki](wiki/Home.md) · [Studio guide](docs/studio.md) · [Workshop handouts](handouts)

## 100 roles, 100 workflows

[Browse the bilingual index](docs/roles.md) · [Open the 109-page atlas](kOA-Workflow-100.pdf) · [Trace the original Koali roles](docs/koali-roles.md) · [Use the JSON files](data/roles)

Choose a role by the decision you want to test. A parent prepares for a return to school after an absence. A truck driver receives a new dock assignment. A minister has to correct a public statement that extends a two-region pilot to everyone.

![Bilingual role directory in Workflow Studio](docs/images/role-index.png)

## Try a role in two minutes

Download [kOA-Workflow-Studio.html](kOA-Workflow-Studio.html) using **Download raw file** on GitHub. Open the saved file in a browser. The application runs locally with embedded data and fonts. No account, server or dependency installation is required.

1. Select **12 to try first**. Open the **Brief** for **W031 · Cabinet minister**. The French directory is available under **Index français**.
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

### Scope and provenance

This is a design and training environment. Use fictional data. All roles are visible to the facilitator. The engine checks graph structure, actor labels and recorded confirmations. It cannot authenticate a person, determine that evidence is true or authorize real work. No kOA services are connected.

The [source notes](docs/contract.md) distinguish the original workshops and Mosaic tasks from the proposed graph, evidence rules and new pilot. The [DM Sans licence](assets/OFL-DMSans.txt) applies to the included fonts. This edition makes no separate open-source licence grant for project code or workshop materials.
