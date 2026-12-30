# Validation and Field Testing

Begin with one transition whose outcome a worker can verify. A passing simulation establishes that a dependency rule behaves as written. A separate field test is needed to discover whether the rule helps the team.

## Run a tabletop exercise

| Test | What to observe |
| --- | --- |
| Start without a prerequisite | A direct link shows what is missing. The decision stays unavailable. |
| Switch shifts | The incoming worker can find the correct case, active version and last accepted item. |
| Correct an earlier fact | Dependent decisions reopen. Independent evidence survives. |
| Lose an external resource | A hold has a reason, a named owner and a way to resume. |
| Change the audience | The proposed view names the fields needed by the recipient and identifies private details to omit. Test actual access enforcement in the responsible system. |

## Compare two routes

Take a fictional inspection issue and prepare a current drawing plus an older copy. Try finding the correct drawing through the document library, then through a direct link from the issue. Alternate which route people try first. Use similar cases and record interruptions.

Track time spent searching, transitions between sections, retyped values, incorrect revisions opened and time spent recovering. Record any extra work transferred to another team. Reject a route that makes the wrong revision appear active, even if it is faster.

## Record the decision

Document the owner, date, case type, sample size, exclusions, baseline, proposed route and observations. Review discrepancies with affected workers. Agree on a condition for reversing the change before adopting it.

For software checks, run `npm run check`. The engine suite covers all 448 reference combinations, includes 672 attempts to proceed before a join was complete and checks 410 targeted reopenings. The 56 stress prompts are facilitator exercises and require separate review.

Return to [Designing workstations](Designing-Workstations.md) or [Home](Home.md).


<!-- orkestra-workflow-navigation-20261229:begin -->
## 29 December 2026 — OrKestra navigation test scope

The prepared bridge retained Workflow 1.2.1 source roles, patterns and engine. It passed 29 Workflow engine, role, composition, journey and embedded-controller tests plus five launcher navigation tests checking 309 models, all 100 W roles and 595 D links. The local standalone HTML was deterministically rebuilt from the reviewed snapshot. Tests use a Node DOM harness and local Python functions, not an actual Windows desktop/browser; verify the UI once after installing. They do not establish deployment, owner contract adoption, real assignment authority or production release acceptance.
<!-- orkestra-workflow-navigation-20261229:end -->

## 30 December 2026 — current local validation

With Node.js 24, `npm test` passed all 34 tests. The suite includes two tests that check the five journeys for each role and replay all 500 through the existing engine.

The Chromium smoke test opened the standalone Studio at `#W071/D03/orkestra`, selected D03 and showed **Return to OrKestra**. It also exercised the workshop and composition rehearsals. Run `node tools/composition-browser-smoke.js` from the project root with Playwright and Chromium. Set `CHROME_BIN` if supplying a local Chromium executable. These checks validate the local rehearsal and reference link. Owner authorization, native execution and production admission have separate gates.
