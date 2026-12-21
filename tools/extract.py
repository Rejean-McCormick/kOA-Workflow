#!/usr/bin/env python3
"""Rebuild the English Koali workshop corpus without running JavaScript.

Sources and fields
  Koali-13-ateliers.html → #ws-bundle.en[world_key] → .ws-step[data-id]
  .ws-tag → domain, .ws-log → handoff result and visible status
  ksm-world-detail.v1.json → worlds[].checkpoints[].tasks[].step
  mosaic-worlds.v1.json → world_key, order, systems

SHA-256 digests of the three original inputs in the order above
  f364216169789bf23743077a44ff21df745dc2d2eff557730e618b48eb85be11
  3d491d540c72301672744261006310ab2bca6369644c2caca4400987424c85a2
  84afe076b9e6b71ab0392d3b79a6b26bc19b8383b6cd55cdca3a81bcfa16f36b

All names, identifiers, choices and statuses come from the English sources.
The first data-record supplies the initial state.
"""
import argparse
import json
import re
from html.parser import HTMLParser
from pathlib import Path
from xml.etree.ElementTree import TreeBuilder

BASE = Path(__file__).resolve().parents[1]


class Fragment(HTMLParser):
    """Workshop fragments use balanced tags and boolean attributes."""
    def __init__(self, source):
        super().__init__()
        self.tree = TreeBuilder()
        self.feed(source)
        self.close()
        self.root = self.tree.close()

    def handle_starttag(self, tag, attrs):
        self.tree.start(tag, {k: v or "" for k, v in attrs})

    def handle_endtag(self, tag):
        self.tree.end(tag)

    def handle_data(self, data):
        self.tree.data(data)


def txt(el):
    return "".join(el.itertext()).strip()


def after_label(el):
    label, text = txt(el).split(" · ", 1)
    assert label == txt(el.find("b"))
    return text


def workshop(world, checkpoints, html):
    key = world["world_key"]
    doc = Fragment(html).root
    assert doc.get("lang") == "en" and doc.get("data-workshop") == key
    label = txt(doc.find("div[@class='ws-tag']"))
    number, domain, mode = (part.strip() for part in label.split("/"))
    assert int(number) == world["order"] and mode == "Simulation"
    stages = [
        dict(id=p["key"], title=p["title"]["en"],
             tasks=[dict(id=t["step"], title=t["title"]["en"]) for t in p["tasks"]])
        for p in checkpoints
    ]
    by_stage = {s["id"]: s for s in stages}
    assert len(by_stage) == len(stages)
    roles = []
    for item in doc.findall(".//ul[@class='ws-roles']/li"):
        name, role = txt(item.find("h3")).split(" · ", 1)
        entry, limit, resume = item.findall("p")
        roles.append(dict(name=name, role=role, entry=txt(entry), limit=txt(limit),
                          resume=after_label(resume)))
    names = {p["name"]: p["role"] for p in roles}
    assert len(names) == len(roles)

    sections = doc.findall(".//section[@class='ws-step']")
    log = doc.findall(".//details[@class='ws-log']/ol/li")
    assert len(sections) == len(log)
    start = txt(sections[0].find(".//p[@data-record]"))
    steps = []
    for n, (s, row) in enumerate(zip(sections, log), 1):
        sid, stage = s.attrib["data-id"], s.attrib["data-stage"]
        assert sid == f"D{n:02}", (key, sid)
        by = s.find(".//div[@class='ws-by']")
        actor, role = txt(by.find("h2")).split(" · ", 1)
        when = txt(by.find("span"))
        assert actor in names and names[actor] == role, (key, sid, actor, role)
        assert txt(row.find("b")) == f"{stage} · {actor} · {when}", (key, sid)
        assert stage in by_stage, (key, sid, stage)
        tasks = [dict(id=i.attrib["data-task"], title=txt(i)) for i in s.findall(".//li[@data-task]")]
        assert tasks == by_stage[stage]["tasks"], (key, sid, tasks)

        # The sidebar shows the state before the handoff. The log shows the result.
        result, visible = map(txt, row.findall("p"))
        assert result == after_label(s.find(".//p[@data-ok]")), (key, sid)
        if steps:
            assert txt(s.find(".//p[@data-record]")) == steps[-1]["result"], (key, sid)
            assert txt(s.find(".//p[@data-visible]")) == steps[-1]["visible"], (key, sid)
        choices = {i.attrib["data-choice"]: i.find("span").tail.strip()
                   for i in s.findall(".//button[@data-choice]")}
        assert set(choices) == {"ok", "retry"} and choices["ok"] != choices["retry"]
        assert [txt(p) for p in s.findall(".//noscript/p")] == [
            choices["ok"] + " " + result, visible
        ], (key, sid)
        steps.append(dict(id=sid, stage=stage, actor=actor, when=when,
                          place=txt(s.find(".//div[@class='ws-place']")),
                          question=txt(s.find(".//p[@class='ws-question']")),
                          action=choices["ok"], alternative=choices["retry"],
                          recovery=after_label(s.find(".//p[@data-retry]")),
                          result=result, visible=visible))
    assert {s["actor"] for s in steps} == names.keys()
    assert {s["stage"] for s in steps} == by_stage.keys()
    end = doc.find(".//section[@class='ws-end']")
    finish, discussion, measure = map(txt, end.findall("p"))
    tests = []
    for item in end.findall("details"):
        response, proof = item.findall("p")
        tests.append(dict(event=txt(item.find("summary")), response=txt(response),
                          proof=after_label(proof)))
    assert len(tests) == 4
    return dict(id=key, number=world["order"], title=txt(doc.find("h1")),
                domain=domain, hook=txt(doc.find("p[@class='ws-intro']")),
                start=start, finish=finish, discussion=discussion, measure=measure,
                systems=world["systems"], roles=roles, steps=steps, tests=tests, stages=stages)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--html", type=Path, default=BASE.parent / "upload/Koali-13-ateliers.html")
    parser.add_argument("--data", type=Path, default=BASE.parent / "mosaic/src/data")
    parser.add_argument("--out", type=Path, default=BASE / "data/cases.json")
    args = parser.parse_args()
    src = args.html.read_text(encoding="utf-8")
    (raw,) = re.findall(r'<script type="application/json" id="ws-bundle">(.*?)</script>', src, re.S)
    bundle = json.loads(raw)["en"]
    detail = json.loads((args.data / "ksm-world-detail.v1.json").read_text(encoding="utf-8"))
    worlds = json.loads((args.data / "mosaic-worlds.v1.json").read_text(encoding="utf-8"))
    checkpoints = {d["world_key"]: d["checkpoints"] for d in detail["worlds"]}
    assert set(bundle) - {""} == checkpoints.keys() == {x["world_key"] for x in worlds}
    cases = [workshop(w, checkpoints[w["world_key"]], bundle[w["world_key"]])
             for w in sorted(worlds, key=lambda w: w["order"])]
    assert [c["number"] for c in cases] == list(range(1, 14))
    totals = [sum(len(c[key]) for c in cases) for key in ("steps", "roles", "tests")]
    assert totals == [152, 66, 52], totals
    ids = [t["id"] for c in cases for s in c["stages"] for t in s["tasks"]]
    assert len(set(ids)) == len(ids) == 153
    payload = json.dumps(cases, ensure_ascii=False, indent=2) + "\n"
    assert not re.search(r"<[a-zA-Z/]|&\w+;|: \"\"", payload)
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(payload, encoding="utf-8")
    print(f"{args.out} — 13 workshops, 152 decisions, 66 roles, 52 disruptions, 153 tasks.")


if __name__ == "__main__":
    main()
