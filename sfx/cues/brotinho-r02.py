"""Sound for Brotinho de Mãe, Reel 2 ("Coisas que ninguém avisa sobre as primeiras semanas", qui 03/12).

Copied from brotinho-r01.py: the same piano lullaby bed and CC0 samples from Meta Open Sound
(sfx/samples/meta-open-sound). Every time comes from timelines/brotinho-r02.json.

    python3 -m sfx sfx/cues/brotinho-r02.py
"""

from sfx.samples import load, piano

TIMELINE = "timelines/brotinho-r02.json"
OUT = "public/brotinho-r02.wav"
TARGET_LUFS = -14.0

PHRASES = {
    1: (["F5", "F5", "C6", "C6", "D6", "D6", "C6"], [(0, "F2"), (0, "C4"), (4, "As2"), (4, "D4"), (6, "F2"), (6, "A3")]),
    2: (["As5", "As5", "A5", "A5", "G5", "G5", "F5"], [(0, "As2"), (0, "D4"), (2, "F2"), (2, "C4"), (4, "C3"), (4, "E3"), (6, "F2"), (6, "A3")]),
    3: (["C6", "C6", "As5", "As5", "A5", "A5", "G5"], [(0, "F2"), (0, "A3"), (2, "D3"), (2, "F3"), (4, "F2"), (4, "C4"), (6, "C3"), (6, "E3")]),
}


def fx(name, start=0.0, dur=None, fade_out=0.05, **kw):
    return load("fx/" + name, start=start, dur=dur, fade_out=fade_out, **kw)


def score(mix, tl):
    hook, s1, s2, s3, s4, turn, cta = (tl[k] for k in ("hook", "s1", "s2", "s3", "s4", "turn", "cta"))
    put = mix.put

    # --- bed: four lullaby phrases, a little warmer once the hero line lands
    phrase = tl["duration"] / 4
    beat = phrase / 8
    for i, ph in enumerate([1, 2, 3, 2]):
        t0 = i * phrase
        melody, bass = PHRASES[ph]
        warm = 1.0 if t0 + phrase < turn["calm"] else 1.25
        for k, n in enumerate(melody):
            put(t0 + k * beat, piano(n, vel=1), 0.55 * warm, 0.15)
        for b, n in bass:
            put(t0 + b * beat, piano(n, vel=1), 0.36 * warm, -0.2)

    # --- hook settles, docks to the label
    for i, t in enumerate(hook["lines"]):
        put(t - 0.05, fx(f"WHSH_WhooshSmall_OS_0{i + 1}.ogg"), 0.10, -0.3 + i * 0.3)
    put(hook["dock"] - 0.05, fx("SWSH_Swoosh_OS_01.ogg"), 0.10)
    put(hook["dock"] + 0.3, fx("UIClick_CasualPopsBack_OS_01.ogg"), 0.18)

    # --- four cards: pop in from alternating sides, a small breath out
    for b, pan in ((s1, -0.4), (s2, 0.4), (s3, -0.4), (s4, 0.4)):
        put(b["in"], fx("UIClick_CasualPopsConfirm_OS_01.ogg"), 0.2, pan)
        put(b["out"] - 0.04, fx("WHSH_WhooshSmall_OS_02.ogg"), 0.12, -pan)

    # 1: tired "z z", then the heart beats
    put(s1["react"] + 0.1, fx("UIMisc_BelltreeDown_OS_01.ogg", dur=1.2, fade_out=0.5), 0.10, -0.5)
    put(s1["react"] + 0.45, fx("UIClick_CasualMusicalConfirm_OS_01.ogg"), 0.14, 0.5)

    # 2: bottle, diaper, moon pop onto the loop
    for k, t in enumerate(s2["icons"]):
        put(t, fx("UIClick_CasualPopsClose_OS_01.ogg"), 0.18, 0.4 + 0.1 * k)
    put(s2["icons"][2] + 0.1, fx("TOONBoing_BounceCartoony_OS_01.ogg"), 0.12, 0.5)

    # 3: calendar pages tear off; sun, a quick rain, sun again
    for t in s3["flips"]:
        put(t, fx("PAPRHndl_PaperCrumple_OS_01.ogg", start=0.25, dur=0.3, fade_out=0.12), 0.16, 0.5)
    put(s3["react"], fx("AMBForst_ForestBirds_OS_01.ogg", dur=s3["rain"] - s3["react"], fade_in=0.3, fade_out=0.3), 0.18, 0.2)
    put(s3["rain"], fx("RAINInt_ForestCabinRain_cut5s.ogg", dur=s3["flips"][2] - s3["rain"] + 0.3, fade_in=0.2, fade_out=0.35), 0.26)

    # 4: unsure, then the light bulb
    put(s4["react"] + 0.1, fx("UIClick_CasualMusicalBack_OS_01.ogg"), 0.12, 0.4)
    put(s4["learn"], fx("UIAlert_MusicTone_OS_01.ogg", dur=1.2, fade_out=0.4), 0.14, 0.4)
    put(s4["sprout"], fx("MUSCChim_WindChimes_LOOP_01.ogg", start=1.0, dur=2.0, fade_out=0.9), 0.08, 0.5)

    # --- the turn: she hugs the baby, the warm line, hearts
    put(turn["calm"] - 0.05, fx("SWSH_Swoosh_OS_03.ogg"), 0.14)
    put(turn["calm"] + 0.2, fx("CLOTHMvmt_ClothingMovement_OS_01.ogg"), 0.16)
    put(turn["words"][4] + 0.3 - 0.245, fx("UIMisc_BelltreeUp_OS_01.ogg", dur=2.4, fade_out=0.8), 0.20)

    # --- CTA: the save pill, the bookmark fills
    put(cta["in"], fx("UIClick_CasualMusicalOpen_OS_01.ogg"), 0.14)
    put(cta["save"], fx("UIClick_CasualPopsConfirm_OS_01.ogg"), 0.2, 0.1)
