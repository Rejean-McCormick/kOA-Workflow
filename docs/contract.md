# Workflow contracts · 1.1

## Origin and boundary

The original English workshops come from `Koali-13-ateliers.html`, embedded bundle `ws-bundle.en`. The companion [Koali Scenario Mosaic snapshot](https://github.com/Rejean-McCormick/Koali-Scenario-Mosaic/tree/cedb255aa7d4f0361ccfd788705bf400f0b3c2cb) supplies system references, order, stage titles and native task IDs. The first corpus contains 13 worlds, 70 stages, 153 native tasks, 152 workshop decisions, 66 role appearances and 52 disruption prompts.

Native tasks and workshop decisions share a stage. A native task may contribute to multiple decisions and a decision can draw on multiple tasks. This kit preserves both sets of IDs without claiming a one-to-one correspondence. The pilot `pilote-meubles` adds six stages, 18 decisions, seven roles and four tabletop prompts. It is independent of the 13 native worlds.

The pattern assignments, dependencies, evidence requirements, checkpoints, optional rules, starter recipes and site layout suggestions are authoring proposals. They do not certify a procedure. A reference workshop can have a closing debrief that waits for multiple threads. The dependency is a condition for completing the exercise. It grants no right to read a separate case or hold up unrelated real services.

## Role exercises

The [role files](../data/roles) use W001–W100 as stable IDs. Each contains a role, sector, audience, title, trigger, purpose, completion condition, measure, scope, steps and one optional interruption. The French fields describe the role, group and mission. The audience is a single editorial category. It grants no access rights.

Each step defines its actor, station, pattern, evidence, prerequisites and confirmation flag. The exception adds a recovery action before the decision identified by `before`. [The loader](../src/roles.js) derives the people, entry points, return routes and three display stages. [The engine](../src/engine.js) compiles the new role cases and the original workshops separately from the underlying sources. Role task IDs belong to the exercise. The `origins` entries link to original workshop actors and decisions, with the type of correspondence preserved. See the [crosswalk](koali-roles.md).

The CLI command `roles` lists the 100 entries. `list` and `matrix` keep the original workshop scope. Both collections support `plan` and `session`. For a direct browser link use a hash such as `#W031/D02` appended to the local HTML path.

## Workshop source model

| Field | Meaning |
| --- | --- |
| `cases[].id` | Stable workshop or pilot key |
| `roles[]` | Named actors with entry point, scope and return instructions |
| `stages[].tasks[]` | Task IDs and labels retained from the scenario |
| `steps[].id` | Local decision ID, scoped by case |
| `steps[].stage` | Narrative location, independent of execution order |
| `steps[].place` | Source and destination in the proposed application |
| `mapping[case][step].needs` | AND prerequisites. All must be accepted |
| `mapping[case][step].pattern` | M01–M60, the dominant reusable transition |
| `proof`, `guard` | Expected evidence and explicit manual sign-off requirement |
| `rules[case][]` | Five optional circumstances R1–R5, each targeting one original decision |
| `patterns[].operations` | Ordered references O01–O80 |
| `patterns[].principles` | References P01–P40 |
| `recipes[]` | Starter rows with pattern, role, station and optional one-based predecessor indexes |

## Composition and replay

1. Select the reference case and map each decision to its local requirements. Keep the workshop display order. For a custom design, expand the chosen starter or define steps directly.
2. Add active rules in catalogue order, then manual inserts in creation order, immediately before the targeted original step. The first insertion inherits all incoming edges. The target waits for the last insertion. A custom step can instead have any valid acyclic set of predecessors.
3. Build successor lists, reject missing vertices, duplicate IDs and cycles, then calculate the earliest possible layer of each step. Multiple starting steps and multiple terminal branches are allowed in custom designs. All steps must be accepted to complete a run.
4. Rebuild state from the session history. An unaccepted step is waiting until all prerequisites have been accepted. An eligible step can be put on hold. Resuming it requires a note and returns it to ready. It still needs evidence to finish.
5. Accept a ready step only with the matching recorded actor and a nonempty evidence note. Checkpoints additionally require `confirmed: true`. A reopened step and its recorded descendants lose their current status. Unrelated branches survive.
6. A configuration edit adds an edition. Carry over a state only if its step definition and every predecessor are unchanged. A changed custom title, trigger or finish condition resets the entire custom case. Previous events remain inspectable. Restarting the rehearsal removes its saved history after confirmation.

## File contracts

A session uses `koa.workflow/1.0`. It records configuration and events against one library version. Import sessions only from trusted sources. Browser import accepts up to 6 MB. The engine allows 250 editions, up to 3,000 events per edition and 5,000 overall. Reference cases support up to 35 extra steps. A custom workflow supports up to 80 steps. A compact example follows.

```json
{
  "format": "koa.workflow/1.0",
  "id": "pilote-meubles",
  "editions": [
    {
      "spec": { "rules": ["R2"], "inserts": [], "custom": null },
      "events": [
        { "type": "accept", "id": "D01", "actor": "Anaïs", "note": "B24 has 24 numbered lines and both rooms.", "confirmed": false }
      ]
    }
  ]
}
```

The resolved `koa.plan/1.0` contains stable step IDs, directed edges, topological layers, stage references, active decisions, role mandates, layout instructions, stress prompts and only the pattern, operation and principle definitions used by the plan. It excludes session events. Reference steps use `D`, optional insertions `R`, manual insertions `X` and custom steps `L`. This file is a read model for other tools. Restore a rehearsal with a session file.

## Connecting a Mosaic page

Generate `mosaic-links.json` with `node tools/cli.js mosaic`. Resolve each `href` relative to the folder containing the standalone HTML file. A link ending in `#ksm-roadworks/T4` opens the first original decision in T4. A link ending in `#ksm-roadworks/D12` opens D12 directly. An address selects a step for inspection. The prerequisite checks still apply.

A future Graph adapter can read `steps` and `edges` from the plan. An audit adapter can replay the ordered editions and compare the resulting status with a reported state. A future Orgo integration would need authority for real assignments and a receipt protocol. Konnaxion would need audience-specific projections. The Studio is a local, single-user model. No production adapters, policies, live credentials or professional authorizations are included.

## Acceptance review

- Run the engine suite. It exercises every baseline and rule combination, premature joins, selective invalidation, checkpoint confirmation, malformed input and all five starter families.
- Review actual authority, consent, data minimization, escalation and denial with the people involved. A role label in a file provides no authentication.
- Pilot one transition at a time. Compare work and waiting time separately, collect reports from both sides, and stop a rollout on an unresolved material error.
- Preserve external evidence and versioned inputs in the responsible system. A mutable JSON file is a design record and offers no tamper protection.

## Generated examples (1.2)

The explicit input format `koa.compose/1.0` is described in [composition.md](composition.md). A generated custom session adds an optional `custom.composition` input to the existing session container. Replay recompiles the protected graph and rejects unexpected owner, dependency, pattern or checkpoint changes. A `recover` event references the affected step and requires the pending recovery task's actor, a note and explicit confirmation. Recovery tasks are derived deterministically from events; no additional mutable task database or external state is implied.

The plan includes the composition input, source references and dependency reasons. The separate `koa.public-notice/1.0` projection excludes full workflow and event details. Do not publish the plan or session as a resident view. Older reference case and ordinary custom exports remain byte-compatible.
