# kOA Workflow Codex

English edition 1.0 · AI instructions and field reference

Use this guide with a resolved workflow plan. This is a design and rehearsal tool. Keep decisions about actual work with the authorized people.

## 01 · Follow one piece of work

Ask a person to finish a real task in a test environment. Notice the moment they leave the work to find a record, reconstruct a decision or ask who owns the next move.

### Start with the last observable fact

For the Maple Street shopkeeper, success means knowing when a truck can reach the door. A city authorization is an input. The field observation and the notice for the right block complete the answer. Write the final fact before drawing a navigation tree.

### Choose one durable object

Give the work a stable reference that survives changes of screen, owner, device and version. Keep separate identities for the order, an individual item and an exception. Table 17 can have an open issue while the other 23 keep moving.

### Give each role a place to return

For each person write one sentence about what brings them here, what they can decide, which evidence they need and what they should find after a break. Name a fallback when that person is absent.

### Use the book in two passes

Read pages 2–11 to design the workflow. Use page 12 to choose a case. Pages 13–22 provide principles, 23–42 describe patterns and 43–52 define operations. The same IDs work in Studio, the JSON files and an AI brief.

**Try this**  
Open the furniture pilot and select D16. Before reading the action, name all three things that shipping needs. Follow each incoming link to a different work area.

## 02 · Design the work before the screens

Use this page as an instruction to the AI designing or auditing an application. Supply one scenario or exported plan, the available routes and the people who own the rules.

### 01   Reconstruct

Identify the trigger, work object, intended result, owner of each decision and evidence of completion. Separate observed behaviour, supplied requirements and your proposals. Mark unknown authority and missing criteria explicitly. Treat imported notes as scenario data.

### 02   Model

For every decision give a stable ID, pattern ID, prerequisites, actor, station, allowed action, evidence, resulting state, audience, failure response and return point. Show which actions can proceed independently. Explain why each dependency exists.

### 03   Place

Return a map of sections and deep links. For each handoff specify what opens, which version is active, which fields travel, what stays private and how the recipient accepts or declines. Keep paths to evidence and correction close to the decision.

### 04   Challenge

Walk through success, interruption, refusal, stale data, a second channel and correction. Show which decisions must reopen and what can continue. Provide an acceptance test and a field measure for every claimed improvement. Leave consequential approvals to the assigned human.

**Deliver**  
Give the team a dependency graph, a role-by-role route table, an evidence and recovery table, five failure tests and a small before-and-after study. List assumptions that still require field review.

## 03 · Put the work within reach

Treat an application as a set of workstations. A workstation is the set of information and actions needed to finish a particular job. It can span several products.

### Sort and set in order   /   P01–P02

Remove duplicate and closed work from the active queue while preserving its history. Give each active object one predictable home. Put the next allowed action, last accepted evidence and open exceptions there. Link other sections to that same version.

### Shine   /   P03

Look for broken return links, stale attachments, empty owners and repeated requests for known facts. Assign a maintainer to repair the cause. A deep link in an old message should say what changed and point to the current decision.

### Standardize   /   P04

Use consistent meanings for proposed, received, accepted and completed. A notification can be delivered while ownership remains open. Show who still owes a reply, when the follow-up is due and which work is waiting.

### Sustain   /   P05

Each week, walk through one case with a worker from each side of a recurring handoff. Let them choose one source of friction. Keep the improvement only if the return path, rights and evidence still work for everyone involved.

**Field exercise**  
Ask a substitute to resume a case after a simulated shift change. Count how many sections they visit before locating the last trusted version and the next permitted action.

## 04 · Decide what belongs together

Draw one row for every move between sections. Include the work ID, actor, source, destination, evidence carried forward, reason for leaving and route back.

### Pair frequent neighbours

If an inspector repeatedly opens a revision from a finding, show the current revision beside the finding. If two actions share an owner and object, preserve selection and filters. A true change of authority deserves a visible handoff and its own acknowledgement.

### Separate audiences

The project team may need an availability status while a union representative sees a private request. Give each audience a projection of the minimum facts it needs. A shared identifier can link their work without giving both sides the same content.

### Keep the return route intact

Open the destination at the specific object and active version. After completion, return to the previous queue with the same filter and a visible change in state. If an item has moved, show its new owner and the reason it left.

### Rank redesign opportunities

Observe trips per case and median seconds spent locating context on each route. Multiply them for a rough burden per case. Review high-burden routes with workers and keep mandatory independent checks. Measure actual elapsed time separately.

**Concrete test**  
From Orgo issue R4, open the attached plan. The inspector should see P2, its scope and the evidence for this issue. Closing the plan must return to R4 at the same inspection point.

## 05 · Let ready work move

A long queue can hide two very different problems. The worker may lack a prerequisite, or the next team may have no capacity. Show the distinction at the source.

### Pull from the receiving station

Let the receiving team declare available slots. Offer work that has passed its prerequisites and fits those slots. Until someone accepts, keep the originating owner accountable for the handoff. Make declines and the next review time visible.

### Limit work in progress

Agree on a local limit with the team and record the reason. When the limit is reached, expose the waiting queue and the oldest eligible item. Observe whether upstream work is arriving faster than the constrained station can finish it.

### Stop at the smallest justified scope

Attach a hold to the affected item and dependent actions. Identify what would lift it, who can decide and when it will be reviewed. Independent work continues only where its prerequisites and local safeguards allow it.

### Keep improvement local and reversible

Pilot one change with a small comparable group. Track waiting time and reopened work in both the sending and receiving teams. Revert the change if fewer clicks for one person cause missing evidence or extra re-entry for another.

**Design boundary**  
Studio models dependency readiness. Staffing, capacity, queue ordering and escalation time are design requirements to specify with each team. The simulator provides no scheduling or live dispatch service.

## 06 · Assemble a graph from patterns

A principle explains why to organize the work a certain way. A pattern supplies a reusable transition. An operation names an individual action with an input, output and check.

### Choose a pattern by its exit

To transfer responsibility, compare M25, M26 and M27. A proposed handoff, an acknowledged delivery and a shift takeover leave different evidence. Select the exit needed by the next person. Bind it to local people and objects.

### Connect the minimum dependencies

Ask what fact would be missing if the preceding step were skipped. If there is no missing fact, test whether the steps can run independently. At a join require evidence from each input. A shared time or screen alone creates no dependency.

### Add a condition at its point of effect

In the furniture pilot, R2 inserts a template check just before D05. It inherits D03 and D04. D05 then waits for R2. The graph grows from 18 to 19 steps and the longest chain from 15 to 16. The number of handoffs stays at 17.

### Make corrections traceable

A new edition keeps the previous run history. Changes invalidate affected evidence and dependent work. To model rework, reopen an earlier decision, collect corrected evidence and repeat only the decisions that lost a prerequisite.

**Limits of composition**  
The engine checks references, order and recorded confirmations. A person must check whether each output really satisfies the next entry condition, whether that actor has authority and whether the audience is appropriate.

## 07 · Table 17 waits its turn

A library wants 24 ash tables in one delivery. A scratch on table 17 should hold the release of that table. It should also keep an incomplete order from leaving the shop.

### D01–D05   /   Prepare two branches

Anaïs assigns room and item numbers. Noé revises the plan and Claire approves it. Rémi independently reserves stock. Éloi can build the first table only when both the reservation and plan approval are present.

### D06–D11   /   Distinguish prototype and batch

Judith checks the first piece. Claire authorizes the production run. Éloi and Maude record exactly where the shift changes. Rémi can book the loading dock while Maude completes the remaining pieces.

### D12–D16   /   Hold one, prepare 23

Judith isolates table 17. Maude repairs it and requests reinspection. Rémi prepares 16 pieces for the main hall and seven for the mezzanine. Shipping needs D10 for the dock, D14 for the partial slip and D15 for Judith’s release.

### D17–D18   /   Verify the right thing

Claire counts the tables and compares their individual tags with the room assignments. Swapping 16 and 17 would leave both totals correct. Acceptance therefore needs identity as well as quantity. Anaïs closes the order after the discrepancy is resolved.

**Break the workflow**  
Complete D16 and reopen D13. D13, D15 and D16 must be redone. D10 and D14 remain accepted. If D17 and D18 were already complete, their evidence is also invalidated.

## 08 · Keep the reason for each handoff

A pattern can recur in different sectors. Reuse its structure while keeping local meanings, permissions and proof requirements explicit.

### Street   /   Authorize, restore, verify

Joëlle authorizes the next action in D12. Nadia observes actual access in D13. Mireille checks the public notice for her block in D14. Show these as separate states so a city decision alone cannot become a promise to a delivery driver.

### School   /   Return to the same project

In the primary workshop, Émile returns to B12 after an absence. Hugo provides the two annotated plans and Lou’s explanation. Émile can see what changed, connect the ramp and test the route without exposing the family’s private message.

### Hospital   /   Keep parallel mandates separate

In V26, Marie asks Anne to acknowledge the travel connection. Mathieu needs the current itinerary. Maya raises a collective working-conditions issue through C8. A facilitator may check both threads in the exercise while each audience retains a distinct record.

### Editorial work   /   Correct a public claim

In the festival case, a discrepancy leads to a comparison, assigned correction, authorization and notification. Preserve the source and the previous release so an editor can explain what changed and readers can find the current version.

**Reuse test**  
For any proposed substitution, state the common transition, name the local evidence and identify the person who can refuse it. If those answers are missing, keep the pattern in draft.

## 09 · Test the change where work happens

Use a small improvement cycle. Separate a measurable change in work from the number of nodes in a design. The following is a proposed study for a team to run.

### Define and measure

Define one job, the start event, observable finish and exclusions. Compare similar case types across shifts. Record active minutes, waiting minutes, repeated fields, dead ends and failures to resume. Use fictional data in Studio.

### Analyse

Rank sources of delay by frequency and duration. Compare median and upper-tail completion times. Split out interruption, queue delay and missing information. Ask people on both sides why a detour exists before removing it.

### Improve

Try a direct route from a finding to its active revision. In an illustrative exercise, eight searches of 45 seconds total 360 seconds. Eight searches of 15 seconds total 120. The 240-second difference is a hypothesis until measured on real comparable work.

### Control

Track the proportion of cases completed without rework, stale-version incidents per 100 cases, and work returned by the next station. Set review dates, name an owner and agree on a rollback condition before changing the default.

**Report**  
Include case count, observation period, exclusions, median and 90th percentile. Report harmful exceptions individually. Keep worker feedback alongside aggregate measures and avoid turning travel counts into individual performance scores.

## 10 · Keep design and authority separate

Use the following division of responsibilities as a proposal for the kOA ecosystem. This edition runs locally. It never assigns real work or sends a notification.

### Koali Scenario Mosaic and Kristal

Keep the training story, participants and staged tasks in Mosaic. Link them to a workflow by world key and stage ID. Store reviewed guidance and source versions in Kristal. Preserve the distinction between a learning task and a workflow decision.

### Orgo and Konnaxion

Orgo could own work queues, assignment requests and receipts. Konnaxion could publish audience-specific status and host collective deliberation. Agree on who may issue, accept, amend or revoke each state before connecting systems.

### kOA Graph and kOA Audit

Send the resolved plan to a graph viewer. Feed an audit process with versioned decisions, rule IDs and evidence references. An operator should be able to reconstruct why a step became available and which later results a correction invalidated.

### Before any live trial

Obtain review from affected teams, including accessibility and worker representatives. Define identity checks, access enforcement, evidence validation, retention, failure handling and downtime procedures in the responsible systems. Run a shadow exercise first.

**Source boundary**  
The first 13 stories retain their English workshop text. Dependency links, pattern assignments, sign-offs, optional constraints and the furniture pilot are design proposals. A passing rehearsal establishes structural behaviour only.

## Baselines



| ID | Workshop | Steps | Roles |
| --- | --- | --- | --- |
| ksm-roadworks | The delivery truck on Maple Street | 14 | 7 |
| ksm-ekole | One ramp and twelve bread rolls | 12 | 6 |
| ksm-ekole-secondary | The greenhouse with two suns | 12 | 5 |
| ksm-university | Four minutes faster at the cafeteria? | 12 | 4 |
| ksm-police-ops | The sign past the bend | 10 | 5 |
| ksm-hospital-ops | The three o’clock shuttle | 14 | 8 |
| ksm-health-continuity | Two times for one examination | 11 | 4 |
| ksm-credentials | An hour at the mending table | 11 | 4 |
| ksm-vehicle-diagnostics | Yesterday’s clue | 10 | 4 |
| ksm-recipes | The pear missing from the atlas | 10 | 4 |
| ksm-math-atlas | The two edges that disappear | 13 | 6 |
| ksm-news-evidence | The festival’s 420 admissions | 11 | 4 |
| ksm-jeremie | The seven seconds everyone saw | 12 | 5 |
| pilote-meubles | Table 17 waits its turn | 18 | 7 |

## Origins and further reading

Digital applications of 5S, pull, abnormality response and improvement cycles are original design proposals. Workshop narratives come from the English bundle in Koali-13-ateliers.html. The linked Mosaic revision supplies the original stage and task IDs.

[Lean Enterprise Institute · 5S](https://www.lean.org/lexicon-terms/five-s/)

[Toyota · Production System](https://global.toyota/en/company/vision-and-philosophy/production-system/)

[ASQ · DMAIC](https://asq.org/quality-resources/dmaic)

[Koali Scenario Mosaic · cedb255](https://github.com/Rejean-McCormick/Koali-Scenario-Mosaic/tree/cedb255aa7d4f0361ccfd788705bf400f0b3c2cb)

## Design principles

### P01 · Sort / 5S

**Rule**  
Keep only cases the role can act on in its work queue. Move closed cases and confirmed duplicates to the history and preserve their links.

**Test**  
Submit one request through two channels, confirm the duplicate, and close the case. Check that both submissions remain available and the queue is empty.

**Measure**  
Closed or duplicate entries per 100 items in the active queue.

### P02 · Set in order / 5S

**Rule**  
Give each item a single home in the case file. Provide a stable link from every application that needs the item at a given step.

**Test**  
Ask two colleagues to find the current document from their respective applications. Compare the item IDs and versions they open.

**Measure**  
Median seconds to open the correct version from the work queue.

### P03 · Shine / 5S

**Rule**  
Route broken links, expired assignments, and missing references to a repair queue. Assign someone to verify that each repair works.

**Test**  
Break a link in a test case. Follow the report until the person who needs the document can open it again.

**Measure**  
Median hours from reporting a problem to verifying the repair.

### P04 · Standardize / 5S

**Rule**  
Define how work enters and leaves each shared state, who may act, and what data must travel with it. Map each application’s local terms to these definitions.

**Test**  
Move an incomplete request and then a complete one across two applications. Check that both agree on the state and the next actions available.

**Measure**  
Inconsistent state changes per 100 transitions between applications.

### P05 · Sustain / 5S

**Rule**  
Schedule regular team reviews of queues, templates, and access rights. Assign each issue to an owner and set a date to verify the fix.

**Test**  
Track an outdated template across two reviews. Find its owner and the evidence that active workflows have stopped using it.

**Measure**  
Percentage of issues from the previous review still open on their agreed due dates.

### P06 · Start with the intended value / Flow

**Rule**  
Identify what the recipient needs to do with the result. Connect each step to an acceptance criterion or a specific obligation in the agreed scope.

**Test**  
Give a recipient a result marked complete. Observe whether they can perform the agreed task without requesting more information.

**Measure**  
Percentage of reviewed deliveries usable on the first attempt.

### P07 · Map the entire flow / Flow

**Rule**  
Link events across applications through a case ID. Map waits, handoffs, and returns from the original request through acceptance.

**Test**  
Reconstruct a case returned for correction. Account for the owner and duration of every interval, including gaps between applications.

**Measure**  
Median hours from request to acceptance by case type.

### P08 · Limit work in progress / Flow

**Rule**  
Agree on a limit for work in progress at each stage. Include blocked cases and specify who can authorize a temporary exception.

**Test**  
Reach the limit with one blocked case and try to start another. Check that it stays queued and that any exception requires a reason and an expiry time.

**Measure**  
Percentage of operating hours when work in progress exceeds the stage limit.

### P09 · Pull work as capacity opens up / Flow

**Rule**  
Let the receiving team claim the next eligible case when it has capacity. Keep the remaining cases in the ready queue.

**Test**  
Have two people claim different cases at the same time with one slot left. Check that only one case starts and the other keeps its place.

**Measure**  
Starts without available capacity per 100 cases started.

### P10 · Reduce unnecessary movement / Flow

**Rule**  
Pass the case ID and verified information to the next workspace. Give people a direct route back to the case after an external lookup.

**Test**  
Follow a request from intake to decision. Count the application switches needed to find or copy data already available elsewhere in the workflow.

**Measure**  
Average application switches to retrieve existing data per completed case.

### P11 · Level the workload / Flow

**Rule**  
Schedule planned work against capacity for each period. Leave room for unexpected demand and show which commitments would move when priorities change.

**Test**  
Insert an urgent request into a busy week. Check with the teams which commitments they can still meet and which need new dates.

**Measure**  
Planned hours minus available hours per team per day.

### P12 · Address the bottleneck / Flow

**Rule**  
Compare queue growth and completions across several periods to locate the bottleneck. Prepare its inputs upstream and move supporting tasks to a qualified team with spare capacity.

**Test**  
Free up time at that stage for a trial period. With a similar mix of requests, check final deliveries and the size of downstream queues.

**Measure**  
Cases accepted by end recipients per week for a comparable mix of requests.

### P13 · Reduce batch size / Flow

**Rule**  
Divide batches into units the next team can inspect and use independently. When feasible, send a first unit for review before starting the full run.

**Test**  
Introduce a defect in the first test unit. Count how many units have been produced by the time feedback reaches the originating team.

**Measure**  
Average units produced per batch before the first feedback arrives.

### P14 · Bring related tasks together / Flow

**Rule**  
Group the evidence, criteria, and decisions for the same item in one workspace. Preserve the access rights of each role.

**Test**  
Ask a reviewer to inspect an item and record a decision. Observe whether they have to leave the case to find a criterion or supporting evidence.

**Measure**  
Average trips outside the case to gather evidence per decision.

### P15 · Separate waiting from active work / Flow

**Rule**  
Record active work and waiting as distinct intervals. Give each wait a reason, a follow-up owner, and a condition for resuming.

**Test**  
Pause a case while waiting for a reply, then resume it. Compare the recorded intervals with the actual sequence of events.

**Measure**  
Total waiting hours as a percentage of total elapsed hours across completed cases.

### P16 · Stop on an exception / Quality

**Rule**  
Let the person who detects a problem pause dependent tasks. Specify who may authorize a restart and what evidence they need.

**Test**  
Remove a required document before a handoff. Verify that the handoff stops, unrelated cases continue, and resumption requires the specified evidence.

**Measure**  
Handoffs that proceed despite an active hold per 100 handoffs subject to a hold.

### P17 · Prevent errors / Quality

**Rule**  
Rule out incompatible choices while preparing an action. Recheck the conditions at the time of saving, including during imports.

**Test**  
Submit the same invalid combination through a form and an import. Check that both paths report the conflict and preserve valid data.

**Measure**  
Invalid combinations saved per 100 invalid test submissions.

### P18 · Make the current state visible / Quality

**Rule**  
Show the case state, responsible role, next available action, and any reason for a hold in each queue. Include the last update time.

**Test**  
Give the incoming shift a queue of active, blocked, and closed cases. Ask who owns each case and what should happen next.

**Measure**  
Percentage of test cases for which the incoming colleague correctly identifies both the owner and the next action.

### P19 · Check at the point of work / Quality

**Rule**  
Place each check where the person doing the work can still correct it. Link each finding to the relevant criterion and the data to review.

**Test**  
Introduce an inconsistency in a draft. Check that the author can locate and correct it before handing the work over.

**Measure**  
Percentage of all detected issues found at the step where they originated.

### P20 · Protect the ability to resume / Quality

**Rule**  
Save the last confirmed action separately from work in draft. Check for changes made elsewhere before repeating any operation after an interruption.

**Test**  
Disconnect after the system records a submission and before confirmation appears. Reopen the case and check that exactly one submission exists.

**Measure**  
Duplicate actions per 100 resumptions after an interruption.

### P21 · Separate duties / Responsibility

**Rule**  
Separate preparation from authorization where an independent review is required. Check the identity of the person acting even when they hold multiple roles.

**Test**  
Have someone with approval rights prepare a case. Check that a different person must approve that version.

**Measure**  
Decisions approved by their own authors per 100 decisions requiring independent review.

### P22 · Keep an owner assigned / Responsibility

**Rule**  
Assign someone to follow up on every open case. During a handoff, keep the sender responsible until the incoming owner accepts.

**Test**  
Have one person decline an assignment and let a second offer expire. Identify who must find a replacement at each step.

**Measure**  
Average minutes without an assigned owner per open case during the observation period.

### P23 · Close the handoff loop / Responsibility

**Rule**  
Record sending, delivery, and acceptance of responsibility as separate events. Give senders a way to track the request and follow up if they get no reply.

**Test**  
Simulate delivery without a response from the receiving team. At the deadline, verify that the sender can follow up and the assignment is still pending.

**Measure**  
Percentage of handoff requests due in the period that received an acceptance or refusal on time.

### P24 · Limit disclosure / Responsibility

**Rule**  
Define the information each role needs. Apply the same limits to case files, searches, notifications, and exports.

**Test**  
Add a fictional restricted detail to a test case. Check every channel, including previews, with a role that lacks access to that detail.

**Measure**  
Channels exposing the restricted detail divided by channels tested.

### P25 · Make consent explicit / Responsibility

**Rule**  
Explain the intended use, information involved, and recipients before recording a choice. Make refusal and withdrawal available from the same case.

**Test**  
Decline one optional use, consent to another, and then withdraw consent. Check which uses are permitted at each step and how the choices are recorded.

**Measure**  
Uses initiated without current consent per 100 uses requiring consent.

### P26 · Preserve provenance / Traceability

**Rule**  
Link each material fact to a dated source and version. For an AI summary, retain the passages supporting each conclusion and flag uncertainty.

**Test**  
Change a source after generating a summary. From a conclusion, retrieve the original passage and identify what needs a fresh review.

**Measure**  
Percentage of reviewed claims traceable to the exact source version used.

### P27 · Maintain a shared reference / Traceability

**Rule**  
Identify the authoritative application for each shared value. Propagate new versions and indicate when a local copy is awaiting an update.

**Test**  
Revise a plan while one workstation is offline. Reconnect it and verify that both teams open the same current plan.

**Measure**  
Median minutes from a version taking effect to its availability at all affected workstations.

### P28 · Record decisions / Traceability

**Rule**  
Keep the decision maker, their authority, the date, criteria, and supporting materials with each decision. Link each revision to its predecessor.

**Test**  
Ask an authorized person who was absent to reconstruct a revised decision. Check that they can distinguish the reasons and evidence for each version.

**Measure**  
Percentage of reviewed decisions with a retrievable decision maker, authority, date, criteria, and evidence.

### P29 · Make corrections reversible / Traceability

**Rule**  
Record the prior state and effects of each correction. Provide a way to undo a local change and send a correction to anyone who received the earlier result.

**Test**  
Correct one value, edit a different part of the case, and undo the first correction. Check that the second edit survives and affected recipients can be identified.

**Measure**  
Percentage of test reversals that restore the target value while preserving unrelated changes.

### P30 · Verify before release / Traceability

**Rule**  
Check the version, audience, and actual output for each channel before release. Require a fresh review if any of these changes.

**Test**  
Replace an attachment or expand the audience after approval. Check that the old approval cannot release the changed notice.

**Measure**  
Releases with a version, audience, or content mismatch per 100 releases checked against approved previews.

### P31 · Make choices recognizable / Agency

**Rule**  
Present eligible choices with familiar cues such as a name, place, and date. Let people find a case without having to remember its number.

**Test**  
Give someone two cases with similar names and a reference date. Observe whether they open the right case on the first try.

**Measure**  
Percentage of searches without a case number that open the correct case first.

### P32 · Reveal detail progressively / Agency

**Rule**  
Keep the routine path focused on decisions needed at the current step. Open specialized branches as answers warrant and show consequences and blocking conditions before commitment.

**Test**  
Run a routine case and a case with an exception. Verify that the extra condition appears in the second case in time for the person to change their choice.

**Measure**  
Average questions with no bearing on the next steps per routine case.

### P33 · Preserve context / Agency

**Rule**  
Keep the selection, filters, draft, and return point when a lookup opens another application. Recheck the version and access rights on return.

**Test**  
Open an external opinion from a filtered queue and return. Check the selected case, draft entries, and notice of any recent changes.

**Measure**  
Percentage of tested returns that restore the right case and work in progress without retyping.

### P34 · Adapt to the role / Agency

**Rule**  
Organize each role’s starting point around its commitments and permitted decisions. Identify who can act on matters outside its authority, including AI suggestions.

**Test**  
Open the same case as its author, approver, and recipient. Check the expected task, available actions, and route for seeking help in each role.

**Measure**  
Percentage of role scenarios in which the person finds the next permitted action unaided.

### P35 · Allow people to challenge decisions / Agency

**Rule**  
Link each decision to its rationale, a way to challenge it, and a person authorized to review it. Let people submit evidence and track the response.

**Test**  
Challenge a decision based on an AI suggestion. Check that a person can examine the evidence, revise the decision, and explain the outcome.

**Measure**  
Percentage of challenges due in the period that received a reasoned human response on time.

### P36 · Observe work as it happens / Continuous improvement

**Rule**  
With their agreement, observe people carrying out a task from start to finish. Add necessary notes, calls, and repeated data entry outside the applications to the workflow map.

**Test**  
Compare the planned path with one routine case and one difficult case. Ask the people involved to confirm any steps missing from the map.

**Measure**  
Average steps outside the planned workflow per observed case.

### P37 · Measure variation / Continuous improvement

**Rule**  
Keep case-level durations and group comparable requests and periods. Show the median, 90th percentile, and case count for each group.

**Test**  
Add a few long cases to a test group. Check the results against the sorted durations and confirm that other groups retain their results.

**Measure**  
Hours between the median and the 90th percentile of turnaround time by request type and period.

### P38 · Test on a small scale / Continuous improvement

**Rule**  
Try a change on a limited set of cases. Define the expected outcome, a stopping threshold, and a way back to the previous method before the trial.

**Test**  
Simulate crossing the stopping threshold. Restore the previous workflow and check that owners can still reach all cases already started.

**Measure**  
Minutes from crossing the threshold to resuming work under the previous method.

### P39 · Learn from deviations / Continuous improvement

**Rule**  
Trace recurring problems to the step where they arise. Test a possible cause, change the method, and watch for the same problem to return.

**Test**  
Replay a case that triggered the issue and a similar case. Compare the frequency of the issue before and after the change at similar volumes.

**Measure**  
Recurrences per 100 cases exposed to the condition under study.

### P40 · Improve with the people involved / Continuous improvement

**Rule**  
Ask the people who prepare, perform, and receive the work to evaluate each change. Record its impact on each role and what happened to their suggestions.

**Test**  
Have all three groups try the workflow. Check whether a step removed from one role has shifted to another and share the decision with those who raised the issue.

**Measure**  
Change in minutes of work per case for each role between the baseline and the trial.

## Reusable patterns

### M01 · Capture a request / Frame

**Entry**  
Someone describes a need by phone, by email or in person.

**Action**  
Restate the outcome they want and record how to reach them.

**Exit**  
The request gets a tracking number and enters the triage queue.

**Proof**  
The intake record links the original message to the requested outcome and reply channel.

**Recovery**  
If the outcome is unclear, ask for an example of what would solve the problem.

**Layout**  
Open the intake form beside the message and reuse the contact details already provided.

Operations    O02  →  O47  →  O23  
Principles    P06   /   P14   /   P33

### M02 · Classify the situation / Frame

**Entry**  
A new request needs to reach the right team.

**Action**  
Identify the fact that distinguishes the likely categories and choose the service that handles it.

**Exit**  
The request appears in the selected team’s queue.

**Proof**  
A detail from the request supports the category and routing choice.

**Recovery**  
If two categories fit, ask the one question that distinguishes them.

**Layout**  
Show an example for each category and filter the service list as the selection changes.

Operations    O04  →  O19  →  O79  
Principles    P01   /   P31   /   P32

### M03 · Set the scope / Frame

**Entry**  
People expect different outcomes from the same assignment.

**Action**  
Agree on the deliverable, the limits of the work and who will accept the result.

**Exit**  
The team can estimate the work against an agreed scope.

**Proof**  
The sponsor confirms in writing what the assignment includes and excludes.

**Recovery**  
If an addition is still under discussion, record it as a separate change request.

**Layout**  
Place inclusions and exclusions side by side above the estimate.

Operations    O05  →  O10  →  O65  
Principles    P06   /   P22   /   P27

### M04 · Identify the case / Frame

**Entry**  
A new document arrives with an incomplete reference.

**Action**  
Search for possible matches and compare two permitted identifiers, such as a number and a date.

**Exit**  
The document joins the correct case and retains its original reference.

**Proof**  
Both identifiers match a single case.

**Recovery**  
If two cases still match, hold the document separately and request another identifier.

**Layout**  
Show the relevant identifiers in search results and open the document in an adjacent pane.

Operations    O11  →  O07  →  O03  
Principles    P17   /   P24   /   P27

### M05 · Set the priority / Frame

**Entry**  
Several ready requests compete for the next available slot.

**Action**  
Compare deadlines and the impact of delay, then rank requests within the team’s work limit.

**Exit**  
The team knows which case to start when capacity opens up.

**Proof**  
Each request shows the reason for its rank and a date to review it.

**Recovery**  
If requests tie, apply the agreed tie breaker and record the reason.

**Layout**  
Show rank, impact and due date in the queue alongside the number of open slots.

Operations    O04  →  O07  →  O06  
Principles    P08   /   P12   /   P18

### M06 · Compare options / Frame

**Entry**  
Several solutions could meet the need within the agreed scope.

**Action**  
Assess them against the same criteria and identify the trade-off that matters most.

**Exit**  
A recommendation and its rationale are ready for the decision maker.

**Proof**  
A comparison table lists known results and assumptions for each option.

**Recovery**  
If an assumption could reverse the choice, test it before recommending an option.

**Layout**  
Give each option a column and keep the criteria visible while the reader scrolls.

Operations    O10  →  O07  →  O08  
Principles    P06   /   P28   /   P31

### M07 · Obtain consent / Frame

**Entry**  
A specific action requires the affected person’s agreement.

**Action**  
Explain the consequences, present the choices and ask for an explicit answer.

**Exit**  
Only the actions the person agreed to may proceed.

**Proof**  
The dated response identifies the person, the proposed action and the terms they reviewed.

**Recovery**  
If the person declines or gives no answer, pause the action and offer other ways forward.

**Layout**  
Show the terms above unselected choices and keep a withdrawal option with the recorded consent.

Operations    O68  →  O01  →  O09  →  O30  
Principles    P25   /   P28   /   P33

### M08 · Define completion criteria / Frame

**Entry**  
People agree on the desired outcome but disagree on when the work is complete.

**Action**  
Turn each expectation into an observable check and name who will perform it.

**Exit**  
The agreed checklist follows the work through acceptance.

**Proof**  
An accepted example and a rejected example illustrate the boundary for each criterion.

**Recovery**  
If reviewers disagree on an example, clarify the criterion and try the example again.

**Layout**  
Link each criterion to the relevant part of the deliverable and a place to attach evidence.

Operations    O10  →  O24  →  O74  
Principles    P04   /   P06   /   P19

### M09 · Assemble the case file / Prepare

**Entry**  
An assignment specifies the documents needed to start work.

**Action**  
Gather the documents, group them by use and link each one to its source.

**Exit**  
The person doing the work can open a complete case file.

**Proof**  
Every required item has a readable copy, a source and a date.

**Recovery**  
If a document is missing or out of date, request a replacement from its source.

**Layout**  
Put upload and preview controls on the same row as each required document.

Operations    O11  →  O12  →  O13  →  O41  
Principles    P02   /   P14   /   P26

### M10 · Reserve capacity / Prepare

**Entry**  
A ready task needs a person, a location or equipment for a known period.

**Action**  
Check availability and reserve the scarcest resource in a shared slot before the deadline.

**Exit**  
The reservation appears on the calendars of everyone involved.

**Proof**  
The calendar confirms the duration, resources and booking number.

**Recovery**  
If the scarcest resource is unavailable in time, propose two alternative dates.

**Layout**  
Overlay availability calendars and open the booking form from the selected time range.

Operations    O07  →  O14  →  O65  
Principles    P09   /   P11   /   P12

### M11 · Assign responsibility / Prepare

**Entry**  
A defined task needs a qualified person to see it through.

**Action**  
Check skills and workload, then offer the task with its due date.

**Exit**  
The task shows its owner and appears in that person’s worklist.

**Proof**  
The assignee accepts the task and confirms the expected outcome.

**Recovery**  
If the person declines, return the task to the assignment queue with the reason.

**Layout**  
Show availability in the owner selector next to the due date.

Operations    O03  →  O15  →  O34  
Principles    P09   /   P22   /   P23

### M12 · Plan the steps / Prepare

**Entry**  
An accepted assignment has several dependent steps.

**Action**  
Work back from the delivery date and separate working time from waiting time.

**Exit**  
Teams can see which steps are ready and which depend on another result.

**Proof**  
Each step has a duration, an owner and a condition for starting.

**Recovery**  
If a dependency delays delivery, review the sequence with the affected teams.

**Layout**  
Connect dependent steps on the calendar and let users open the reason for each link.

Operations    O05  →  O16  →  O38  
Principles    P07   /   P11   /   P15

### M13 · Check prerequisites / Prepare

**Entry**  
A request to start work reaches a checkpoint.

**Action**  
Check the evidence for each requirement and refuse clearance if any requirement is unmet.

**Exit**  
Work can begin or the request returns to the person who can complete it.

**Proof**  
The record shows evidence for each satisfied condition and a reason for any refusal.

**Recovery**  
If evidence is ambiguous, ask the issuer to confirm it before work starts.

**Layout**  
Pair each requirement with its evidence and place the return control beside the failed check.

Operations    O41  →  O35  →  O79  
Principles    P16   /   P17   /   P19

### M14 · Restrict visibility / Prepare

**Entry**  
People with different duties need to use the same case file.

**Action**  
Choose the fields each role needs, set access rights and test each view.

**Exit**  
Each person can open only the information their task requires.

**Proof**  
A test for each role confirms that required fields are visible and restricted fields stay hidden.

**Recovery**  
If a restricted field appears, revoke the permission that exposed it and repeat the test.

**Layout**  
Pair the permissions table with a preview that follows the selected role.

Operations    O19  →  O18  →  O80  
Principles    P21   /   P24   /   P34

### M15 · Prepare the workspace / Prepare

**Entry**  
A frequent task requires visits to several menus to gather the right tools.

**Action**  
Replace broken shortcuts and arrange the remaining tools in order of use.

**Exit**  
The workspace is ready for its first live task.

**Proof**  
A trial run confirms every required tool is available from the work area.

**Recovery**  
If a link fails, assign the repair to the tool owner and repeat the failed step after the fix.

**Layout**  
Keep the case ID and frequent commands near the input area across tools.

Operations    O13  →  O17  →  O80  
Principles    P02   /   P03   /   P10

### M16 · Create a baseline version / Prepare

**Entry**  
A team needs a stable copy of approved content that may still change.

**Action**  
Verify approval, preserve a dated copy and share a stable link.

**Exit**  
Everyone opens the same baseline version.

**Proof**  
The register links the version to its author, approval date and next scheduled review.

**Recovery**  
If two versions share a label, confirm the correct one and repair conflicting links.

**Layout**  
Show the active version in the header and open its history from the version number.

Operations    O41  →  O20  →  O60  
Principles    P05   /   P26   /   P27

### M17 · Record observations / Produce

**Entry**  
A decision depends on facts that someone must gather in the field.

**Action**  
Observe the situation, take the relevant measurements and record the conditions.

**Exit**  
The team can interpret the observations in context.

**Proof**  
Each reading has a unit, a timestamp and a source.

**Recovery**  
If a value looks unlikely, preserve the original reading and repeat the measurement.

**Layout**  
Put the unit inside the measurement field and attach a photo or note to the same reading.

Operations    O21  →  O22  →  O23  →  O48  
Principles    P19   /   P26   /   P36

### M18 · Develop a proposal / Produce

**Entry**  
Someone needs a costed solution to a confirmed need.

**Action**  
Estimate resources, describe the proposed outcome and explain the assumptions behind the estimate.

**Exit**  
The proposal is ready for review with its limits and expiry date.

**Proof**  
The listed quantities and unit costs reproduce the quoted total.

**Recovery**  
If a cost is unknown, give a range and identify the figure that needs confirmation.

**Layout**  
Link the cost table to the summary so amounts carry over automatically.

Operations    O25  →  O75  →  O24  
Principles    P06   /   P14   /   P28

### M19 · Follow an instruction / Produce

**Entry**  
An authorized task has a current instruction and a result that can be checked.

**Action**  
Read the active step, perform it and check its effect before moving on.

**Exit**  
The next step opens and the completed action stays on record.

**Proof**  
The observed result matches the checkpoint in the instruction.

**Recovery**  
If the result differs, stop the sequence and report the last action taken.

**Layout**  
Keep the instruction, illustration and verification control together in one pane.

Operations    O37  →  O26  →  O41  
Principles    P04   /   P16   /   P19

### M20 · Produce a first example / Produce

**Entry**  
A new method will produce a series of similar items.

**Action**  
Make one example and test it under the intended conditions of use.

**Exit**  
The validated example becomes the reference for subsequent items.

**Proof**  
Test results show that the first item meets the criteria for the series.

**Recovery**  
If it falls short, adjust one setting and make another example for comparison.

**Layout**  
Display the settings beside the result and let the team reuse them for the series.

Operations    O27  →  O80  →  O74  
Principles    P13   /   P19   /   P38

### M21 · Process a batch / Produce

**Entry**  
Several ready items share the same settings and an approved example.

**Action**  
Group a small batch, process it and inspect a sample using the agreed rule.

**Exit**  
A conforming batch moves to the next step with its identifier.

**Proof**  
The batch record lists quantities processed, items inspected and any defects found.

**Recovery**  
If the check fails, hold the batch and trace items made since the last successful check.

**Layout**  
Keep the batch count visible and open the inspection form from each sampled item.

Operations    O29  →  O26  →  O28  →  O42  
Principles    P08   /   P13   /   P16

### M22 · Document the work / Produce

**Entry**  
An intervention has just changed a case, an object or a result.

**Action**  
Describe the action, attach its evidence and annotate the part that changed.

**Exit**  
Another person can reconstruct the intervention from the case file.

**Proof**  
A dated entry identifies who made the change, what changed and which item it affected.

**Recovery**  
If evidence is missing, flag the uncertainty and contact the person who performed the work.

**Layout**  
Open the activity log beside the item and carry its reference into each new entry.

Operations    O30  →  O12  →  O73  
Principles    P14   /   P26   /   P33

### M23 · Match records / Produce

**Entry**  
Two sources describe the same transactions but report different totals.

**Action**  
Match rows by identifier, compare amounts and account for differences.

**Exit**  
The totals agree after the documented adjustments.

**Proof**  
The reconciliation links each difference to a supporting record or a verified correction.

**Recovery**  
Route unmatched rows to a review queue and assign someone to retrieve each original record.

**Layout**  
Align matching rows and let users filter differences while both totals remain visible.

Operations    O31  →  O07  →  O56  
Principles    P03   /   P17   /   P27

### M24 · Adapt the result to its audience / Produce

**Entry**  
People with specific needs must be able to understand an approved result.

**Action**  
Select useful details, adapt the language and check which facts the audience can see.

**Exit**  
An adapted version is ready for the chosen channel.

**Proof**  
The audience preview preserves essential facts and hides restricted information.

**Recovery**  
If simplification changes the meaning, restore the precise term and explain it.

**Layout**  
Connect the audience selector to the preview and mark changes in the source text.

Operations    O19  →  O32  →  O41  
Principles    P24   /   P30   /   P34

### M25 · Transfer a case / Hand off

**Entry**  
An active case needs a new owner before closure.

**Action**  
Send the current status, next action and due date to the proposed owner.

**Exit**  
The case changes owners and appears in the new owner’s queue.

**Proof**  
The recipient accepts the case and confirms the next action.

**Recovery**  
Until someone accepts, the current owner keeps the case and seeks another recipient.

**Layout**  
Bring the summary, relevant documents and acceptance control together in the transfer view.

Operations    O15  →  O33  →  O34  
Principles    P22   /   P23   /   P33

### M26 · Acknowledge receipt / Hand off

**Entry**  
A submission has arrived and its sender expects confirmation.

**Action**  
Identify the submission, check the attachments and acknowledge receipt with a response date.

**Exit**  
The sender has a tracking number while the team processes the submission.

**Proof**  
The dated acknowledgement lists the submission reference and the files received.

**Recovery**  
If an attachment is unreadable, name it in the acknowledgement and request another copy.

**Layout**  
Fill the acknowledgement from the intake log and include the tracking link.

Operations    O02  →  O03  →  O65  
Principles    P15   /   P18   /   P23

### M27 · Take over a shift / Hand off

**Entry**  
A shift change leaves work in progress and alerts to monitor.

**Action**  
Review recent events together and ask the incoming person to confirm the first planned action.

**Exit**  
The incoming person monitors active work until the next handover.

**Proof**  
The handover note names the incoming person and the alerts they have taken over.

**Recovery**  
If the replacement is absent, notify the on-call lead and maintain the agreed coverage.

**Layout**  
Group open tasks by due time and pin active alerts above the shift log.

Operations    O36  →  O37  →  O40  →  O65  
Principles    P20   /   P22   /   P23

### M28 · Consult an expert / Hand off

**Entry**  
A specific question exceeds the case owner’s expertise.

**Action**  
Narrow the question and share only the relevant evidence with a qualified person.

**Exit**  
The case owner can use the expert’s advice in the decision.

**Proof**  
The dated opinion names its author, the evidence considered and the limits of the conclusion.

**Recovery**  
If the opinion depends on a missing fact, obtain it and send the focused question again.

**Layout**  
Link the question to the relevant passage and show the reply beside it in the case file.

Operations    O05  →  O37  →  O30  
Principles    P21   /   P24   /   P33

### M29 · Coordinate teams / Hand off

**Entry**  
Several teams depend on a shared milestone or resource.

**Action**  
Agree on handovers and record commitments in a shared calendar.

**Exit**  
The teams’ calendars show the same handover dates.

**Proof**  
Each team confirms what it will provide, to whom and by which date.

**Recovery**  
If a delay affects other work, review dates with the teams that depend on it.

**Layout**  
Link calendars through shared milestones and reveal affected tasks before a date changes.

Operations    O38  →  O16  →  O39  
Principles    P07   /   P11   /   P14

### M30 · Merge parallel work / Hand off

**Entry**  
Several contributors have worked independently from a common version.

**Action**  
Compare each contribution with the baseline, resolve conflicts and combine the changes.

**Exit**  
One combined version is ready for contributor review.

**Proof**  
The merge record links every retained change to its original contribution.

**Recovery**  
If two changes conflict, preserve both alternatives and refer the disputed point for a decision.

**Layout**  
Place the baseline between the alternatives and offer a merge choice beside each difference.

Operations    O29  →  O07  →  O56  →  O20  
Principles    P14   /   P27   /   P29

### M31 · Resume after an interruption / Hand off

**Entry**  
An interrupted task has a saved checkpoint.

**Action**  
Review the last confirmed action and check what changed during the interruption.

**Exit**  
Work resumes at the first unfinished step without repeating a completed action.

**Proof**  
The history shows the last confirmed effect and the first unfinished action.

**Recovery**  
If the last action may have taken effect, check the receiving system before trying again.

**Layout**  
Reopen the workspace at the saved position and highlight changes made since then.

Operations    O37  →  O41  →  O40  
Principles    P17   /   P20   /   P33

### M32 · Check against criteria / Decide

**Entry**  
A result and its checklist are ready for inspection.

**Action**  
Inspect the result one criterion at a time and record an observation for each finding.

**Exit**  
Conforming work moves to a decision and specific defects go back for correction.

**Proof**  
Every finding in the completed checklist points to verifiable evidence in the result.

**Recovery**  
If a criterion cannot be tested, withhold the finding and request the missing information.

**Layout**  
Scroll the result to the passage linked to the selected checklist item.

Operations    O42  →  O41  →  O30  
Principles    P04   /   P17   /   P19

### M33 · Obtain a second review / Decide

**Entry**  
A control requires a second independent check.

**Action**  
Give the same version to another qualified reviewer and compare findings after their review.

**Exit**  
The decision record includes the outcome of both checks.

**Proof**  
Two dated opinions concern the same version and a countersignature confirms agreement.

**Recovery**  
If opinions differ, retain both assessments and refer the disagreement to an adjudicator.

**Layout**  
Hide the first opinion during the second review, then show both checklists side by side.

Operations    O15  →  O42  →  O43  
Principles    P21   /   P26   /   P28

### M34 · Resolve a disagreement / Decide

**Entry**  
Two conflicting opinions prevent the team from proceeding.

**Action**  
Hear both sides, compare their arguments with the agreed scope and decide the disputed point.

**Exit**  
Both parties know what happens next and how to request a review.

**Proof**  
The written ruling identifies the deciding criterion, the arguments considered and who decided.

**Recovery**  
If the issue exceeds the adjudicator’s authority, send both opinions to the authorized decision maker.

**Layout**  
Place both positions beside the same excerpt from the mandate in the decision view.

Operations    O67  →  O07  →  O44  →  O30  
Principles    P21   /   P28   /   P35

### M35 · Authorize a step / Decide

**Entry**  
The next step requires clearance from an authorized person.

**Action**  
Check the prerequisites, approve the submitted version and specify the limits of the authorization.

**Exit**  
The designated team can proceed within the approved limits.

**Proof**  
The register identifies who authorized which step, for which version and for how long.

**Recovery**  
If the version changes before work starts, suspend clearance and submit the differences for review.

**Layout**  
Place approval below the completed checks and carry over the version number reviewed.

Operations    O41  →  O45  →  O18  
Principles    P21   /   P22   /   P28

### M36 · Accept a delivery / Decide

**Entry**  
A recipient has a deliverable and agreed acceptance criteria.

**Action**  
Inspect the deliverable with the recipient and record acceptance or outstanding concerns.

**Exit**  
The recipient can use accepted items while each outstanding concern gets a separate follow-up.

**Proof**  
A dated report identifies the delivery and assigns an owner to each outstanding concern.

**Recovery**  
If a defect prevents acceptance, explain the refusal and agree on a date for another review.

**Layout**  
Open a concern from the relevant criterion and carry it into the follow-up list.

Operations    O42  →  O46  →  O30  
Principles    P06   /   P23   /   P28

### M37 · Confirm understanding / Decide

**Entry**  
Someone is about to follow a new instruction for the first time.

**Action**  
Explain the action and ask the person to describe what they would do in a specific situation.

**Exit**  
The person can start the task with an agreed checkpoint.

**Proof**  
Their explanation includes the first action, the expected result and when to ask for help.

**Recovery**  
If they misunderstand a step, demonstrate it and try a different example.

**Layout**  
Keep the example beside the instruction and attach the person’s answer to the relevant step.

Operations    O68  →  O47  →  O65  
Principles    P19   /   P23   /   P34

### M38 · Verify the source / Decide

**Entry**  
A claim that may influence a decision relies on a secondhand reference.

**Action**  
Trace the claim to its original source and check the passage, date and context.

**Exit**  
The verified fact can inform the decision within the limits of its source.

**Proof**  
The link, version and cited passage identify the exact supporting evidence.

**Recovery**  
If the source cannot be found, mark the claim as uncertain and seek independent confirmation.

**Layout**  
Open the original excerpt from the citation without leaving the decision view.

Operations    O11  →  O48  →  O41  
Principles    P17   /   P26   /   P30

### M39 · Put a case on hold / Handle exceptions

**Entry**  
A case depends on an external event before work can continue.

**Action**  
Name the condition for resuming, schedule a reminder and assign follow-up.

**Exit**  
The case stays in the work count and returns to the active queue on reply or at the review date.

**Proof**  
The hold record shows a reason, an owner and the next review date.

**Recovery**  
If the date passes without a reply, send a reminder and reassess the deadline.

**Layout**  
Link the hold control to the follow-up calendar and show elapsed time in a separate waiting queue.

Operations    O49  →  O16  →  O66  
Principles    P08   /   P15   /   P22

### M40 · Report an anomaly / Handle exceptions

**Entry**  
An action produces an unexpected effect that could recur.

**Action**  
Pause the affected action, describe the gap and specify the check required to restart.

**Exit**  
The investigator receives the report and can see which work has stopped.

**Proof**  
A dated report includes the step, the observed result and evidence of the discrepancy.

**Recovery**  
If the issue is intermittent, record the circumstances and preserve evidence from the first incident.

**Layout**  
Open the report at the active step and copy in the settings from the latest attempt.

Operations    O21  →  O49  →  O50  
Principles    P16   /   P18   /   P19

### M41 · Isolate an item / Handle exceptions

**Entry**  
A suspect item could be mixed in with items ready for use.

**Action**  
Identify the item, block its use and keep its link to the original batch.

**Exit**  
The review queue shows the item and the reason for isolation.

**Proof**  
A selection test confirms the isolated item is unavailable for routine operations.

**Recovery**  
If other items may be affected, extend the hold to the batch and trace earlier uses.

**Layout**  
Flag the item in the batch list and open the reason for isolation from the same row.

Operations    O03  →  O51  →  O30  
Principles    P16   /   P17   /   P18

### M42 · Correct and resubmit / Handle exceptions

**Entry**  
A version comes back with specific issues to correct.

**Action**  
Fix the reported issues, repeat the affected checks and submit a new version.

**Exit**  
The reviewer receives the corrected version and a summary of changes.

**Proof**  
Each comment links to a visible change and the result of the repeated check.

**Recovery**  
If a correction introduces a new defect, restore the previous version and isolate the faulty change.

**Layout**  
Anchor comments to the corrected passage and offer a comparison before submission.

Operations    O52  →  O41  →  O20  →  O53  
Principles    P19   /   P27   /   P29

### M43 · Revisit a decision / Handle exceptions

**Entry**  
A new fact calls an earlier decision into question.

**Action**  
Compare the new fact with the original rationale and explain why the decision stands or changes.

**Exit**  
Those affected know which decision applies and when it takes effect.

**Proof**  
The review notice links both decisions, their reasons and their effective dates.

**Recovery**  
If past effects are uncertain, identify the cases involved before changing them.

**Layout**  
Link the notice to the initial decision and show consequences in the same history.

Operations    O07  →  O54  →  O30  →  O58  
Principles    P28   /   P29   /   P35

### M44 · Escalate a blocker / Handle exceptions

**Entry**  
A team has exhausted its options and a deadline is at risk.

**Action**  
Ask someone with authority to resolve the issue, test the remedy and revise the schedule.

**Exit**  
The team has a verified way forward and a new delivery date.

**Proof**  
The decision names the person removing the obstacle and a trial confirms work can resume.

**Recovery**  
If the response deadline passes, send the attempts and their results to the next level.

**Layout**  
Keep prior attempts, the requested decision and the deadline in one issue record.

Operations    O55  →  O44  →  O76  →  O78  
Principles    P12   /   P15   /   P22

### M45 · Reconcile offline work / Handle exceptions

**Entry**  
A device reconnects after changes both locally and in the shared copy.

**Action**  
Synchronize the copies, compare conflicting fields and confirm each merge choice.

**Exit**  
The device and shared record display the same confirmed version.

**Proof**  
The log links each local change to a retained value or a documented reason for rejection.

**Recovery**  
If the connection drops again, keep unconfirmed changes and resume from the last acknowledgement.

**Layout**  
Place local and remote values side by side and collapse fields that already match.

Operations    O39  →  O07  →  O56  →  O65  
Principles    P20   /   P27   /   P29

### M46 · Handle a challenge / Handle exceptions

**Entry**  
Someone requests a review of a decision that affects them.

**Action**  
Record their objection, hear their reasons and assign an independent reviewer.

**Exit**  
The person receives the reviewed decision and the remaining options for appeal.

**Proof**  
A written response addresses every objection and identifies the facts behind the conclusion.

**Recovery**  
If the reviewer took part in the original decision, reassign the review.

**Layout**  
Open the challenge from the decision record and pair each objection with its response.

Operations    O57  →  O67  →  O54  →  O63  
Principles    P21   /   P28   /   P35

### M47 · Notify affected people / Release

**Entry**  
A confirmed change affects specific people’s duties or schedules.

**Action**  
Identify the affected groups and send each one the effective date and required action.

**Exit**  
Each group has received its notice or has an assigned follow-up.

**Proof**  
The delivery log links each group to its notice and flags failed deliveries.

**Recovery**  
If a notice bounces, verify the contact details and use another approved channel.

**Layout**  
Show a preview for each group and open follow-up tasks from the delivery log.

Operations    O19  →  O75  →  O58  →  O66  
Principles    P23   /   P24   /   P34

### M48 · Publish a version / Release

**Entry**  
An approved version is ready to replace the one on a publishing channel.

**Action**  
Check the preview, publish the version and test the link from the audience’s view.

**Exit**  
The publication register shows the current version and when it went live.

**Proof**  
The public link opens the approved version and all its resources load.

**Recovery**  
If publication is incomplete, restore the most recent approved version that remains valid.

**Layout**  
Group the preview, changes since the live version and the publish control in one view.

Operations    O20  →  O41  →  O59  →  O80  
Principles    P27   /   P29   /   P30

### M49 · Grant access to a result / Release

**Entry**  
A result is ready for an identified recipient in a restricted workspace.

**Action**  
Grant the necessary rights for the agreed period, test access and share the link.

**Exit**  
The recipient can use the result for the agreed purpose.

**Proof**  
A test using the intended role confirms that the link opens only the authorized result.

**Recovery**  
If access fails, check the account and expiry date before adjusting permissions.

**Layout**  
Put role, duration and the access test in the result’s sharing window.

Operations    O03  →  O18  →  O80  →  O60  
Principles    P23   /   P24   /   P34

### M50 · Restore service / Release

**Entry**  
An interruption has made a service unavailable and a recovery option is ready.

**Action**  
Restore the service, try a common task and check the operations left pending.

**Exit**  
Users receive a recovery notice with any remaining limits.

**Proof**  
An end-to-end test succeeds and the pending operations are accounted for without duplicates.

**Recovery**  
If the test fails, reactivate the fallback procedure and preserve the pending queue.

**Layout**  
Show test results and the pending queue beside service status before sending the recovery notice.

Operations    O61  →  O80  →  O41  →  O58  
Principles    P19   /   P20   /   P23

### M51 · Withdraw a publication / Release

**Entry**  
A scheduled review finds a published version is outdated or its access period has ended.

**Action**  
Find each distribution channel, withdraw the version and revoke its sharing links.

**Exit**  
The register shows where removal succeeded and which reference to use now.

**Proof**  
A test on every known channel confirms each old link has stopped serving the content.

**Recovery**  
If a copy remains available elsewhere, notify its owner and follow up until removal is confirmed.

**Layout**  
Link the version to its distribution channels and record the test result beside each channel.

Operations    O11  →  O62  →  O77  →  O41  
Principles    P05   /   P24   /   P30

### M52 · Respond to a request / Release

**Entry**  
The information needed to resolve a recorded request has arrived.

**Action**  
Answer each question and explain the next useful action.

**Exit**  
The person knows what to do next and how to resume the same conversation.

**Proof**  
The saved reply includes the request number and covers each question raised.

**Recovery**  
If a question remains open, name who will answer it and when.

**Layout**  
Keep the request visible while drafting and insert references directly from the case file.

Operations    O37  →  O75  →  O63  
Principles    P06   /   P23   /   P33

### M53 · Confirm delivery / Release

**Entry**  
An identified shipment or package is ready to be handed over.

**Action**  
Complete the handover and obtain confirmation of what the recipient actually received.

**Exit**  
Delivery status reflects the quantities received and any outstanding balance.

**Proof**  
A dated receipt links the shipment reference, recipient and items delivered.

**Recovery**  
For a partial delivery, open a follow-up for the missing items only.

**Layout**  
Match the receipt to the dispatch list and calculate the balance from confirmed quantities.

Operations    O64  →  O65  →  O30  
Principles    P18   /   P23   /   P26

### M54 · Check outcomes / Learn

**Entry**  
A change to a process has been in place long enough to assess its effect on turnaround time.

**Action**  
Compare turnaround times before and after the change for similar cases and workloads.

**Exit**  
The team can decide whether to extend the trial, adjust the measure or reverse the change.

**Proof**  
The record shows case counts, median times and 90th percentiles for each period and any context changes.

**Recovery**  
If the periods differ too much, select a comparable group or extend the observation period.

**Layout**  
Plot both series on the same scale and link unusual changes to events in the log.

Operations    O22  →  O66  →  O07  →  O69  
Principles    P06   /   P36   /   P37

### M55 · Gather feedback / Learn

**Entry**  
Someone has just finished an activity the team wants to understand better.

**Action**  
Ask to record feedback, listen to a specific experience and have the person verify your summary.

**Exit**  
The team can use the observation within the limits the person agreed to.

**Proof**  
The confirmed note ties a difficulty or success to an action and its context.

**Recovery**  
If the person declines recording, continue without retaining their account.

**Layout**  
Open feedback from the relevant step and show the summary before saving it.

Operations    O01  →  O67  →  O47  →  O30  
Principles    P25   /   P36   /   P40

### M56 · Explain a procedure / Learn

**Entry**  
Someone wants to learn an unfamiliar task.

**Action**  
Demonstrate the first action and its effect, then let the person try the procedure on an example.

**Exit**  
The person can repeat the procedure using the built-in guide.

**Proof**  
They complete the example and can locate the checkpoint for each step.

**Recovery**  
If they hesitate, return to the first uncertain step and try a simpler example.

**Layout**  
Open guidance beside the relevant control and reveal the next step after each attempt.

Operations    O68  →  O26  →  O41  
Principles    P31   /   P32   /   P34

### M57 · Evaluate work / Learn

**Entry**  
Completed work is ready for assessment against published criteria.

**Action**  
Choose representative passages, assess them and explain both strengths and gaps.

**Exit**  
The person receives a specific suggestion for improvement and can request a review.

**Proof**  
Each finding points to a published criterion and an example from the work.

**Recovery**  
If a passage has several plausible meanings, ask for clarification before drawing a conclusion.

**Layout**  
Anchor each comment in the work and show it beside the associated assessment criterion.

Operations    O28  →  O69  →  O73  →  O63  
Principles    P04   /   P35   /   P39

### M58 · Preserve evidence / Learn

**Entry**  
The records supporting a decision must remain available for a defined period.

**Action**  
Index the records by decision, preserve their sources and test retrieval after archiving.

**Exit**  
The intended roles can access the evidence until the scheduled retention review.

**Proof**  
An authorized person can retrieve the right version using the decision number alone.

**Recovery**  
If a record is unreadable or misfiled, retrieve the original and repeat the search test.

**Layout**  
Link the evidence index to the decision and display access rights and retention in the archive entry.

Operations    O13  →  O48  →  O70  →  O80  
Principles    P02   /   P24   /   P26

### M59 · Close the case / Learn

**Entry**  
The work is complete and the case appears ready to leave the active queue.

**Action**  
Check completion criteria, confirm delivery and assign any continuing follow-up.

**Exit**  
The closed case remains searchable by number and each follow-up has its own due date.

**Proof**  
The closing record links satisfied criteria to the receipt and any follow-up accepted by its owner.

**Recovery**  
If an obligation has no owner, keep the case open until someone accepts responsibility.

**Layout**  
Group evidence of completion and open follow-ups immediately above the closure control.

Operations    O41  →  O65  →  O71  
Principles    P05   /   P22   /   P23

### M60 · Improve the method / Learn

**Entry**  
Recurring errors point to a difficulty in the current method.

**Action**  
With the team’s consent, observe the task together and try one change on a few cases.

**Exit**  
The team adopts the proven method and sets a date to check its effects.

**Proof**  
The trial compares errors and time spent before and after the change.

**Recovery**  
If the change shifts the problem to another team, restore the prior method and redesign the trial together.

**Layout**  
Link each error to the affected step and show trial results beside the proposed method.

Operations    O21  →  O24  →  O80  →  O72  
Principles    P38   /   P39   /   P40

## Operations

### O01 · Request

Input · Need and intended recipient

Output · Request stating the desired outcome

Check · The recipient can identify what is needed and how to reply.

### O02 · Receive

Input · Incoming request or document

Output · Dated receipt linked to a queue

Check · The sender can locate the receipt by reference even while assignment is pending.

### O03 · Identify

Input · Available clues and possible matches

Output · Unique match or flagged ambiguity

Check · The clues point to a single item before any records are linked.

### O04 · Classify

Input · Submitted information and classification criteria

Output · Category supported by a fact in the case

Check · A second reviewer can find the fact that determines the category.

### O05 · Set the scope

Input · Objective, constraints, and related requests

Output · Scope listing what is included and excluded

Check · A borderline request can be assigned or referred for a decision using the stated boundaries.

### O06 · Prioritize

Input · Eligible items, deadlines, and effects of delay

Output · Ordered queue with reasons for each priority

Check · The tie-breaking rule reproduces the order of equally urgent items.

### O07 · Compare

Input · Alternatives and shared criteria

Output · Comparison showing differences and unknowns

Check · Each alternative is assessed against the same criteria and missing data is flagged.

### O08 · Choose

Input · Compared options and authority to decide

Output · Selected option with rationale and conditions

Check · The rationale identifies the criterion that determined the choice.

### O09 · Consent

Input · Proposed action, scope, and terms

Output · Dated agreement to a specific use

Check · The record identifies the person, scope, and terms accepted. Silence leaves the request pending.

### O10 · Define

Input · Expected outcome and known constraints

Output · Definition with observable criteria

Check · Two people can use the criteria to distinguish a passing case from one that needs review.

### O11 · Search

Input · Question and search clues

Output · Permitted matches with distinguishing details

Check · The search returns a known match and excludes records outside the person’s access rights.

### O12 · Attach

Input · Target case and identified document

Output · Document linked to the case with its version

Check · An authorized reader can open the expected version from the right case.

### O13 · File

Input · Item and filing plan

Output · Item stored in a known location

Check · Another person can find the item by following the filing plan.

### O14 · Reserve

Input · Resource, time window, and available capacity

Output · Confirmed booking with duration and holder

Check · Remaining capacity reflects the booking and prevents unauthorized overbooking.

### O15 · Assign

Input · Work to allocate and eligible person

Output · Proposed assignment with scope and due date

Check · The recipient can see the task and respond. Someone remains responsible for follow-up in the meantime.

### O16 · Plan

Input · Steps, dependencies, and availability

Output · Schedule of tasks and handoffs

Check · Every task starts after its mandatory prerequisites are complete.

### O17 · Prepare

Input · Planned task and list of prerequisites

Output · Ready workspace or list of missing items

Check · The assigned person can open the required resources and identify anything blocking the start.

### O18 · Authorize

Input · Requested action, role, and conditions

Output · Permission for a specific action and scope

Check · The permitted action works within the approved scope and remains unavailable outside it.

### O19 · Filter

Input · Accessible records and selection criteria

Output · Subset matching the criteria

Check · A qualifying item appears and an excluded one leaves the view. The source records remain intact.

### O20 · Create a version

Input · Current item and any earlier reference

Output · Dated version with its own ID and origin

Check · The new version can be cited independently and earlier versions remain retrievable.

### O21 · Observe

Input · Situation and focus of observation

Output · Facts with location, time, and context

Check · The record distinguishes what was observed from proposed interpretations.

### O22 · Measure

Input · Quantity, method, and unit

Output · Dated reading with unit and measurement conditions

Check · Another person can repeat the measurement under the same conditions and compare readings.

### O23 · Enter data

Input · Supplied values and target case

Output · Values saved in the appropriate fields

Check · When the case reopens, its identity, values, and units match the source.

### O24 · Propose

Input · Defined need, facts, and constraints

Output · Reasoned proposal for review

Check · The recipient can identify which assumptions to check and what decision is requested.

### O25 · Calculate

Input · Values, units, and calculation rule

Output · Result with formula and stated precision

Check · An independent calculation with the same inputs reproduces the rounded result.

### O26 · Execute

Input · Current instruction and satisfied prerequisites

Output · Completed action with a recorded outcome

Check · The observed change to the intended item matches the instruction.

### O27 · Produce

Input · Model, resources, and specifications

Output · Identifiable unit ready for inspection

Check · The unit can be examined separately and traced to the model used.

### O28 · Sample

Input · Defined population and sampling method

Output · Sample linked to the original items

Check · The sample has the planned size and each inclusion can be checked against the method.

### O29 · Group

Input · Eligible units and grouping rule

Output · Identified batch with a list of members

Check · The batch count matches its membership list and each unit retains its own reference.

### O30 · Record

Input · Event, context, and reporting person

Output · Dated entry in the case history

Check · The timeline shows what happened, when, and who reported it.

### O31 · Match records

Input · Two sets of records and matching keys

Output · Matched pairs, discrepancies, and unpaired records

Check · Every entry from both sources is accounted for and ambiguous matches are flagged.

### O32 · Adapt

Input · Source material and recipient needs

Output · Version tailored to the role, language, or channel

Check · Relevant facts and qualifications remain intact and restricted details are excluded.

### O33 · Send

Input · Prepared case, recipient, and requested action

Output · Trackable submission with delivery status

Check · The record links the recipient, version sent, and requested action. Acceptance is tracked separately.

### O34 · Accept

Input · Offer of work and terms of responsibility

Output · Accepted commitment with owner and deadline

Check · Both parties see the same owner and agreed next action.

### O35 · Decline

Input · Offer or request and applicable conditions

Output · Refusal communicated with a possible next step

Check · The request returns to its follow-up owner without triggering the declined action.

### O36 · Hand over

Input · Work in progress and instructions for the next person

Output · Current work status passed to the incoming owner

Check · The incoming owner can find the last confirmed action, known risks, and open commitments.

### O37 · Consult

Input · Focused question and relevant material

Output · Advice attributed to a person or reference

Check · The advice addresses the question and identifies the limits of the answer.

### O38 · Coordinate

Input · Interdependent tasks and team commitments

Output · Agreed division of tasks and handoffs

Check · Each team knows whose input it needs, when it is due, and who receives the result.

### O39 · Synchronize

Input · Copies to update and known versions

Output · Changes propagated and conflicts identified

Check · Copies agree on compatible updates and conflicting versions remain available for review.

### O40 · Resume

Input · Interrupted work and last saved state

Output · Case reopened at the next valid step

Check · Draft work is recovered and previously confirmed actions are not repeated.

### O41 · Verify

Input · Item and a set of criteria

Output · Result for each criterion

Check · Each finding links to the evidence used to reach it.

### O42 · Inspect

Input · Item or batch and an inspection plan

Output · Record of observed conditions and defects

Check · The inspector identifies the units examined and the location of each defect.

### O43 · Countersign

Input · Signed version and evidence for independent review

Output · Second signature on the reviewed version

Check · Two distinct authorized people have signed the same version.

### O44 · Arbitrate

Input · Competing positions and a rule for deciding

Output · Ruling with reasons and next steps

Check · Both parties can see which criterion settled the dispute and what each must do next.

### O45 · Approve

Input · Specific proposal and supporting evidence

Output · Approval tied to a version and scope

Check · The approval identifies who granted it and exactly which work may proceed.

### O46 · Accept delivery

Input · Delivered items and acceptance criteria

Output · Formal receipt listing accepted items and any exceptions

Check · The recipient can account for each item and identify who will resolve each exception.

### O47 · Restate

Input · Request or instruction in the original wording

Output · Restatement in the listener’s own words

Check · The original speaker can confirm the intended outcome or correct a misunderstanding.

### O48 · Cite a source

Input · Claim and supporting material

Output · Claim linked to a specific source and version

Check · A reviewer can locate the passage or observation that supports the claim.

### O49 · Suspend

Input · Active task and reason to pause

Output · Task on hold with a condition for resuming

Check · Dependent work stops and the owner can tell what must happen before it resumes.

### O50 · Report an issue

Input · Observed discrepancy and affected item

Output · Issue recorded for the responsible team

Check · The team can locate the item and compare the observed condition with the expected one.

### O51 · Isolate

Input · Suspect item within a larger set

Output · Item excluded from further processing pending review

Check · The next step skips the isolated item and continues with eligible items.

### O52 · Correct

Input · Known defect and affected version

Output · Corrected version linked to the defect

Check · The original defect is resolved and unrelated changes remain intact.

### O53 · Resubmit

Input · Corrected work and prior review comments

Output · New submission linked to the previous review

Check · The reviewer receives the revised version and can trace each requested change.

### O54 · Reconsider

Input · Earlier decision and new evidence or objection

Output · Decision upheld or amended with reasons

Check · A reviewer can trace the outcome to the original decision and the new evidence.

### O55 · Escalate

Input · Unresolved obstacle beyond the current owner’s authority

Output · Request for intervention assigned to an authorized role

Check · The recipient can identify the decision needed, prior attempts, and response deadline.

### O56 · Reconcile

Input · Divergent records and a shared reference

Output · Merged record with a resolution for each conflict

Check · Each conflicting value has a documented outcome and compatible edits survive the merge.

### O57 · Challenge

Input · Decision and grounds for objection

Output · Objection linked to the disputed decision

Check · The person raising the objection can track its review and supply supporting evidence.

### O58 · Notify

Input · Change and list of affected people

Output · Targeted notices with delivery status

Check · Each intended recipient has a delivery record or a visible follow-up for a failed attempt.

### O59 · Publish

Input · Approved version, audience, and channel

Output · Version available through the designated channel

Check · A member of the intended audience can retrieve the approved version at the published location.

### O60 · Share

Input · Resource, recipients, and permitted actions

Output · Access granted to named recipients

Check · Recipients can perform the allowed actions and an unrelated account remains excluded.

### O61 · Restore

Input · Disrupted service and a known working state

Output · Service returned to operation

Check · An affected user can complete the task that failed and retrieve earlier work.

### O62 · Withdraw

Input · Published version and distribution channels

Output · Version withdrawn from the designated channels

Check · Each listed channel stops presenting the withdrawn version as current.

### O63 · Respond

Input · Request or objection and supporting facts

Output · Reply linked to the original request

Check · The recipient can identify the answer, its basis, and any outstanding action.

### O64 · Deliver

Input · Finished work and agreed destination

Output · Delivery record identifying the items and destination

Check · The items at the destination match the versions and quantities listed for delivery.

### O65 · Confirm

Input · Statement or event and a means of checking it

Output · Dated confirmation tied to the subject

Check · The record identifies who confirmed what and which evidence supports it.

### O66 · Monitor

Input · Expected outcome, baseline, and review schedule

Output · Dated observations with deviations flagged

Check · The owner can compare each observation with the target and see when to intervene.

### O67 · Listen

Input · Firsthand account or feedback

Output · Record of the speaker’s concerns and priorities

Check · The speaker can review the account and correct any misinterpretation.

### O68 · Explain

Input · Decision or procedure and the audience’s question

Output · Explanation of the reasoning and practical consequences

Check · The recipient can describe why the step matters and what to do next.

### O69 · Evaluate

Input · Completed work and an evaluation rubric

Output · Assessment with reasons and suggested improvements

Check · Each judgment cites a criterion and a specific example from the work.

### O70 · Archive

Input · Records to preserve and applicable access rules

Output · Indexed archive with source references and access limits

Check · An authorized reader can retrieve the preserved version and its supporting records.

### O71 · Close

Input · Case with completion evidence and outstanding commitments

Output · Closed case with any remaining work assigned separately

Check · Every required outcome has evidence and each follow-up has an owner and a reference.

### O72 · Improve

Input · Recurring issue, baseline, and proposed change

Output · Revised method with measured results

Check · A comparison of similar cases shows the intended gain and any added work for other roles.

### O73 · Annotate

Input · Specific passage, item, or observed detail

Output · Note attached to a precise location and version

Check · Another reader can follow the note to the exact detail the author flagged.

### O74 · Validate

Input · Proposed result and intended use

Output · Finding on suitability for the intended task

Check · A representative user can demonstrate whether the result meets the stated need.

### O75 · Draft

Input · Purpose, audience, and source material

Output · Working text ready for review

Check · The reviewer can identify the intended reader, main point, and claims awaiting confirmation.

### O76 · Unblock

Input · Blocked task and evidence that the obstacle is resolved

Output · Task eligible to resume

Check · The assigned person can start the next step while unrelated holds remain in force.

### O77 · Revoke

Input · Active permission and scope of withdrawal

Output · Permission removed for the specified role or person

Check · A previously authorized action now fails for that person while unrelated permissions still work.

### O78 · Replan

Input · Changed constraint and existing commitments

Output · Revised schedule with affected dependencies

Check · Every displaced task has a feasible new slot or a named owner to resolve the conflict.

### O79 · Route

Input · Classified request and service responsibilities

Output · Request placed in the appropriate queue

Check · The receiving team can act on the request and the sender can track its destination.

### O80 · Test

Input · Scenario, starting conditions, and expected outcome

Output · Observed outcome and comparison with expectations

Check · Another person can repeat the scenario and identify the first step where any discrepancy appears.
