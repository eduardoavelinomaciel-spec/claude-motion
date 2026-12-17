"""Sound for any Brotinho Reel made from a script (brotinho/reels/<nome>.json → timelines/brotinho-<nome>.json).

    python3 -m sfx sfx/cues/brotinho-reel.py --timeline timelines/brotinho-r02.json --out public/brotinho-r02.wav

CC0 samples from Meta Open Sound: the piano lullaby bed, pops for each screen, one sound per prop,
bell tree on the warm line, real keys on the CTA.
"""

from sfx.samples import load, piano

TARGET_LUFS = -14.0

PHRASES = {
    1: (["F5", "F5", "C6", "C6", "D6", "D6", "C6"], [(0, "F2"), (0, "C4"), (4, "As2"), (4, "D4"), (6, "F2"), (6, "A3")]),
    2: (["As5", "As5", "A5", "A5", "G5", "G5", "F5"], [(0, "As2"), (0, "D4"), (2, "F2"), (2, "C4"), (4, "C3"), (4, "E3"), (6, "F2"), (6, "A3")]),
    3: (["C6", "C6", "As5", "As5", "A5", "A5", "G5"], [(0, "F2"), (0, "A3"), (2, "D3"), (2, "F3"), (4, "F2"), (4, "C4"), (6, "C3"), (6, "E3")]),
}
TICKS = [0.6, 1.135, 1.7, 2.235, 2.8, 3.34]
KEYS = [2.94, 3.03, 3.145, 3.46, 3.55]


def fx(name, **kw):
    return load("fx/" + name, **kw)


def prop_sound(put, kind, at, until):
    if kind == "relogio":
        for k in range(int((until - at) / 0.13)):
            src = TICKS[k % len(TICKS)]
            put(at + 0.08 + k * 0.13, fx("CLOCKTick_ClockCreepy_OS_01.ogg", start=src - 0.01, dur=0.09, fade_out=0.03), 0.22, 0.5)
    elif kind == "rabisco":
        put(at + 0.1, fx("PAPRHndl_PaperCrumple_OS_01.ogg", start=0.2, dur=0.9, fade_out=0.3), 0.18, 0.45)
    elif kind == "susto":
        put(at + 0.15, fx("TOONBoing_BounceCartoony_OS_01.ogg"), 0.16, -0.3)
    elif kind == "lagrima":
        put(at + 0.1, fx("UIClick_CasualMusicalBack_OS_01.ogg"), 0.12)
    elif kind == "tempo":
        mid = at + (until - at) / 2
        put(at, fx("AMBForst_ForestBirds_OS_01.ogg", dur=mid - at, fade_in=0.3, fade_out=0.4), 0.2, 0.4)
        put(mid, fx("RAINInt_ForestCabinRain_cut5s.ogg", dur=until - mid + 0.3, fade_in=0.4, fade_out=0.5), 0.3, 0.3)
    elif kind == "duvida":
        put(at + 0.1, fx("TOONBoing_BounceCartoony_OS_03.ogg"), 0.12, 0.4)
    elif kind == "zzz":
        put(at + 0.1, fx("UIMisc_BelltreeDown_OS_01.ogg", dur=1.6, fade_out=0.6), 0.1)


def score(mix, tl):
    hook, beats, turn, cta = tl["hook"], tl["beats"], tl["turn"], tl["cta"]
    put = mix.put
    dur = tl["duration"]

    # lullaby bed: as many 8-beat phrases as fit, ~0.55 s a beat, ending on phrase 2 (lands on F)
    n = max(2, round(dur / 4.4))
    order = ([1, 2, 3] * 4)[: n - 1] + [2]
    phrase = dur / n
    beat = phrase / 8
    for i, ph in enumerate(order):
        t0 = i * phrase
        warm = 1.25 if t0 >= turn["hero"] - 0.5 else 1.0
        melody, bass = PHRASES[ph]
        for k, note in enumerate(melody):
            put(t0 + k * beat, piano(note, vel=1), 0.55 * warm, 0.15)
        for b, note in bass:
            put(t0 + b * beat, piano(note, vel=1), 0.36 * warm, -0.2)

    for i, t in enumerate(hook["lines_at"]):
        put(t - 0.05, fx(f"WHSH_WhooshSmall_OS_0{i % 3 + 1}.ogg"), 0.10, -0.3 + i * 0.3)
    put(hook["dock"] - 0.05, fx("SWSH_Swoosh_OS_01.ogg"), 0.10)
    if hook.get("label"):
        put(hook["dock"] + 0.35, fx("UIClick_CasualPopsBack_OS_01.ogg"), 0.18)

    for b in beats:
        pan = 0.45 * b["side"]
        put(b["in"], fx("UIClick_CasualPopsConfirm_OS_01.ogg"), 0.2, pan)
        put(b["out"] - 0.04, fx("WHSH_WhooshSmall_OS_02.ogg"), 0.14, -pan)
        for k, _ in enumerate(b.get("items", [])):
            at = b["in"] + 0.5 + k * ((b["out"] - b["in"] - 0.9) / len(b["items"]))
            put(at, fx("UIClick_CasualMusicalConfirm_OS_01.ogg", dur=0.5, fade_out=0.2), 0.10, 0.2)
        if b.get("prop") == "celular":
            put(b["react"] + 0.1, fx("UIClick_CasualMusicalOpen_OS_01.ogg"), 0.12, 0.5)
        if b.get("prop"):
            prop_sound(put, b["prop"], b["react"], b["out"])

    put(turn["calm"] - 0.05, fx("SWSH_Swoosh_OS_03.ogg"), 0.16)
    put(turn["calm"] + 0.3, fx("CLOTHMvmt_ClothingMovement_OS_01.ogg"), 0.18)
    if turn["words"]:
        put(turn["words"][-1] + 0.3 - 0.245, fx("UIMisc_BelltreeUp_OS_01.ogg", dur=2.6, fade_out=0.8), 0.20)
    if turn["words"]:
        put(turn["sprout"], fx("MUSCChim_WindChimes_LOOP_01.ogg", start=1.0, dur=3.2, fade_out=1.2), 0.10, 0.5)
    put(turn["out"] - 0.03, fx("WHSH_WhooshSmall_OS_03.ogg"), 0.12)

    if cta.get("sticker"):
        put(cta["pill"], fx("SWSH_Swoosh_OS_05.ogg"), 0.10, 0.5)
        put(cta["pill"] + 0.7, fx("UIClick_CasualPopsConfirm_OS_01.ogg"), 0.18, 0.5)
    else:
        put(cta["pill"], fx("UIClick_CasualMusicalOpen_OS_01.ogg"), 0.14)
    typed = cta.get("typed", "")
    span = cta["typeEnd"] - cta["typeStart"]
    for k in range(len(typed)):
        src = KEYS[k % len(KEYS)]
        put(cta["typeStart"] + span * k / max(1, len(typed)), fx("UIClick_KeyboardTyping_OS_01.ogg", start=src - 0.008, dur=0.08, fade_out=0.02), 0.30, -0.2 + (k % 5) * 0.1)
    put(cta["typeEnd"] + 0.15, fx("UIClick_CasualMusicalConfirm_OS_01.ogg"), 0.16, 0.3)
