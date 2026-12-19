// node retain.mjs <id> [--stills 0.5,10] → out/retain-<id>.mp4 (1080x1920, 24 fps, with sound). Needs: python3 -m http.server 8124
// Same panel as vertical.mjs, plus: cold open (peak moment first), series progress bar, mid like-prompt, end card (subscribe / like / comment).
import { createRequire } from 'module'; import { spawn, execFileSync } from 'child_process'; import fs from 'fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const a = process.argv.slice(2), id = a[0], opt = (k, d) => { const i = a.indexOf('--' + k); return i < 0 ? d : a[i + 1]; };
const R = JSON.parse(fs.readFileSync('retain.json', 'utf8')).shorts.find((s) => s.id === id);
const S = JSON.parse(fs.readFileSync('shorts.json', 'utf8')).shorts.find((s) => s.id === id);
const TL = JSON.parse(fs.readFileSync(S.timeline, 'utf8')), fps = TL.fps;
// output timeline: cold open, kept ranges, optional 4 s hold
const segs = [{ src: [R.cold[0], R.cold[0] + R.cold[1]], cold: true }, ...R.keep.map((k) => ({ src: k }))];
if (R.append) segs.push({ src: [TL.duration - 0.02, TL.duration - 0.02 + 4], hold: true });
let acc = 0; for (const s of segs) { s.at = acc; acc += s.src[1] - s.src[0]; } const DUR = acc;
const mainStart = R.cold[1], mainDur = R.keep.reduce((t, k) => t + k[1] - k[0], 0);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1920 } });
p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto('http://localhost:8124/' + S.page);
await p.waitForFunction(() => window.__ready, null, { timeout: 300000 });
await p.evaluate(({ S, R, TL, segs, DUR, mainStart, mainDur }) => {
  const V = document.createElement('canvas'); V.id = 'v'; V.width = 1080; V.height = 1920; V.style.cssText = 'position:absolute;left:0;top:0';
  document.body.appendChild(V); const g = V.getContext('2d'), src = document.getElementById('c');
  const INK = '#111018', PY = 420, PH = 1080, clamp = (x) => Math.max(0, Math.min(1, x));
  const back = (x) => { x = clamp(x); const c = 1.7; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
  function lettering(text, x, y, size) {
    g.save(); g.font = `${size}px Bangers`; const fit = g.measureText(text).width; if (fit > 980) { size = Math.floor(size * 980 / fit); g.font = `${size}px Bangers`; }
    g.textAlign = 'center'; g.lineJoin = 'round'; g.fillStyle = '#d8343c'; g.fillText(text, x + size * 0.05, y + size * 0.06);
    g.lineWidth = size * 0.16; g.strokeStyle = INK; g.strokeText(text, x, y);
    const gr = g.createLinearGradient(0, y - size * 0.75, 0, y); gr.addColorStop(0, '#fff35a'); gr.addColorStop(1, '#ff8a1e'); g.fillStyle = gr; g.fillText(text, x, y); g.restore();
  }
  function chip(text, cx, y, size, bg, fg) { g.font = `${size}px Bangers`; const w = g.measureText(text).width + size * 0.7; g.fillStyle = INK; g.fillRect(cx - w / 2 - 6, y - 6, w + 12, size * 1.3 + 12); g.fillStyle = bg; g.fillRect(cx - w / 2, y, w, size * 1.3); g.fillStyle = fg; g.textAlign = 'center'; g.fillText(text, cx, y + size * 1.03); g.textAlign = 'left'; }
  const PIX = { heart: ['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'], bell: ['...X...', '..XXX..', '.XXXXX.', '.XXXXX.', '.XXXXX.', 'XXXXXXX', '...X...'], talk: ['XXXXXXX', 'X.....X', 'X.X.X.X', 'X.....X', 'XXXXXXX', '.XX....', '.X.....'], check: ['......X', '.....X.', 'X...X..', '.X.X...', '..X....'], hand: ['..XX....', '..XWX...', '..XWX...', '..XWXXX.', 'XXXWWWWX', 'XWWWWWWX', 'XWWWWWWX', '.XWWWWX.', '..XXXX..'] };
  function pix(name, x, y, s, col, white = '#fff') { PIX[name].forEach((r, j) => [...r].forEach((c, i) => { if (c === 'X' || c === 'W') { g.fillStyle = c === 'W' ? white : col; g.fillRect(Math.round(x + i * s), Math.round(y + j * s), Math.ceil(s), Math.ceil(s)); } })); }
  const [bg, bgg] = (() => { const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; return [c, c.getContext('2d')]; })();
  bgg.fillStyle = '#16121f'; bgg.fillRect(0, 0, 1080, 1920); bgg.fillStyle = 'rgba(255,255,255,0.05)'; for (let y = 0; y < 1920; y += 12) for (let x = (y / 12) % 2 ? 6 : 0; x < 1080; x += 12) bgg.fillRect(x, y, 3, 3);
  window.vrender = (T) => {
    const seg = segs.find((s) => T < s.at + (s.src[1] - s.src[0])) || segs[segs.length - 1], lt = T - seg.at, t = Math.min(seg.src[0] + lt, TL.duration - 0.02);
    window.render(t);
    const sh = TL.shots.find((s) => t >= s.start && t < s.end) || TL.shots[TL.shots.length - 1];
    const [cx, z] = S.frame[sh.id] || [960, 1];
    g.drawImage(bg, 0, 0);
    const sw = Math.min(1920, 1080 / z), shh = Math.min(1080, PH / z), sx = Math.max(0, Math.min(1920 - sw, cx - sw / 2)), sy = (1080 - shh) / 2;
    const dw = sw * z, dh = shh * z, dx = (1080 - dw) / 2, dy = PY + (PH - dh) / 2;
    g.fillStyle = '#fbf7ee'; g.fillRect(dx - 14, dy - 14, dw + 28, dh + 28); g.fillStyle = INK; g.fillRect(dx - 6, dy - 6, dw + 12, dh + 12);
    g.imageSmoothingEnabled = z < 1; g.drawImage(src, sx, sy, sw, shh, dx, dy, dw, dh); g.imageSmoothingEnabled = true;
    // cold open: label, then a white flash into the start of the scene
    if (seg.cold) chip('DAQUI A POUCO...', 540, dy + dh - 96, 46, '#ffd93b', INK);
    const fl = T - mainStart; if (fl >= -0.06 && fl < 0.2) { g.fillStyle = `rgba(255,255,255,${1 - clamp((fl + 0.06) / 0.26)})`; g.fillRect(dx, dy, dw, dh); }
    // series progress: 12 blocks, current one fills with the video
    const N = 12, bw = (960 - (N - 1) * 8) / N, prog = clamp(T / DUR);
    for (let i = 0; i < N; i++) { const x = 60 + i * (bw + 8), k = i + 1 < R.n ? 1 : i + 1 === R.n ? prog : 0; g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(x, 392, bw, 12); if (k > 0) { g.fillStyle = i + 1 === R.n ? '#ff8a1e' : '#ffd93b'; g.fillRect(x, 392, bw * k, 12); } }
    chip(`PARTE ${R.n} DE 12`, 540, 58, 44, '#ffd93b', INK);
    // top text: hook, swapped for the like prompt mid-video, and for "next part" on the end card
    const ctaT = T - (DUR - 4), likeT = T - (mainStart + mainDur * R.likeAt);
    let hook = S.hook, heart = false;
    if (ctaT >= 0) hook = R.next; else if (likeT >= 0 && likeT < 3) { hook = R.like; heart = true; }
    lettering(hook[0], 540, 238, 96); lettering(hook[1], 540, 350, 96);
    if (heart) { const s = 9 + Math.sin(likeT * 12) * 1.5; pix('heart', 976 - 3.5 * s, 175 - 3 * s, s, '#e8434f'); pix('heart', 104 - 3.5 * s, 175 - 3 * s, s, '#e8434f'); }
    // end card: subscribe (pixel hand taps it), like, comment + the part's question
    if (ctaT >= 0) {
      g.fillStyle = `rgba(10,8,20,${0.62 * clamp(ctaT / 0.3)})`; g.fillRect(dx, dy, dw, dh);
      const k = back(ctaT / 0.35); g.save(); g.translate(540, 960); g.scale(k, k); g.translate(-540, -960);
      g.fillStyle = INK; g.fillRect(84, 600, 912, 720); g.fillStyle = '#fbf7ee'; g.fillRect(96, 612, 888, 696);
      g.font = '84px Bangers'; g.textAlign = 'center'; g.fillStyle = INK; g.fillText('GOSTOU DA HISTÓRIA?', 540, 715); g.textAlign = 'left';
      const subbed = ctaT > 1.5;
      const btn = (y, h, col, text, icon, iconCol, appear) => { const q = back((ctaT - appear) / 0.3); if (q <= 0) return; g.save(); g.translate(540, y + h / 2); g.scale(q, q); g.translate(-540, -(y + h / 2));
        g.fillStyle = INK; g.beginPath(); g.roundRect(150, y, 780, h, 24); g.fill(); g.fillStyle = col; g.beginPath(); g.roundRect(158, y + 8, 764, h - 16, 18); g.fill();
        pix(icon, 200, y + h / 2 - 32, 10, iconCol); g.font = '66px Bangers'; g.fillStyle = col === '#e8434f' ? '#fff' : INK; g.fillText(text, 300, y + h / 2 + 24); g.restore(); };
      btn(760, 140, subbed ? '#9a98a6' : '#e8434f', subbed ? 'INSCRITO!' : 'INSCREVA-SE', subbed ? 'check' : 'bell', '#fff', 0.25);
      btn(930, 130, '#ffd93b', 'CURTA', 'heart', '#e8434f', 0.5);
      btn(1090, 130, '#bfe6ff', 'COMENTE O QUE ACHOU', 'talk', INK, 0.75);
      g.font = '50px Bangers'; g.textAlign = 'center'; g.fillStyle = '#d8343c'; if (ctaT > 1) g.fillText(R.q, 540, 1278); g.textAlign = 'left';
      // pixel hand moves in and taps subscribe at 1.3 s
      const h = clamp((ctaT - 0.8) / 0.5), tap = ctaT > 1.3 && ctaT < 1.5 ? 6 : 0;
      if (ctaT > 0.8) pix('hand', 760 + (1 - h) * 260, 840 + (1 - h) * 220 + tap, 11, INK, '#fff');
      g.restore();
    }
    // channel seal
    pix('heart', 390, 1546, 7, '#e8434f'); g.font = '40px Bangers'; g.fillStyle = '#fbf7ee'; g.fillText('HISTÓRIAS QUE AQUECEM', 448, 1584);
  };
}, { S, R, TL, segs, DUR, mainStart, mainDur });
const shot = (T) => p.evaluate((T) => window.vrender(T), T).then(() => p.locator('#v').screenshot({ type: 'png' }));
if (opt('stills')) { for (const t of opt('stills').split(',')) { fs.writeFileSync(`out/retain-${id}-${t}.png`, await shot(+t)); console.log('still', t); } await b.close(); process.exit(0); }
const silent = `out/retain-${id}-silent.mp4`;
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', silent], { stdio: ['pipe', 'inherit', 'inherit'] });
const NF = Math.round(DUR * fps);
for (let f = 0; f < NF; f++) { const buf = await shot(f / fps); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 120 === 0) console.log(id, 'frame', f, '/', NF); }
ff.stdin.end(); await new Promise((r) => ff.on('close', r)); await b.close();
// sound: same cuts from the scene's WAV; the held end gets silence padded
const wav = `out/cena${R.n}.wav`, au = segs.filter((s) => !s.hold);
const parts = au.map((s, i) => `[1:a]atrim=${s.src[0]}:${s.src[1]},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st=${(s.src[1] - s.src[0] - 0.03).toFixed(3)}:d=0.03[a${i}]`).join(';');
const cat = au.map((_, i) => `[a${i}]`).join('') + `concat=n=${au.length}:v=0:a=1,apad[a]`;
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', silent, '-i', wav, '-filter_complex', `${parts};${cat}`, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', '-shortest', `out/retain-${id}.mp4`]);
console.log('done', `out/retain-${id}.mp4`, DUR.toFixed(1) + 's');
