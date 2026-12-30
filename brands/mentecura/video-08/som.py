from sfx.synth import pad, envelope, blip, chime
from brands.mentecura.assinatura import assinatura
TIMELINE = "brands/mentecura/video-08/timeline.json"
OUT = "brands/mentecura/video-08/som.wav"
TARGET_LUFS = -18.0

def score(mix, tl):
    d, I = tl["duration"], tl["items"]
    Am, F, Dm, E, C = [110, 220, 261.63, 329.63], [87.31, 174.61, 261.63, 349.23], [146.83, 220, 293.66, 349.23], [82.41, 164.81, 246.94, 329.63], [130.81, 196, 261.63, 329.63]
    l, r = pad(d, [(0, Am), (I[0], F), (I[1], C), (I[2], Dm), (I[3], E), (tl["corpo"], Am), (tl["end"], C)], envelope([(0, 0.6), (1.2, 1), (d - 1.2, 1), (d, 0.6)]), xfade=1.0)
    mix.put_stereo(0, l, r, 0.12)
    for i, t in enumerate(I):  # cada volta soma uma nota
        for j, f in enumerate([220, 261.63, 311.13, 329.63][: i + 1]):
            mix.put(t + 0.3 + j * 0.16, blip(f, 1.2, 0.35), 0.05)
    for x in (0.5, 0.8, 1.5, 1.8):  # batimentos
        mix.put(tl["corpo"] + x - 0.02, blip(65.41, 0.5, 0.12), 0.2)
    mix.put(tl["end"] + 0.3, chime([261.63, 392, 523.25, 659.25], 2.4, 0.9), 0.07)
    assinatura(mix, tl, 261.63)
