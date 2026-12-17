"""Sound for Brotinho de Mãe, Story S2 "Rotina real" (qua 02/12).
CC0 samples from Meta Open Sound, times from timelines/brotinho-s2.json.

    python3 -m sfx sfx/cues/brotinho-s2.py
"""

from sfx.samples import load, piano

TIMELINE = "timelines/brotinho-s2.json"
OUT = "public/brotinho-s2.wav"
TARGET_LUFS = -14.0

P1 = (["F5", "F5", "C6", "C6", "D6", "D6", "C6"], [(0, "F2"), (0, "C4"), (4, "As2"), (4, "D4"), (6, "F2"), (6, "A3")])
P2 = (["As5", "As5", "A5", "A5", "G5", "G5", "F5"], [(0, "As2"), (0, "D4"), (2, "F2"), (2, "C4"), (4, "C3"), (4, "E3"), (6, "F2"), (6, "A3")])


def fx(name, **kw):
    return load("fx/" + name, **kw)


def score(mix, tl):
    ask, light, heavy, cta = tl["ask"], tl["light"], tl["heavy"], tl["cta"]
    put = mix.put

    # bed: the same lullaby as the Reel, two phrases stretched over the clip
    phrase = tl["duration"] / 2
    beat = phrase / 8
    for i, (melody, bass) in enumerate([P1, P2]):
        t0 = i * phrase
        for k, n in enumerate(melody):
            put(t0 + k * beat, piano(n, vel=1), 0.55, 0.15)
        for b, n in bass:
            put(t0 + b * beat, piano(n, vel=1), 0.36, -0.2)

    # the question docks into the pill
    put(ask["dock"] - 0.05, fx("SWSH_Swoosh_OS_01.ogg"), 0.10)
    put(ask["dock"] + 0.3, fx("UIClick_CasualPopsBack_OS_01.ogg"), 0.16)

    # a light day: bright pop for the sun, birds outside
    put(light["in"], fx("UIClick_CasualMusicalOpen_OS_01.ogg"), 0.14)
    put(light["react"] + 0.1, fx("UIClick_CasualPopsConfirm_OS_01.ogg"), 0.2, 0.5)
    put(light["react"], fx("AMBForst_ForestBirds_OS_01.ogg", dur=heavy["in"] - light["react"], fade_in=0.4, fade_out=0.5), 0.22, 0.3)

    # a heavy day: the cloud rolls in and it rains
    put(heavy["react"], fx("UIClick_CasualMusicalBack_OS_01.ogg"), 0.14)
    put(heavy["react"] + 0.05, fx("RAINInt_ForestCabinRain_cut5s.ogg", dur=heavy["clear"] - heavy["react"] + 0.4, fade_in=0.5, fade_out=0.6), 0.32)
    put(heavy["clear"], fx("WHSH_WhooshSmall_OS_02.ogg"), 0.12)

    # CTA: the arrow draws down to the sticker
    put(cta["in"] - 0.05, fx("WHSH_WhooshSmall_OS_01.ogg"), 0.10)
    put(cta["arrow"], fx("SWSH_Swoosh_OS_05.ogg"), 0.10, 0.5)
    put(cta["arrow"] + 0.7, fx("UIClick_CasualPopsConfirm_OS_01.ogg"), 0.18, 0.5)
