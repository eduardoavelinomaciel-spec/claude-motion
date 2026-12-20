"""Turns a short Reel script (brotinho/reels/<nome>.json) into a full timeline (timelines/auto/brotinho-<nome>.json).

    python3 brotinho/plan.py r02

Timing comes from word counts, so a script only lists texts, faces and props.
Picture (src/brotinho/BrotinhoReel.tsx) and sound (sfx/cues/brotinho-reel.py) both read the timeline.
"""

import json
import math
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def words(lines):
    return sum(len(l.split()) for l in lines)


def plan(s):
    t = {"fps": 30}
    hook = s["hook"]
    dock = max(2.0, 0.6 + 0.2 * words(hook["lines"]))
    t["hook"] = {**hook, "in": 0.0, "lines_at": [0.12, 0.3, 0.48][: len(hook["lines"])], "dock": round(dock, 2)}

    beats, at = [], dock + 0.3
    for i, b in enumerate(s["beats"]):
        read = b.get("dur") or max(1.5, 0.5 + 0.2 * words(b["text"])) + 0.7 * len(b.get("items", []))
        if s.get("layout") == "story":
            read = max(read, 3.0)
        side = b.get("side", -1 if i % 2 == 0 else 1)
        beats.append({**b, "side": side, "in": round(at, 2), "react": round(at + 0.25, 2), "out": round(at + 0.35 + read, 2)})
        at = at + 0.35 + read + 0.15
    t["beats"] = beats

    hero = s.get("hero") or {"big": []}
    fx = bool(s.get("fixo", False))  # fixo: sem buraco entre o último card e o texto de virada
    calm = beats[-1]["out"] + (0.1 if fx else 0.05) if beats else dock + 0.3
    lead = calm + (0.05 if fx else 0.15)
    heroT = lead + (0.85 if hero.get("lead") else (0.1 if fx else 0.2))
    n = words(hero["big"])
    ws = [round(heroT + i * 0.14, 2) for i in range(n)]
    out = ws[-1] + max(1.6, 0.8 + 0.18 * n) if n else calm
    t["turn"] = {**hero, "calm": round(calm, 2), "lead_at": round(lead, 2), "hero": round(heroT, 2), "words": ws,
                 "sprout": round(heroT - 0.15, 2), "hearts": round(heroT + 0.85, 2), "out": round(out, 2)}

    cta = s["cta"]
    cin = out + 0.2
    pill = cin + 0.6
    ts = pill + 0.25
    te = ts + 0.09 * max(1, len(cta.get("typed", "")))
    # hold: extra seconds on the last screen; Reels hold 3 s by default (decided 11/12), Stories none
    end = max(te + 1.3, cin + 2.2) + cta.get("hold", 0 if s.get("layout") == "story" else 3)
    if s.get("layout") == "story":
        end = max(end, cin + 3.4)
    t["cta"] = {**cta, "in": round(cin, 2), "pill": round(pill, 2), "typeStart": round(ts, 2), "typeEnd": round(te, 2), "end": round(end, 2)}
    t["duration"] = math.ceil(end * 10) / 10
    t["id"] = s.get("id", "")
    t["layout"] = s.get("layout", "reel")
    t["night"] = bool(s.get("night", False))
    t["fixo"] = fx
    t["mae"] = s.get("mae", "morena")  # "branca" nas peças a partir de 15/12
    return t


def main():
    name = sys.argv[1]
    src = os.path.join(ROOT, "brotinho", "reels", f"{name}.json")
    if not os.path.exists(src):
        src = os.path.join(ROOT, "brotinho", "stories", f"{name}.json")
    with open(src, encoding="utf-8") as f:
        tl = plan(json.load(f))
    dst = os.path.join(ROOT, "timelines", "auto", f"brotinho-{name}.json")
    with open(dst, "w", encoding="utf-8") as f:
        json.dump(tl, f, ensure_ascii=False, indent=1)
    print(f"{dst}: {tl['duration']}s, {len(tl['beats'])} telas")


if __name__ == "__main__":
    main()
