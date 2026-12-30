# Open a role workflow from OrKestra

OrKestra is a companion design-time composition library, not another owner of the kOA-Workflow engine. Its local launcher can resolve the selected model's exact W role references and offer the existing Studio's D decision links. The local URL fragment takes the form `#W071/D03/orkestra`. Ordinary `#W071/D03` links remain unchanged.

A valid role/decision link marked `orkestra` shows **Return to OrKestra** in the Studio header. This opens a short dialog with application-switch instructions rather than attempting to execute a desktop launcher from a browser. The launcher stays open. Use Alt+Tab or the taskbar on Windows. Studio's normal Files menu can export its own rehearsal before closing the browser tab.

Only the role ID and decision ID are navigated. Studio validates and owns its graph, local saved sessions and simulated event history. An OrKestra link does not accept a step, import a composition, confer authority, or call any owner service. No workflow inputs, role assignments, identity or private state cross between the apps.
