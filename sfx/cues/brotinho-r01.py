"""Sound for Brotinho de Mãe, Reel 1 ("Frases que toda mãe de recém-nascido já ouviu").

All sounds are CC0 recordings from Meta Open Sound (sfx/samples/meta-open-sound):
a soft piano lullaby ("Brilha, brilha, estrelinha", public-domain melody) as the bed,
gentle pops for the speech bubbles, a racing clock, real keystrokes and a bell tree
on the warm line. Every time comes from timelines/brotinho-r01.json.

    python3 -m sfx sfx/cues/brotinho-r01.py
"""

from sfx.samples import load, piano

TIMELINE = "timelines/brotinho-r01.json"
OUT = "public/brotinho-r01.wav"
TARGET_LUFS = -14.0

# Melody an octave up (music-box register), in F major. Each phrase is 8 beats: 6 quarters + a half note.
PHRASES = {
    1: (["F5", "F5", "C6", "C6", "D6", "D6", "C6"], [(0, "F2"), (0, "C4"), (4, "As2"), (4, "D4"), (6, "F2"), (6, "A3")]),
    2: (["As5", "As5", "A5", "A5", "G5", "G5", "F5"], [(0, "As2"), (0, "D4"), (2, "F2"), (2, "C4"), (4, "C3"), (4, "E3"), (6, "F2"), (6, "A3")]),
    3: (["C6", "C6", "As5", "As5", "A5", "A5", "G5"], [(0, "F2"), (0, "A3"), (2, "D3"), (2, "F3"), (4, "F2"), (4, "C4"), (6, "C3"), (6, "E3")]),
}
FX = "fx/"


def fx(name, start=0.0, dur=None, fade_out=0.05):
    return load(FX + name, start=start, dur=dur, fade_out=fade_out)


def score(mix, tl):
    hook, p1, p2, p3, turn, cta = tl["hook"], tl["p1"], tl["p2"], tl["p3"], tl["turn"], tl["cta"]
    dur = tl["duration"]
    put = mix.put

    # --- bed: four phrases fill the video, the last one lands on F and rings out
    phrase = dur / 4
    beat = phrase / 8
    for i, ph in enumerate([1, 2, 3, 2]):
        t0 = i * phrase
        melody, bass = PHRASES[ph]
        warm = 1.0 if t0 + phrase < turn["hero"] else 1.25
        for k, n in enumerate(melody):
            put(t0 + k * beat, piano(n, vel=1), 0.55 * warm, 0.15)
        for b, n in bass:
            put(t0 + b * beat, piano(n, vel=1), 0.36 * warm, -0.2)

    # --- hook: the title settles, then docks into the small label
    for i, t in enumerate(hook["lines"]):
        put(t - 0.05, fx(f"WHSH_WhooshSmall_OS_0{i + 1}.ogg"), 0.10, -0.3 + i * 0.3)
    put(hook["dock"] - 0.05, fx("SWSH_Swoosh_OS_01.ogg"), 0.10)
    put(hook["dock"] + 0.35, fx("UIClick_CasualPopsBack_OS_01.ogg"), 0.18)

    # --- the three phrases: a bubble pops in from the side it is spoken from, and leaves with a breath
    for beat_, pan in ((p1, -0.45), (p2, 0.45), (p3, -0.45)):
        put(beat_["in"], fx("UIClick_CasualPopsConfirm_OS_01.ogg"), 0.2, pan)
        put(beat_["out"] - 0.04, fx("WHSH_WhooshSmall_OS_02.ogg"), 0.14, -pan)
    # the baby's eyes pop open
    put(p1["react"] + 0.15, fx("TOONBoing_BounceCartoony_OS_01.ogg"), 0.16, -0.3)
    # the clock races: real ticks, cut short and packed tight
    ticks = [0.6, 1.135, 1.7, 2.235, 2.8, 3.34]
    for k in range(13):
        src = ticks[k % len(ticks)]
        put(p2["react"] + 0.08 + k * 0.13, fx("CLOCKTick_ClockCreepy_OS_01.ogg", start=src - 0.01, dur=0.09, fade_out=0.03), 0.22, 0.5)
    # tangled thoughts behind the forced smile
    put(p3["react"] + 0.1, fx("PAPRHndl_PaperCrumple_OS_01.ogg", start=0.2, dur=0.9, fade_out=0.3), 0.18, 0.45)
    put(p3["react"] + 0.02, fx("UIClick_CasualMusicalBack_OS_01.ogg"), 0.12, 0.1)

    # --- the turn: everything clears, she hugs the baby, the warm line arrives
    put(turn["calm"] - 0.05, fx("SWSH_Swoosh_OS_03.ogg"), 0.16)
    put(turn["calm"] + 0.3, fx("CLOTHMvmt_ClothingMovement_OS_01.ogg"), 0.18)
    put(turn["words"][4] + 0.3 - 0.245, fx("UIMisc_BelltreeUp_OS_01.ogg", dur=2.6, fade_out=0.8), 0.20)
    put(turn["sprout"], fx("MUSCChim_WindChimes_LOOP_01.ogg", start=1.0, dur=3.2, fade_out=1.2), 0.10, 0.5)
    put(turn["out"] - 0.03, fx("WHSH_WhooshSmall_OS_03.ogg"), 0.12)

    # --- CTA: the comment pill, "@amiga" typed with real keys, a heart
    put(cta["pill"], fx("UIClick_CasualMusicalOpen_OS_01.ogg"), 0.14)
    keys = [2.94, 3.03, 3.145, 3.46, 3.55]
    span = cta["typeEnd"] - cta["typeStart"]
    for k, src in enumerate(keys):
        put(cta["typeStart"] + span * k / len(keys), fx("UIClick_KeyboardTyping_OS_01.ogg", start=src - 0.008, dur=0.08, fade_out=0.02), 0.30, -0.2 + k * 0.1)
    put(cta["typeEnd"] + 0.15, fx("UIClick_CasualMusicalConfirm_OS_01.ogg"), 0.16, 0.3)
