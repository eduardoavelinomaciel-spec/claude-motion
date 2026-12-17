"""Sound for Brotinho de Mãe, Story S3 "Lembrete de cuidado" (qui 03/12).
Copied from brotinho-s2.py: CC0 samples from Meta Open Sound, times from timelines/brotinho-s3.json.

    python3 -m sfx sfx/cues/brotinho-s3.py
"""

from sfx.samples import load, piano

TIMELINE = "timelines/brotinho-s3.json"
OUT = "public/brotinho-s3.wav"
TARGET_LUFS = -14.0

P1 = (["F5", "F5", "C6", "C6", "D6", "D6", "C6"], [(0, "F2"), (0, "C4"), (4, "As2"), (4, "D4"), (6, "F2"), (6, "A3")])
P2 = (["As5", "As5", "A5", "A5", "G5", "G5", "F5"], [(0, "As2"), (0, "D4"), (2, "F2"), (2, "C4"), (4, "C3"), (4, "E3"), (6, "F2"), (6, "A3")])


def fx(name, **kw):
    return load("fx/" + name, **kw)


def score(mix, tl):
    ask, water, pause, cta = tl["ask"], tl["water"], tl["pause"], tl["cta"]
    put = mix.put

    phrase = tl["duration"] / 2
    beat = phrase / 8
    for i, (melody, bass) in enumerate([P1, P2]):
        t0 = i * phrase
        for k, n in enumerate(melody):
            put(t0 + k * beat, piano(n, vel=1), 0.55, 0.15)
        for b, n in bass:
            put(t0 + b * beat, piano(n, vel=1), 0.36, -0.2)

    # the opening line docks into the pill
    put(ask["dock"] - 0.05, fx("SWSH_Swoosh_OS_01.ogg"), 0.10)
    put(ask["dock"] + 0.3, fx("UIClick_CasualPopsBack_OS_01.ogg"), 0.16)

    # water: the glass pops in, fills, a check
    put(water["in"], fx("UIClick_CasualMusicalOpen_OS_01.ogg"), 0.14)
    put(water["react"], fx("UIClick_CasualPopsConfirm_OS_01.ogg"), 0.2, 0.5)
    put(water["sip"], fx("RAINInt_ForestCabinRain_cut5s.ogg", start=1.0, dur=0.8, fade_in=0.15, fade_out=0.3), 0.16, 0.5)
    put(water["sip"] + 0.8, fx("UIClick_CasualMusicalConfirm_OS_01.ogg"), 0.16, 0.5)

    # pause: the timer, a long breath of wind chimes, a heart when it completes
    put(pause["in"] - 0.05, fx("WHSH_WhooshSmall_OS_02.ogg"), 0.10)
    put(pause["react"], fx("UIClick_CasualPopsClose_OS_01.ogg"), 0.18, -0.5)
    put(pause["fill"][0], fx("MUSCChim_WindChimes_LOOP_01.ogg", start=1.0, dur=pause["fill"][1] - pause["fill"][0] + 0.4, fade_in=0.4, fade_out=0.8), 0.10, -0.3)
    put(pause["fill"][1] - 0.2, fx("UIMisc_BelltreeUp_OS_01.ogg", dur=1.6, fade_out=0.6), 0.16, -0.4)

    # CTA: the arrow draws down to the sticker
    put(cta["in"] - 0.05, fx("WHSH_WhooshSmall_OS_01.ogg"), 0.10)
    put(cta["arrow"], fx("SWSH_Swoosh_OS_05.ogg"), 0.10, 0.5)
    put(cta["arrow"] + 0.7, fx("UIClick_CasualPopsConfirm_OS_01.ogg"), 0.18, 0.5)
