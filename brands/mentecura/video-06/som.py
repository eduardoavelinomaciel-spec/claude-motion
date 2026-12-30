from sfx.synth import pad, envelope, blip, chime, click, scratch
from brands.mentecura.assinatura import assinatura
TIMELINE = "brands/mentecura/video-06/timeline.json"
OUT = "brands/mentecura/video-06/som.wav"
TARGET_LUFS = -19.0  # feito para ouvir à noite

def score(mix, tl):
    d = tl["duration"]
    F, Dm, Am, Bb = [87.31, 174.61, 261.63, 329.63], [73.42, 146.83, 220, 349.23], [110, 164.81, 261.63, 329.63], [116.54, 174.61, 233.08, 293.66]
    l, r = pad(d, [(0, F), (tl["lightOff"], Dm), (tl["quiet"], Am), (tl["write"], Bb), (tl["tomorrow"], Dm), (tl["end"], F)], envelope([(0, 0.6), (1.2, 1), (d - 1.2, 1), (d, 0.6)]), xfade=1.2)
    mix.put_stereo(0, l, r, 0.12)
    mix.put(tl["lightOff"], click(900, 0.06), 0.16)
    for i in range(len(tl["thoughts"])):
        side = -0.5 if i % 2 == 0 else 0.5
        mix.put(tl["quiet"] + 0.5 + i * 0.5, blip([440, 523.25, 587.33, 698.46, 659.25, 783.99][i], 1.2, 0.35), 0.045, pan=side)
        mix.put(tl["write"] + 1.5 + i * 0.55, scratch(0.45), 0.035)
    mix.put(tl["end"] + 0.2, chime([349.23, 440, 523.25], 3, 1.1), 0.05)
    assinatura(mix, tl, 349.23)
