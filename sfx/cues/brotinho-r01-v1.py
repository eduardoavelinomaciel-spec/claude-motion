"""Sound for Brotinho de Mãe, Reel 1 ("Frases que toda mãe de recém-nascido já ouviu").
Soft and low, in F major. Every time comes from timelines/brotinho-r01.json.

    python3 -m sfx sfx/cues/brotinho-r01.py
"""

from sfx.synth import blip, chime, click, envelope, pad, pop, scratch, whoosh

TIMELINE = "timelines/brotinho-r01.json"
OUT = "public/brotinho-r01-v1.wav"
TARGET_LUFS = -14.0

F_MAJ7 = [174.61, 220.0, 261.63, 329.63]
D_M9 = [146.83, 220.0, 261.63, 349.23, 329.63]
BB_MAJ7 = [116.54, 174.61, 220.0, 293.66]
F_ADD9 = [174.61, 261.63, 349.23, 392.0, 440.0, 523.25]
BB_ADD9 = [116.54, 233.08, 293.66, 349.23, 523.25]
WORDS = [698.46, 783.99, 880.0, 1046.5, 1396.9]


def score(mix, tl):
    hook, p1, p2, p3, turn, cta = tl["hook"], tl["p1"], tl["p2"], tl["p3"], tl["turn"], tl["cta"]
    dur = tl["duration"]
    put = mix.put

    calm = turn["calm"]
    volume = envelope([
        (0, 0.6), (0.8, 1), (calm - 0.2, 1), (calm + 0.15, 0.45),
        (turn["hero"], 1.2), (dur - 1.0, 1.2), (dur, 0),
    ])
    chords = [(0, F_MAJ7), (p2["in"], D_M9), (p3["in"], BB_MAJ7), (turn["hero"], F_ADD9), (cta["in"], BB_ADD9), (cta["typeEnd"], F_ADD9)]
    mix.put_stereo(0, *pad(dur, chords, volume=volume, tremolo=0.12, detune=0.0), gain=0.03)

    # hook: the title settles line by line, the underline draws
    for i, (t, n) in enumerate(zip(hook["lines"], [523.25, 587.33, 698.46])):
        put(t, blip(n, dur=0.45, tau=0.14), 0.12, -0.2 + i * 0.2)
    put(hook["lines"][2] + 0.5, scratch(0.6), 0.06, 0.1)
    put(hook["dock"], whoosh(0.45, 800, 3000, peak=0.4), 0.08)
    put(hook["dock"] + 0.4, pop(1200, 700), 0.12)

    # the three phrases: a bubble pops in from the side it is spoken from
    for beat, pan, note in ((p1, -0.45, 392.0), (p2, 0.45, 440.0), (p3, -0.45, 349.23)):
        put(beat["in"], pop(520, 260), 0.26, pan)
        put(beat["in"] + 0.02, blip(note, dur=0.5, tau=0.16), 0.10, pan)
        put(beat["out"], whoosh(0.32, 1800, 600, peak=0.35), 0.08, -pan)
    # reactions: "!!" over the wide-awake baby, a clock racing, a tangle of thoughts
    put(p1["react"] + 0.15, pop(1500, 1900, dur=0.1), 0.10, -0.5)
    put(p1["react"] + 0.27, pop(1700, 2100, dur=0.1), 0.09, -0.5)
    for k in range(14):
        put(p2["react"] + 0.1 + k * 0.11, click(2400 if k % 2 else 2000, dur=0.03), 0.07, 0.55)
    put(p3["react"] + 0.1, scratch(1.1), 0.08, 0.5)

    # the turn: everything clears, the warm line arrives word by word
    put(calm, whoosh(0.6, 2600, 400, peak=0.5), 0.10)
    put(turn["lead"], blip(523.25, dur=0.6, tau=0.2), 0.08)
    put(turn["sprout"], whoosh(1.1, 300, 1600, peak=0.8, q=0.6), 0.06)
    for i, (t, n) in enumerate(zip(turn["words"], WORDS)):
        put(t, blip(n, dur=0.6, tau=0.2), 0.12, -0.3 + i * 0.15)
    put(turn["words"][4] + 0.3, chime([698.46, 880.0, 1046.5, 1396.9], dur=2.4, tau=0.9), 0.14)
    for i in range(6):
        put(turn["hearts"] + i * 0.38, pop(1800 + i * 90, 1300, dur=0.12), 0.05, -0.5 if i % 2 == 0 else 0.5)
    put(turn["out"], whoosh(0.4, 600, 2600, peak=0.4), 0.08)

    # CTA: lines, the comment pill, "@amiga" typed, a heart
    for i in range(3):
        put(cta["in"] + i * 0.12, blip([523.25, 587.33, 698.46][i], dur=0.4, tau=0.12), 0.09)
    put(cta["pill"], pop(700, 350), 0.2)
    mix.typing(cta["typeStart"], cta["typeEnd"], 5, gain=(0.08, 0.12))
    put(cta["typeEnd"] + 0.15, pop(1400, 900), 0.14, 0.3)
    put(cta["typeEnd"] + 0.17, chime([1046.5, 1396.9, 1760.0], dur=1.8, tau=0.7), 0.08, 0.3)
