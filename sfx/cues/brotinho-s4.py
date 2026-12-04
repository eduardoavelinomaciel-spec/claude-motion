"""Sound for Brotinho de Mãe, Story S4 "Por dentro do app" (sex 04/12).
Copied from brotinho-s3.py: CC0 samples from Meta Open Sound, times from timelines/brotinho-s4.json.

    python3 -m sfx sfx/cues/brotinho-s4.py
"""

from sfx.samples import load, piano

TIMELINE = "timelines/brotinho-s4.json"
OUT = "public/brotinho-s4.wav"
TARGET_LUFS = -14.0

P1 = (["F5", "F5", "C6", "C6", "D6", "D6", "C6"], [(0, "F2"), (0, "C4"), (4, "As2"), (4, "D4"), (6, "F2"), (6, "A3")])
P2 = (["As5", "As5", "A5", "A5", "G5", "G5", "F5"], [(0, "As2"), (0, "D4"), (2, "F2"), (2, "C4"), (4, "C3"), (4, "E3"), (6, "F2"), (6, "A3")])


def fx(name, **kw):
    return load("fx/" + name, **kw)


def score(mix, tl):
    ask, items, link, dm = tl["ask"], tl["items"], tl["link"], tl["dm"]
    put = mix.put

    phrase = tl["duration"] / 2
    beat = phrase / 8
    for i, (melody, bass) in enumerate([P1, P2]):
        t0 = i * phrase
        for k, n in enumerate(melody):
            put(t0 + k * beat, piano(n, vel=1), 0.55, 0.15)
        for b, n in bass:
            put(t0 + b * beat, piano(n, vel=1), 0.36, -0.2)

    # the phone slides up from the bottom
    put(ask["phone"], fx("SWSH_Swoosh_OS_03.ogg"), 0.12, 0.5)
    put(ask["phone"] + 0.45, fx("UIClick_CasualMusicalOpen_OS_01.ogg"), 0.14, 0.5)
    # the opening line docks into the pill
    put(ask["dock"] - 0.05, fx("SWSH_Swoosh_OS_01.ogg"), 0.10)
    put(ask["dock"] + 0.3, fx("UIClick_CasualPopsBack_OS_01.ogg"), 0.16)

    # guides, recipes, teas: one pop per card, rising
    for k, c in enumerate(items["cards"]):
        put(c, fx("UIClick_CasualPopsConfirm_OS_01.ogg"), 0.16 + 0.02 * k, 0.5)
    put(items["cards"][-1] + 0.5, fx("UIMisc_BelltreeUp_OS_01.ogg", dur=1.4, fade_out=0.6), 0.13, 0.4)

    # link: the button pops, the arrow draws, the finger taps
    put(link["in"] - 0.05, fx("WHSH_WhooshSmall_OS_01.ogg"), 0.10)
    put(link["button"], fx("UIClick_CasualMusicalOpen_OS_01.ogg"), 0.14, 0.5)
    put(link["arrow"], fx("SWSH_Swoosh_OS_05.ogg"), 0.10, 0.5)
    put(link["tap"], fx("UIClick_CasualMusicalConfirm_OS_01.ogg"), 0.18, 0.5)

    # message: bubble, typing, a heart
    put(dm["in"] - 0.05, fx("WHSH_WhooshSmall_OS_02.ogg"), 0.10)
    put(dm["bubble"], fx("UIClick_CasualPopsClose_OS_01.ogg"), 0.18, -0.5)
    put(dm["bubble"] + 0.2, fx("UIClick_KeyboardTyping_OS_01.ogg", dur=0.8, fade_out=0.3), 0.08, -0.5)
    put(dm["heart"], fx("UIAlert_MusicTone_OS_02.ogg"), 0.14, -0.5)
