from sfx.synth import pad, envelope, blip, chime
from brands.mentecura.assinatura import assinatura
TIMELINE = "brands/mentecura/video-09/timeline.json"
OUT = "brands/mentecura/video-09/som.wav"
TARGET_LUFS = -18.0

def score(mix, tl):
    d, I = tl["duration"], tl["items"]
    Em, C, Am, B, G = [82.41, 196, 246.94, 329.63], [130.81, 196, 261.63, 329.63], [110, 220, 261.63, 329.63], [123.47, 185, 246.94, 293.66], [98, 196, 246.94, 293.66]
    l, r = pad(d, [(0, Em), (I[0], C), (I[1], Am), (I[2], Em), (I[3], B), (tl["porque"], Em), (tl["vira"], C), (tl["end"], G)], envelope([(0, 0.6), (1.2, 1), (d - 1.2, 1), (d, 0.6)]), xfade=1.0)
    mix.put_stereo(0, l, r, 0.12)
    for t, f in zip(I, [392, 329.63, 293.66, 246.94]):  # cada desculpa, mais baixa e menor
        mix.put(t + 0.35, blip(f, 1.0, 0.3), 0.08)
        mix.put(t + 0.7, blip(f * 0.9439, 1.0, 0.3), 0.05)
    for i, f in enumerate([246.94, 293.66, 392, 493.88, 587.33]):  # o círculo volta a crescer
        mix.put(tl["vira"] + 0.4 + i * 0.42, blip(f, 1.6, 0.45), 0.06)
    mix.put(tl["end"] + 0.4, chime([392, 493.88, 587.33, 783.99], 2.4, 0.9), 0.06)
    assinatura(mix, tl, 392.0)
