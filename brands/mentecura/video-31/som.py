from brands.mentecura.reel_som import score as base
from sfx.synth import chime
TIMELINE = "brands/mentecura/video-31/timeline.json"
OUT = "brands/mentecura/video-31/som.wav"
TARGET_LUFS = -18.0

def score(mix, tl):
    base(mix, tl)
    R = tl["raiz"]  # sino suave quando a luz cruza a meia-noite
    mix.put(tl["beats"][3] + 1.05, chime([R, R * 1.5, R * 2, R * 3], 3.0, 1.0), 0.06)
