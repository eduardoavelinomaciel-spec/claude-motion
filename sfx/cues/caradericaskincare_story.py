"""Sound for the "Comece aqui" Stories. One cue sheet, run once per story timeline:

    python3 -m sfx sfx/cues/caradericaskincare_story.py --timeline timelines/caradericaskincare-story1.json --out public/caradericaskincare-story1.wav
"""

from sfx.synth import blip, chime, envelope, pad, pop, whoosh

TIMELINE = "timelines/caradericaskincare-story1.json"
OUT = "public/caradericaskincare-story1.wav"
TARGET_LUFS = -14.0

# F major, same bed family as Reel 1.
BED = [174.61, 261.63, 329.63, 392.0, 440.0]
NOTES = [523.25, 587.33, 659.25, 698.46]


def score(mix, tl):
    dur = tl["duration"]
    put = mix.put
    volume = envelope([(0, 0.4), (0.5, 1), (dur - 0.6, 1), (dur, 0)])
    mix.put_stereo(0, *pad(dur, [(0, BED)], volume=volume), gain=0.036)

    put(tl.get("title", 0), whoosh(0.4, 500, 2600, peak=0.5), 0.12)
    put(tl.get("title", 0) + 0.25, blip(349.23, dur=0.4, tau=0.12), 0.14)
    if "line" in tl:
        put(tl["line"], whoosh(1.4, 300, 1200, peak=0.5, q=0.6), 0.05)
    for i, t in enumerate(tl.get("items", [])):
        put(t, pop(900 + i * 140, 450 + i * 60), 0.2, -0.3 + i * 0.2)
        put(t + 0.02, blip(NOTES[i], dur=0.35, tau=0.1), 0.1, -0.3 + i * 0.2)
    if "price" in tl:
        put(tl["price"], pop(1046.5, 523.25, dur=0.2), 0.28)
        put(tl["price"] + 0.08, chime([523.25, 698.46, 880.0, 1046.5], dur=1.8, tau=0.65), 0.15)
    put(tl["footer"], whoosh(0.35, 600, 2400, peak=0.45), 0.09)
    if "price" not in tl:
        put(tl["footer"] + 0.2, chime([698.46, 880.0, 1046.5], dur=1.6, tau=0.6), 0.10)
