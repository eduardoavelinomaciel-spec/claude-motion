# Som da assinatura: três notas tensas no nó, que resolvem quando ele se desfaz.
from sfx.synth import blip, chime

def assinatura(mix, tl, raiz):
    a = tl["loopOut"]
    for i, r in enumerate([1.0, 1.0595, 1.189]):
        mix.put(a + 0.1 + i * 0.35, blip(raiz * r, 1.0, 0.3), 0.05)
    mix.put(a + 2.5, chime([raiz, raiz * 1.25, raiz * 1.5, raiz * 2], 2.4, 0.9), 0.07)
