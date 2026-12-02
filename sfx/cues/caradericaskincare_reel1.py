"""Sound for CaraDeRicaReel1, identidade v2: Mixkit "Classical Jazz" bed + soft Mixkit effects.
Every time comes from the timeline.

    python3 -m sfx sfx/cues/caradericaskincare_reel1.py
"""

from sfx.samples import load
from sfx.synth import envelope

TIMELINE = "timelines/caradericaskincare-reel1.json"
OUT = "public/caradericaskincare-reel1.wav"
TARGET_LUFS = -14.0

A = "public/audio/mixkit/"
MUSIC = A + "music-classical-jazz-1105.mp3"


def mono(path, *args, **kw):
    left, right = load(path, *args, **kw)
    return [(a + b) * 0.5 for a, b in zip(left, right)]


def score(mix, tl):
    hook, errors, save, end = tl["hook"], tl["errors"], tl["save"], tl["end"]
    dur = tl["duration"]

    # trilha: entra cheia (o gancho precisa de energia), recua sob o "salvar", volta no final
    left, right = load(MUSIC, 0, dur, fade_in=0.15, fade_out=1.6)
    vol = envelope([(0, 1), (save["merge"], 1), (save["pop"], 0.6), (end["iris"], 0.7), (end["logo"] + 0.5, 1), (dur, 1)])
    n = len(left)
    sr = n / dur
    left = [x * vol(i / sr) for i, x in enumerate(left)]
    right = [x * vol(i / sr) for i, x in enumerate(right)]
    mix.put_stereo(0, left, right, gain=0.55)

    harp = load(A + "sfx-relaxing-harp-sweep-2628.mp3", 0, 2.6, fade_out=0.8)
    sparkle = mono(A + "sfx-magic-sparkle-touch-3083.mp3", 0, 1.6, fade_out=0.6)
    woosh = mono(A + "sfx-air-woosh-1489.mp3", 0, 1.2, fade_out=0.4)
    bell = mono(A + "sfx-relaxing-bell-chime-3109.mp3")
    glow = load(A + "sfx-sparkling-fairy-glow-870.mp3", 0, 3.0, fade_out=1.0)
    swoosh = mono(A + "sfx-magic-sparkle-whoosh-2350.mp3", 0, 2.0, fade_out=0.6)

    mix.put_stereo(hook["title"], *harp, gain=0.35)
    mix.put(hook["underline"] + 0.7, sparkle, 0.22, 0.4)
    for i, e in enumerate(errors):
        mix.put(e["enter"] - 0.15, woosh, 0.16, -0.2 + i * 0.2)
        mix.put(e["fix"] + 0.35, sparkle, 0.26, 0.35)
    mix.put(save["pop"], bell, 0.38)
    mix.put(end["iris"] - 0.1, swoosh, 0.24)
    mix.put_stereo(end["logo"], *glow, gain=0.30)
