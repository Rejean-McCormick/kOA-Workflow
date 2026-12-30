# Five journeys per role

Open `kOA-Workflow-Studio.html`, choose **500 journeys** and search for a name, task, role or reference. The directory has 10 sectors and 100 roles. A role code such as `W021` finds its five journeys. A full code such as `W021-03` opens one. The same references work as standalone URL fragments. The older `#W021/D01` format still selects an original role decision.

Use **Incident** to jump to a suspended step. Follow **Next** to see when the missing information reaches its destination. A resumption makes the step available. Acceptance still requires evidence and, when indicated, explicit confirmation. **Resolution** finishes the example. **Correction** reopens a piece of accepted work and shows which downstream decisions have to be taken again. **Layout** follows the handoffs and **History** shows the sequence of events.

Choose **Take over here** to work on a personal copy. The example, your attempt, the original role exercise and the custom editor are separate. The standalone edition uses a local key per reference if browser storage is available. Inside Wormhole, attempts stay in the current frame until the tab closes, the page reloads or the profile changes. Use **Files → Save session** to keep a copy. Keep the reference in the filename so the role exercise and the guided attempt can be distinguished on reimport.

Titles, role names and navigation are bilingual. The simulated evidence and work notes are in French. Use fictional data. The limits shown for sharing information describe a proposed workflow for review with practitioners.

## Maintenance

- `data/journeys.json` is the source of the 500 guided stories. Each role has one original graph with rule R1 and four additional five-step exercises using existing Studio patterns. The four additional structures model parallel work, independent checking, successive handoffs and correction before transfer.
- Each story has one complete `koa.workflow/1.0` book. The suspended example is a prefix of this book and the correction is a replay with one additional reopen event. The same workflow engine validates all three states. An index entry contains an immutable reference, bilingual titles, a starting question, an audience limit and display labels keyed by decision.
- `src/journeys.js` implements the directory, timeline, per-reference attempts and local interaction with the engine. `src/journeys.css` styles the views. `tools/build.js` embeds them in the standalone HTML.
- Build with `node tools/build.js`. Test with `node --test tests/journeys.test.js tests/roles.test.js tests/engine.test.js`. When updating Wormhole, copy the resulting standalone file into the other repository under `studio/kOA-Workflow-Studio.html` and run its build and navigation tests.
- The original 100 role records, 14 workshops and engine format are unchanged. No remote services, data synchronization or live business transactions are involved.
