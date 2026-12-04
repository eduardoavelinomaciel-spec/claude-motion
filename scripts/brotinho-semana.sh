#!/bin/sh
# Produces every Brotinho piece listed in a week manifest, without any agent work.
#   sh scripts/brotinho-semana.sh brotinho/semana-04-09.json            everything
#   sh scripts/brotinho-semana.sh brotinho/semana-04-09.json sab-05-12  one day
# Output: entregas/<dia>/... Nothing is deleted; existing files are overwritten only by the same piece.
set -e
cd "$(dirname "$0")/.."
[ -e /opt/pw-browsers/chromium ] && export REMOTION_BROWSER=${REMOTION_BROWSER:-/opt/pw-browsers/chromium}
mkdir -p out
python3 - "$1" "$2" <<'PY' > out/semana-cmds.sh
import json, shlex, sys
weeks = json.load(open(sys.argv[1], encoding="utf-8"))
only = sys.argv[2] if len(sys.argv) > 2 and sys.argv[2] else None
q = shlex.quote
for day, items in weeks.items():
    if only and day != only:
        continue
    d = f"entregas/{day}"
    print(f"mkdir -p {d}; echo '== {day}'")
    for it in items:
        if "video" in it:
            v = it["video"]
            print(f"sh scripts/brotinho.sh reel {v} >/dev/null && cp entregas/brotinho-{v}.mp4 {d}/{q(it['nome'] + '.mp4')} && echo '  {it['nome']}.mp4'")
        elif "still" in it:
            print(f"npx remotion still {it['still']} {d}/{q(it['nome'] + '.png')} --props={q(json.dumps(it['props'], ensure_ascii=False))} --log=error && echo '  {it['nome']}.png'")
        elif "slides" in it:
            sd = f"{d}/{it['slides']}"
            print(f"mkdir -p {q(sd)}")
            for i, sl in enumerate(it["lista"], 1):
                props = {"n": i, "total": it["total"], **sl}
                if i == it["total"]:
                    props["cta"] = it.get("cta")
                print(f"npx remotion still BrotinhoSlide {q(sd + f'/slide-{i}.png')} --props={q(json.dumps(props, ensure_ascii=False))} --log=error")
            print(f"echo '  {it['slides']}/ (6 slides)'")
        elif "arquivo" in it:
            print(f"cp {q(it['arquivo'])} {d}/{q(it['nome'])} && echo '  {it['nome']}'")
        elif "comp" in it:
            print(f"sh scripts/brotinho.sh {it['comp']} {it['som']} >/dev/null && cp entregas/brotinho-{it['som']}.mp4 {d}/{q(it['nome'] + '.mp4')} && echo '  {it['nome']}.mp4'")
        elif "copia" in it:
            print(f"cp -r {q(it['copia'])}/. {d}/ 2>/dev/null && echo '  {it['nome']}'")
PY
sh out/semana-cmds.sh
