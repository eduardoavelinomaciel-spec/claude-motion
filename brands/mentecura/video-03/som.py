from sfx.synth import pad, envelope, blip, chime
from brands.mentecura.assinatura import assinatura
TIMELINE = "brands/mentecura/video-03/timeline.json"
OUT = "brands/mentecura/video-03/som.wav"
TARGET_LUFS = -18.0  # baixo de propósito: é um vídeo para acalmar

def score(mix, tl):
    d = tl["duration"]
    G, Em, C, D = [98, 196, 246.94, 293.66], [82.41, 164.81, 246.94, 329.63], [130.81, 196, 261.63, 329.63], [146.83, 220, 293.66, 369.99]
    half = tl["taps"] + tl["tapEvery"] * tl["tapCount"] / 2
    l, r = pad(d, [(0, G), (tl["cross"], Em), (tl["touch"], C), (tl["taps"], G), (half, C), (tl["end"], G)], envelope([(0, 0.6), (1.5, 1), (d - 1.5, 1), (d, 0.6)]), xfade=1.5)
    mix.put_stereo(0, l, r, 0.12)
    for i in range(tl["tapCount"]):  # um toque por lado, no fone alterna os ouvidos
        t, side = tl["taps"] + i * tl["tapEvery"], -0.75 if i % 2 == 0 else 0.75
        mix.put(t, blip(196 if i % 2 == 0 else 246.94, 0.9, 0.18), 0.16, pan=side)
    mix.put(tl["end"] + 0.2, chime([392, 493.88, 587.33], 3, 1.1), 0.05)
    assinatura(mix, tl, 392.0)
