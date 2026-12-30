from sfx.synth import pad, envelope, blip, chime
from brands.mentecura.assinatura import assinatura
TIMELINE = "brands/mentecura/video-05/timeline.json"
OUT = "brands/mentecura/video-05/som.wav"
TARGET_LUFS = -18.0

def score(mix, tl):
    d, I = tl["duration"], tl["items"]
    C, Am, F, G = [130.81, 196, 261.63, 329.63], [110, 220, 261.63, 329.63], [87.31, 174.61, 261.63, 349.23], [98, 196, 246.94, 293.66]
    l, r = pad(d, [(0, C), (I[0], Am), (I[1], F), (I[2], Am), (I[3], G), (tl["end"], C)], envelope([(0, 0.6), (1.2, 1), (d - 1.2, 1), (d, 0.6)]), xfade=1.2)
    mix.put_stereo(0, l, r, 0.12)
    for t, f in zip(I, [392, 329.63, 293.66, 261.63]):  # a nota desce junto com a bateria
        mix.put(t + 0.2, blip(f, 1.4, 0.4), 0.08)
    for i, f in enumerate([261.63, 329.63, 392, 523.25]):  # e sobe quando recarrega
        mix.put(tl["end"] + 0.4 + i * 0.7, blip(f, 1.6, 0.45), 0.06)
    mix.put(tl["end"] + 3.3, chime([523.25, 659.25, 783.99], 1.5, 0.6), 0.03)
    assinatura(mix, tl, 261.63)
