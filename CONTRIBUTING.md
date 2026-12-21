# Contributing to kOA-Workflow

Start with a case that exposes a problem. Tell the story in one sentence, name the role and show which step is blocked or misleading. Use fictional information throughout.

## Choose the right source

| Change | Source |
| --- | --- |
| Reusable design rule or action | `data/principles.json` or `data/operations.json` |
| Pattern, input requirements or recovery | `data/patterns.json` |
| Role exercises and employment sources | `data/roles/W*.json`, `data/quebec-2024.json` and `src/roles.js` |
| Role index and printable atlas | `tools/role-index.py`, `tools/atlas.py` and `src/directory.js` |
| Reference decision, actor or link | `data/cases.json` and `data/mapping.json` |
| Furniture pilot | `data/furniture.json` and `data/furniture-map.json` |
| Optional case conditions | `data/rules.json` |
| New custom starting point | `data/recipes.json` |
| Readiness, versioning or replay | `src/engine.js` |
| Browser interface | `src/index.html`, `src/app.js` and `src/style.css` |
| Codex chapters or generated reference | `docs/chapters.txt` and `tools/codex.py` |
| Wiki | `wiki/` and `tools/wiki.js` |

## Keep the graph explainable

- Keep IDs stable across wording changes. Identify a decision using both its case and its local ID.
- Give every dependency a reason. Ask what evidence the next person would lack if the previous step were skipped.
- Keep one recovery path with a named actor. Use a reopen event for rework. Cycles in prerequisites are invalid.
- Check a successful route, a premature attempt, a correction and an unaffected branch. Add an executable example in `tests/`.
- Preserve the original workshop text when changing the proposed interpretation. Distinguish an externally sourced requirement from a design proposal.

## Verify from the repository root

```sh
npm run build
npm run check
node tools/cli.js replay examples/shipping-delay-session.json
```

Regenerate affected examples and printed materials with the commands in the [Studio guide](docs/studio.md) and [publication notes](docs/publishing.md). Update the relevant tests, counts, links and reference documents together when adding a family or case. Check that the review still distinguishes simulated behaviour from field results.

Include the changed case IDs, rationale, verification steps and any untested assumptions in the pull request. Do not include real records, private session exports or credentials.
