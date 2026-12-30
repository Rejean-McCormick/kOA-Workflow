# Local consolidation · 1.2.1

The owner supplied two Windows snapshots dated 2026-12-21 at 11:15. They were compared file by file against the original project and Wiki commits, not just by timestamps. This consolidation is based on those supplied archives; no remote HEAD was inspected or inferred.

## Inputs and resolution

| Repository | Original baseline | Prior local development | Shared files identical | Snapshot additions | Baseline files omitted by snapshot |
|---|---|---|---:|---:|---:|
| kOA-Workflow | c16b64e | f8f203a | 171 | 2 utilities + capture index | 18 |
| kOA-Workflow.wiki | e10fceb | 643a9be | 14 | 2 utilities + capture index | 0 |

Exactly zero common files had changed, including the offline HTML, data, engine, tests and source documentation. No substantive conflicts needed resolution. The snapshots contain 173 and 16 captured files respectively, plus their generated capture indexes. The capture indexes describe the older directory contents and contain local machine paths; they are not current repository files and were not imported. The original archives remain the owners' unchanged inputs.

The two owner utilities, `GitSink.bat` and `ZmartZnap.pyw`, are present byte for byte in each merged working tree and in its Git history. Explicit Git attributes preserve their original bytes. They were not executed or functionally validated on Windows. GitSink stages all repository changes and can commit and push; it is a manual utility, not part of the build or test process.

The 18 omitted baseline files are exactly the PDFs and PNGs retained in the previous full bundle: the codex PDF, role atlas PDF, 14 workshop PDFs and two documentation images. They also match the baseline bytes. They were excluded by ZmartZnap's extension filters, not treated as deletions.

The previous 1.2.0 composition work is preserved through a two-parent Git merge (project merge `47c4b9a`; Wiki merge recorded in the manifest). The consolidation adds a patch version, this record and its [SHA-256 comparison manifest](consolidation-manifest.json). It does not add new simulation capabilities or alter the role catalogue.

## Reproduce and inspect

```sh
git log --oneline --graph --all
node tools/composition-examples.js --check
npm run build
npm run check
python3 tools/role-index.py --check
```

The manifest records each supplied file and the corresponding baseline digest, when present, along with the chosen disposition. Original source history and Wiki history remain separate. No remote was published. The preserved project still needs real-browser visual validation on a machine with Chromium; the prior environment had no working executable.

[Consolidated verification record](consolidation-verification.txt).
