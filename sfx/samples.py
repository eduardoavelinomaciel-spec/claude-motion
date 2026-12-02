"""Load audio files (music beds, recorded effects) as stereo float lists at the engine's sample rate."""

import array
import subprocess

from .synth import SR


def load(path, start=0.0, dur=None, fade_in=0.0, fade_out=0.0):
    """Decode path with ffmpeg to (left, right) at SR, trimmed to [start, start+dur], with linear fades."""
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
