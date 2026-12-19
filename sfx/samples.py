"""Recorded samples for cue sheets: decode any audio file to mono floats at the mix rate.

    from sfx.samples import load, piano
    put(t, load("fx/UIClick_CasualPopsConfirm_OS_01.ogg"), 0.4)
    put(t, piano("F5"), 0.2)

Relative paths resolve inside sfx/samples/meta-open-sound/ (CC0, see its README).
Needs ffmpeg on PATH.
"""

import array
import math
import os
import subprocess
from functools import lru_cache

from .synth import SR

ROOT = os.path.join(os.path.dirname(__file__), "samples", "meta-open-sound")


@lru_cache(maxsize=None)
def _decode(path):
    full = path if os.path.isabs(path) else os.path.join(ROOT, path)
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", full, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
        check=True, capture_output=True,
    ).stdout
    return tuple(array.array("f", raw))


def load(path, start=0.0, dur=None, fade_in=0.004, fade_out=0.05):
    """Mono samples of `path` from `start` s, optionally cut to `dur` s, with short fades."""
    s = _decode(path)
    i0 = int(start * SR)
    i1 = len(s) if dur is None else min(len(s), i0 + int(dur * SR))
    out = list(s[i0:i1])
    fi, fo = int(fade_in * SR), int(fade_out * SR)
    for k in range(min(fi, len(out))):
        out[k] *= k / fi
    if dur is not None:
        for k in range(min(fo, len(out))):
            out[-1 - k] *= k / fo
    return out


def piano(note, vel=2, dur=None):
    """A Meta Piano note, e.g. "F5", "As4" (sharp = s). vel 1 (softest) or 2."""
    return load(f"piano/INSPiano_Vel{vel:02d}_{note}_01.ogg", dur=dur, fade_out=0.4)


def loop(path, duration, start=0.0):
    """Repeat a recording to fill `duration` s (for room tones and beds)."""
    s = _decode(path)
    n = int(duration * SR)
    i0 = int(start * SR)
    return [s[(i0 + k) % len(s)] for k in range(n)]


def db(x):
    return 20 * math.log10(max(1e-9, x))


def load_stereo(path, start=0.0, dur=None, fade_in=0.0, fade_out=0.0):
    """Cara de Rica: decode path (relative to the repo root) with ffmpeg to (left, right) at SR, trimmed to [start, start+dur], with linear fades."""
    cmd = ["ffmpeg", "-loglevel", "error", "-ss", str(start)]
    if dur is not None:
        cmd += ["-t", str(dur)]
    cmd += ["-i", path, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"]
    data = array.array("f", subprocess.run(cmd, check=True, capture_output=True).stdout)
    left, right = list(data[0::2]), list(data[1::2])
    n = len(left)
    fi, fo = int(fade_in * SR), int(fade_out * SR)
    for i in range(n):
        g = 1.0
        if fi and i < fi:
            g = i / fi
        if fo and i > n - fo:
            g = min(g, (n - i) / fo)
        if g < 1.0:
            left[i] *= g
            right[i] *= g
    return left, right
