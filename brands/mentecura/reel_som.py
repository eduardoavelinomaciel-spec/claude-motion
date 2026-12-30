# Som comum dos Reels a partir do video-10. "clima" no timeline.json: um caractere por texto, t = tenso, c = calmo.
from sfx.synth import pad, envelope, blip, chime
from brands.mentecura.assinatura import assinatura

def nota(raiz, s):
    return raiz * 2 ** (s / 12)

def score(mix, tl):
    d, B, clima, R = tl["duration"], tl["beats"], tl["clima"], tl["raiz"]
    tenso = [[-12, 0, 3, 7], [-16, -4, 0, 3], [-7, 0, 5, 8], [-5, 2, 7, 10]]
    calmo = [[-9, 3, 7, 10], [-4, 3, 8, 12], [-2, 5, 10, 14], [-9, 3, 10, 15]]
    acordes = [(t, [nota(R, s) for s in (tenso if c == "t" else calmo)[k % 4]]) for k, (t, c) in enumerate(zip(B, clima))]
    l, r = pad(d, acordes, envelope([(0, 0.6), (1.2, 1), (d - 1.2, 1), (d, 0.6)]), xfade=1.0)
    mix.put_stereo(0, l, r, 0.12)
    for k in range(1, len(B) - 1):
        if clima[k] == "t":
            mix.put(B[k] + 0.3, blip(nota(R, [12, 10, 8, 7][k % 4]), 1.1, 0.32), 0.07)
            mix.put(B[k] + 0.6, blip(nota(R, [15, 12, 12, 10][k % 4]), 1.1, 0.32), 0.045)
        else:
            mix.put(B[k] + 0.35, chime([nota(R, s) for s in ([15, 19, 22] if k % 2 else [12, 15, 20])], 1.8, 0.7), 0.05)
    for i, s in enumerate([10, 15, 19, 22]):
        mix.put(B[-1] + 0.3 + i * 0.35, blip(nota(R, s), 1.6, 0.45), 0.05)
    assinatura(mix, tl, nota(R, 15))
