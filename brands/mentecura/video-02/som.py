from sfx.synth import pad, envelope, blip, chime
from brands.mentecura.assinatura import assinatura
TIMELINE = "brands/mentecura/video-02/timeline.json"
OUT = "brands/mentecura/video-02/som.wav"
TARGET_LUFS = -18.0  # baixo de propósito: é um vídeo para acalmar

def score(mix, tl):
    d, S = tl["duration"], tl["steps"]
    ends = S[1:] + [tl["end"]]
    C, Am, F, G = [130.81, 196, 261.63, 329.63], [110, 220, 261.63, 329.63], [87.31, 174.61, 261.63, 349.23], [98, 196, 293.66, 392]
    l, r = pad(d, list(zip([0] + S + [tl["end"]], [C, Am, F, C, G, F, C])), envelope([(0, 0.6), (1.5, 1), (d - 1.5, 1), (d, 0.6)]), xfade=1.5)
    mix.put_stereo(0, l, r, 0.12)
    notes = [523.25, 587.33, 659.25, 783.99, 880]
    for k, a in enumerate(S):  # uma nota por luz que acende
        n = 5 - k
        step = (ends[k] - a - 1.1) / n
        for i in range(n):
            mix.put(a + 0.8 + i * step, blip(notes[i], 1.4, 0.4), 0.05, pan=(i - (n - 1) / 2) * 0.25)
    mix.put(tl["end"] + 0.4, chime([523.25, 659.25, 783.99], 3, 1.1), 0.06)
    assinatura(mix, tl, 261.63)
