from sfx.synth import pad, envelope, blip, chime
from brands.mentecura.assinatura import assinatura
TIMELINE = "brands/mentecura/video-07/timeline.json"
OUT = "brands/mentecura/video-07/som.wav"
TARGET_LUFS = -18.0

def score(mix, tl):
    d, H, K = tl["duration"], tl["hard"], tl["kind"]
    Dm, F, Bb, C = [146.83, 220, 293.66, 349.23], [87.31, 174.61, 261.63, 349.23], [116.54, 233.08, 293.66, 349.23], [130.81, 196, 261.63, 329.63]
    l, r = pad(d, [(0, Dm), (K[0], F), (H[1], Dm), (K[1], Bb), (H[2], Dm), (K[2], C), (tl["end"], F)], envelope([(0, 0.6), (1.2, 1), (d - 1.2, 1), (d, 0.6)]), xfade=0.9)
    mix.put_stereo(0, l, r, 0.12)
    for t in H[1:]:  # balão enrijece: duas notas próximas, graves
        mix.put(t + 0.1, blip(220, 0.9, 0.25), 0.06)
        mix.put(t + 0.28, blip(233.08, 0.9, 0.25), 0.05)
    for t, c in zip(K, ([349.23, 440, 523.25], [349.23, 466.16, 587.33], [392, 523.25, 659.25])):  # balão amolece
        mix.put(t + 0.35, chime(c, 1.8, 0.7), 0.06)
    for i, f in enumerate([349.23, 440, 523.25, 698.46]):
        mix.put(tl["end"] + 0.3 + i * 0.4, blip(f, 1.6, 0.45), 0.05)
    assinatura(mix, tl, 349.23)
