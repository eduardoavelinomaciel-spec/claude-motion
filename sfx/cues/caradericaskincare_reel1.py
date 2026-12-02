"""Sound design for CaraDeRicaReel1 ("Você lava o rosto errado?"). Every time comes from the timeline.

    python3 -m sfx sfx/cues/caradericaskincare_reel1.py
"""

from sfx.synth import blip, chime, click, envelope, pad, pop, riser, scratch, whoosh

TIMELINE = "timelines/caradericaskincare-reel1.json"
OUT = "public/caradericaskincare-reel1.wav"
TARGET_LUFS = -14.0

# F major, soft and warm: Fmaj9 under the errors, Bbmaj7 → F6/9 for the save and the logo.
BED_A = [174.61, 261.63, 329.63, 392.0, 440.0]
BED_B = [233.08, 293.66, 349.23, 440.0, 523.25]
BED_C = [174.61, 261.63, 349.23, 440.0, 587.33, 783.99]
ERR_NOTES = [349.23, 392.0, 440.0]
FIX_NOTES = [698.46, 783.99, 880.0]


def score(mix, tl):
    hook, errors, save, end = tl["hook"], tl["errors"], tl["save"], tl["end"]
    dur = tl["duration"]
    put = mix.put

    volume = envelope([
        (0, 0.55), (0.6, 1), (save["merge"], 1), (save["pop"], 0.45),
        (end["iris"], 0.6), (end["logo"] + 0.4, 1.15), (dur - 1.0, 1.15), (dur, 0),
    ])
    mix.put_stereo(0, *pad(dur, [(0, BED_A), (save["merge"], BED_B), (end["iris"], BED_C)], volume=volume), gain=0.034)

    # gancho
    put(hook["title"], chime([698.46, 880.0, 1046.5], dur=1.6, tau=0.55), 0.10)
    put(hook["underline"], scratch(0.55), 0.10, 0.2)
    put(hook["sub"], whoosh(0.3, 600, 2600, peak=0.45), 0.08)
    put(hook["exit"], whoosh(0.35, 2400, 600, peak=0.4), 0.12)

    for i, e in enumerate(errors):
        pan = -0.2 + i * 0.2
        put(e["enter"] - 0.2, whoosh(0.45, 400, 2200, peak=0.6), 0.14, pan)
        put(e["enter"], pop(500 + i * 90, 260), 0.22, pan)
        put(e["line"] + 0.1, blip(ERR_NOTES[i], dur=0.35, tau=0.1), 0.16, pan)
        put(e["fix"], scratch(0.4), 0.09, -0.3)
        put(e["fix"] + 0.15, whoosh(0.4, 500, 2600, peak=0.5), 0.10, 0.2)
        put(e["fix"] + 0.35, pop(FIX_NOTES[i] * 1.5, FIX_NOTES[i] * 0.9), 0.24, 0.4)
        put(e["fix"] + 0.38, blip(FIX_NOTES[i], dur=0.5, tau=0.15), 0.14, 0.4)
        put(e["exit"], whoosh(0.3, 2800, 700, peak=0.4), 0.10, pan)

    # salvar: os três marcadores entram no ícone
    put(save["merge"] - 0.05, riser(save["pop"] - save["merge"] + 0.05, f0=400, f1=3600), 0.14)
    for k in range(3):
        put(save["pop"] - 0.04 + k * 0.03, click(2200 - k * 300, dur=0.03), 0.14, (k - 1) * 0.4)
    put(save["pop"], pop(1046.5, 523.25, dur=0.2), 0.30)
    put(save["pop"] + 0.1, chime([523.25, 698.46, 880.0, 1046.5], dur=1.8, tau=0.65), 0.16)
    put(save["text"], whoosh(0.3, 600, 2400, peak=0.45), 0.09)

    # final
    put(end["iris"], whoosh(0.8, 300, 3200, peak=0.7, q=0.7), 0.22)
    put(end["logo"] + 0.15, chime([349.23, 523.25, 698.46, 880.0, 1174.66], dur=2.6, tau=1.0), 0.18)
    put(end["line"] + 0.1, blip(1046.5, dur=0.4, tau=0.12), 0.08)
