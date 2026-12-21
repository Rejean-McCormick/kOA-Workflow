#!/usr/bin/env python3
"""Generate the role directory and workshop crosswalk. Use --check to detect drift."""

import argparse
from collections import Counter, defaultdict
import json
from pathlib import Path
import re


ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
DOCS = ROOT / "docs"
APP = "../kOA-Workflow-Studio.html"
NOTICE = "<!-- Generated from the role records by tools/role-index.py. Edit the sources and regenerate. -->"


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def require(ok, message):
    if not ok:
        raise ValueError(message)


def table(headers, rows):
    def line(values):
        require(len(values) == len(headers), "Mismatched table columns")
        cells = [str(v).replace("|", r"\|").replace("\n", " ") for v in values]
        return "| " + " | ".join(cells) + " |"

    return "\n".join([line(headers), line(["---"] * len(headers)), *(line(r) for r in rows)])


def link(w):
    return "[{id}](../data/roles/{id}.json)".format(**w)


def profile_url(p):
    url = p["source"]
    require(re.fullmatch(r"https://www\.quebec\.ca/[a-z0-9/-]+/" + re.escape(p["code"]) +
                         r"-[a-z0-9-]+", url), "Invalid Québec profile URL for " + p["id"])
    return url


def load():
    roles = {}
    for path in sorted((DATA / "roles").glob("W*.json")):
        w = read(path)
        require(w["id"] == path.stem, "Role ID mismatch in " + path.name)
        roles[w["id"]] = w
    require(list(roles) == [f"W{i:03}" for i in range(1, 101)], "Expected W001 through W100")
    profiles = read(DATA / "quebec-2024.json")
    require(len(profiles) == len({p["id"] for p in profiles}) == len({p["code"] for p in profiles})
            == 44, "Expected 44 distinct occupational groups and mapped roles")
    for p in profiles:
        require(p["id"] in roles and p["year"] == 2024 and p["people"] > 0, p["id"])
        profile_url(p)

    worlds = read(DATA / "cases.json") + [read(DATA / "furniture.json")]
    by_origin = {}
    for w in roles.values():
        for o in w["origins"]:
            key = o["world"], o["name"]
            require(key not in by_origin and o["kind"] in ("direct", "related"), f"Invalid origin {key}")
            by_origin[key] = (o, w)
    expected = {(c["id"], r["name"]) for c in worlds for r in c["roles"]}
    require(set(by_origin) == expected, "Missing or surplus workshop roles")
    for c in worlds:
        for r in c["roles"]:
            key = c["id"], r["name"]
            o, _ = by_origin[key]
            decisions = [s["id"] for s in c["steps"] if s["actor"] == r["name"]]
            require(o["part"] == r["role"] and o["decisions"] == decisions
                    and o["step"] == decisions[0], f"Source changed for {key}")
    return roles, profiles, worlds, by_origin


def directory(roles, profiles):
    sectors = defaultdict(list)
    for w in roles.values():
        sectors[w["group"], w["groupFr"]].append(w)
    mix = Counter(w["audience"] for w in roles.values())
    starters = [w for w in roles.values() if w["starter"]]
    require(len(sectors) == 10 and all(len(rows) == 10 for rows in sectors.values()), "Sector counts")
    require(mix == {"Everyday life": 16, "Workplace": 47, "Public trust": 37}, "Audience counts")
    require(len(starters) == 12, "Starter selection")
    high = sum(p["people"] >= 50000 for p in profiles)
    sections = [
        "# 100 roles and 100 workflows", NOTICE,
        "[12 to try first](#12-to-try-first) · [Bilingual index](#bilingual-index) · "
        "[Québec employment profiles](#québec-employment-profiles) · [Workshop crosswalk](koali-roles.md)",
        f"Download [Workflow Studio]({APP}) and open the saved file in a browser. "
        "Choose **100 roles** and search for an ID, a task or a role in English or French. "
        "Select **Index français** to see the French missions. The detailed exercises run in English. "
        "Select a linked W number below to open the source JSON.",
        "## How the roles were chosen",
        "We grouped similar roles across the 13 Koali workshops and added people on both sides of a service. "
        "For example, a patient needs directions that work offline, and an interpreter needs to know which recording to update. "
        "Each of ten sectors has ten lead roles. The selection gives unpaid care, civic responsibility and paid work a place in the same library.",
        "Each exercise has one primary use. The counts reflect editorial choices. A single person can take on several of these roles.",
        table(["Primary use", "Roles", "What to watch"], [
            ("Everyday life", mix["Everyday life"], "Can someone get a service, question a record or resume a task?"),
            ("Workplace", mix["Workplace"], "Can the next worker find the right item, version and evidence?"),
            ("Public trust", mix["Public trust"], "Who can make a decision, explain it and correct it?")
        ]),
        "Use fictional information. A facilitator can see every role. The exercises propose handoffs for review. "
        "They confer no professional authority, and the simulator cannot verify a person’s identity or the truth of a note.",
        "## 12 to try first",
        "These twelve exercises cover access, shift changes, conflicting records and accountable decisions. "
        "Choose **Brief** to read the finish condition. Try the ordinary path, then return to **Role brief** and choose **Rehearse the interruption**. "
        "The extra checkpoint R1 precedes the decision shown below. Check which earlier work still stands.",
        table(["ID", "Lead role", "Exercise", "Interruption", "Before"], [
            (link(w), w["role"], w["title"], w["exception"]["title"], w["exception"]["before"])
            for w in starters
        ]),
        "## Bilingual index",
        "The French mission describes what the lead role sets out to do. Use the ID to find the same exercise in either language.",
        table(["IDs", "Sector", "Domaine"], [
            (rows[0]["id"] + "–" + rows[-1]["id"], f"[{en}](#{en.lower().replace(' ', '-')})", fr)
            for (en, fr), rows in sectors.items()
        ])
    ]
    for (en, fr), rows in sectors.items():
        sections.extend([f"### {en}", f"*{fr}* · [All sectors](#bilingual-index)",
                         table(["ID", "Role", "Rôle", "Exercise", "Mission en français", "Primary use"], [
                             (link(w), w["role"], w["roleFr"], w["title"], w["missionFr"], w["audience"])
                             for w in rows
                         ])])
    sections.extend([
        "## Québec employment profiles",
        "The [2024 Québec data](../data/quebec-2024.json) pair 44 exercises with occupational groups. "
        "Select a code for the Québec government profile in French. The table orders groups by the number of people employed in Québec in 2024.",
        f"The **50,000+ jobs** filter covers {high} of these groups. It answers a different question from **12 to try first**. "
        "Figures apply to the full group, which can include several occupations. For example, the lawyer exercise shares a group with notaries. "
        "For the remaining 56 roles, the editors selected no profile. The figures cannot measure the number of people doing a particular task or rank the importance of the exercises.",
        table(["ID", "Lead role", "Québec profile", "Occupational group in French", "People employed in 2024"], [
            (link(roles[p["id"]]), roles[p["id"]]["role"], f"[{p['code']}]({profile_url(p)})",
             p["label"], f"{p['people']:,}")
            for p in sorted(profiles, key=lambda p: (-p["people"], p["code"]))
        ]),
        "[Bilingual index](#bilingual-index) · [Workshop crosswalk](koali-roles.md)"
    ])
    return "\n\n".join(sections) + "\n"


def crosswalk(worlds, by_origin):
    koali = [c for c in worlds if c["id"].startswith("ksm-")]
    pilot = [c for c in worlds if c["id"] == "pilote-meubles"]
    require(len(koali) == 13 and len(pilot) == 1, "Unexpected workshop set")
    summary = []
    for label, cases, size in [("Koali workshops", koali, 66), ("Furniture pilot", pilot, 7),
                               ("Combined", worlds, 73)]:
        rows = [by_origin[c["id"], r["name"]] for c in cases for r in c["roles"]]
        require(len(rows) == size, "Unexpected appearance count in " + label)
        kinds = Counter(o["kind"] for o, _ in rows)
        summary.append((label, len(rows), sum(len(o["decisions"]) for o, _ in rows),
                        kinds["direct"], kinds["related"], len({w["id"] for _, w in rows})))
    sections = [
        "# Workshop roles and their new exercises", NOTICE,
        "[Bilingual role index](roles.md) · [Koali workshop records](../data/cases.json) · "
        "[Furniture pilot record](../data/furniture.json)",
        "Find a participant in the original workshop, then follow the W number to the new exercise. "
        "Each row counts one person in one story. A name can recur in several stories. "
        "The decision numbers belong to the original story and start again in each exercise.",
        "**Direct** means the new lead role carries out the same function. **Related** means the exercises share a task or responsibility. "
        "For example, the furniture drafter and the architect both revise plans. Their qualifications and authority can differ.",
        table(["Source", "Appearances", "Original decisions", "Direct", "Related", "Distinct exercises"], summary),
        "The vehicle workshop and the furniture pilot both lead to the quality inspector exercise [W080](../data/roles/W080.json). It counts once in the combined total.",
        f"In the downloaded [Studio]({APP}), search **100 roles** for a W number, choose **Brief** and find **Related workshop roles**. "
        "Selecting a participant’s first decision opens that person’s original work. Use the remaining decision numbers below to follow their part in the story."
    ]
    for c in koali + pilot:
        name = "Furniture pilot" if c in pilot else f"Koali {c['number']:02d}"
        rows = [by_origin[c["id"], r["name"]] for r in c["roles"]]
        rows.sort(key=lambda pair: pair[0]["step"])
        sections.extend([
            f"## {name} · {c['title']}",
            f"`{c['id']}` · {len(rows)} appearances · {len(c['steps'])} decisions",
            table(["Person", "Original role", "Original decisions", "Match", "New ID", "New lead role"], [
                (o["name"], o["part"], ", ".join(o["decisions"]), o["kind"].title(), link(w), w["role"])
                for o, w in rows
            ])
        ])
    sections.append("[All 100 role exercises](roles.md#bilingual-index)")
    return "\n\n".join(sections) + "\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verify committed output without writing")
    args = parser.parse_args()
    roles, profiles, worlds, by_origin = load()
    outputs = {"roles.md": directory(roles, profiles), "koali-roles.md": crosswalk(worlds, by_origin)}
    for name, text in outputs.items():
        for url in re.findall(r"\]\(([^)\n]+)\)", text):
            if url.startswith("https://"):
                continue
            target, _, anchor = url.partition("#")
            if anchor:
                dest = outputs[target or name]
                headings = {h.lower().replace(" ", "-") for h in re.findall(r"^#+ (.+)$", dest, re.M)}
                require(anchor in headings, f"Broken anchor {url} in {name}")
            elif target not in outputs:
                require((DOCS / target).is_file(), f"Missing target {url} in {name}")
        path = DOCS / name
        if args.check:
            require(path.read_text(encoding="utf-8") == text, f"Regenerate {name}")
        else:
            path.write_bytes(text.encode("utf-8"))
    print(f"Verified {len(roles)} roles, {len(profiles)} Québec profiles and {len(by_origin)} workshop appearances.")


if __name__ == "__main__":
    main()
