# Working in kOA-Workflow

Read the [README](README.md), [contributor guide](CONTRIBUTING.md), [file contracts](docs/contract.md) and [Studio guide](docs/studio.md). The [AI design brief](wiki/AI-Design-Brief.md) is a prompt for reviewing an exported workflow.

- Workflow owns the role cases, decision graphs, patterns and local rehearsal. Preserve stable case, decision, pattern and journey IDs. Keep guided journeys, original decisions, optional interruptions and composed examples identifiable in their own collections.
- Edit Studio sources in `src/`, domain inputs in `data/` and test fixtures in `examples/` or `tests/`. Use fictional data. Preserve graph prerequisites, actor confirmation, evidence provenance and selective invalidation. Review what can continue after a refused handoff or correction.
- Keep the `#W071/D03/orkestra` reference compatible with `#W071/D03`. The launcher reference opens a decision and provides a return instruction. Studio owns its local state and sends no rehearsal data across the link. Consult [the OrKestra navigation guide](docs/orkestra-navigation.md) and coordinate any embedded artifact change with Wormhole's owner.
- Use Node.js 24. Run `npm run build` to regenerate the standalone HTML and `npm run check` to exercise the Node suite, including all 500 journey replays. For browser-facing changes, run `node tools/composition-browser-smoke.js` with Playwright and Chromium. Set `CHROME_BIN` when supplying Chromium. Record the checks and any gaps.
- Edit canonical wiki Markdown in `wiki/`. Review the exported changes against the separate wiki checkout, including local source-review notes. Follow the [publishing guide](docs/publishing.md) for wiki export and authorized publication.
