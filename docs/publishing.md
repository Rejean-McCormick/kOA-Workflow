# Publishing the repository and wiki

The project and the GitHub Wiki have separate histories. The project includes readable Markdown copies in `wiki/`. Use the [description](../DESCRIPTION.txt) as the repository’s About text. Choose visibility and licensing according to the permissions you hold for the project and workshop content.

## Main repository

Suggested name · `kOA-Workflow`

When starting from the file archive, extract it and enter the directory containing `README.md` and `package.json`. Keep hidden paths such as `.github/`. Create an empty destination on GitHub. Use the actual owner in place of `OWNER`. Review the files before publishing.

```sh
npm run check
git init -b main
git add --all
git diff --cached --stat
git commit -m "Add kOA-Workflow and offline Studio"
git remote add origin https://github.com/OWNER/kOA-Workflow.git
git push -u origin main
```

If you cloned the supplied Git bundle, the commit already exists. Set the remote URL with `git remote set-url origin https://github.com/OWNER/kOA-Workflow.git` and push the existing `main` branch to the empty destination.

## GitHub Wiki

Enable Wiki on a repository that supports it and save a first **Home** page through the GitHub interface. Clone the resulting wiki repository. The commands below use a fresh sibling directory and the branch checked out by GitHub.

```sh
git clone https://github.com/OWNER/kOA-Workflow.wiki.git ../published-wiki
npm run wiki -- build/wiki-release https://github.com/OWNER/kOA-Workflow/wiki
```

Copy the contents of `build/wiki-release/` into the root of the wiki clone. You can also use the supplied wiki archive directly. Its local wiki links work without specifying an owner. Keep the clone’s `.git` directory. Review any existing pages with the same names, including the initial `Home.md`. Keep `_Sidebar.md` and `_Footer.md` in the wiki root.

```sh
git -C ../published-wiki add -- '*.md'
git -C ../published-wiki diff --cached --stat
git -C ../published-wiki diff --cached
git -C ../published-wiki commit -m "Document the workflow library and guided rehearsals"
git -C ../published-wiki push
```

Use the wiki clone’s existing history. A direct push from an unrelated bundle to an initialized wiki can conflict with the first page. If you change a page later, update the matching source under `wiki/` in the main project. Choose a new output directory on each export.

Check the Home diagram, all sidebar links, the case list and the shipping delay exercise after publication. The project CI runs checks only. It does not publish the site or wiki.

## Release checks

The examples are reproducible from the main project.

```sh
node tools/cli.js matrix > examples/variants.csv
node tools/cli.js mosaic > examples/mosaic-links.json
node tools/cli.js plan 14 R2 > examples/furniture-plan.json
node tools/cli.js session 14 R2 > examples/furniture-session.json
node tools/cli.js draft appeal private review > examples/appeal-session.json
npm run build
npm run check
```

The supplied field guide PDF is the attached English reference with all 52 pages. Optional PDF builds were tested with ReportLab 4.4.10 and Playwright 1.62.1. Generated PDF metadata and file sizes can vary. Verify the rendered pages before replacing any reference.

## GitHub documentation

- [Add or edit wiki pages](https://docs.github.com/en/communities/documenting-your-project-with-wikis/adding-or-editing-wiki-pages)
- [Create the sidebar and footer](https://docs.github.com/en/communities/documenting-your-project-with-wikis/creating-a-footer-or-sidebar-for-your-wiki)
- [Edit wiki content](https://docs.github.com/en/communities/documenting-your-project-with-wikis/editing-wiki-content)
