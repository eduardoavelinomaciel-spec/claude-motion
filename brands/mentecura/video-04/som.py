import math
from sfx.synth import pad, envelope, bandnoise, blip, chime, SR
from brands.mentecura.assinatura import assinatura
TIMELINE = "brands/mentecura/video-04/timeline.json"
OUT = "brands/mentecura/video-04/som.wav"
TARGET_LUFS = -18.0  # baixo de propósito: é um vídeo para acalmar

def score(mix, tl):
    d = tl["duration"]
    D, Bm, G, A = [73.42, 146.83, 220, 369.99], [123.47, 185, 246.94, 369.99], [98, 196, 246.94, 293.66], [110, 220, 277.18, 329.63]
    mid = tl["drift"] + 2 * tl["driftEvery"]
    l, r = pad(d, [(0, D), (tl["river"], G), (tl["leaf"], Bm), (tl["drift"], G), (mid, A), (tl["end"], D)], envelope([(0, 0.6), (1.5, 1), (d - 1.5, 1), (d, 0.6)]), xfade=1.5)
    mix.put_stereo(0, l, r, 0.12)
    n = int(d * SR)
    for pan, ph in ((-0.6, 0.0), (0.6, 2.1)):  # água: ruído suave que sobe e desce em ciclos inteiros
        w = bandnoise(n, lambda k: 620 + 200 * math.sin(2 * math.pi * 7 * k / n + ph), 0.6)
        mix.put(0, [v * (0.7 + 0.3 * math.sin(2 * math.pi * 5 * k / n + ph)) for k, v in enumerate(w)], 0.035, pan=pan)
    for i in range(len(tl["thoughts"])):
        mix.put(tl["drift"] + i * tl["driftEvery"] + 0.6, blip([587.33, 554.37, 493.88, 440][i], 1.6, 0.45), 0.04, pan=-0.4)
    mix.put(tl["end"] + 0.2, chime([440, 587.33, 739.99], 3, 1.1), 0.05)
    assinatura(mix, tl, 293.66)
