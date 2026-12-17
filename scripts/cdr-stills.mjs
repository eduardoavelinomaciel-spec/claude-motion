// Quadros de checagem (e PNGs finais dos carrosséis) com um bundle só.
// node scripts/cdr-stills.mjs <outDir> <scale> <jobs.json>   jobs: [{id, frame, props, name}]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const [outDir, scale, jobsFile] = process.argv.slice(2);
const jobs = JSON.parse(fs.readFileSync(jobsFile, 'utf8'));
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const browserExecutable = process.env.REMOTION_BROWSER || null;
fs.mkdirSync(outDir, {recursive: true});
for (const j of jobs) {
  const composition = await selectComposition({serveUrl, id: j.id, inputProps: j.props || {}, browserExecutable});
  const output = path.join(outDir, j.name);
  fs.mkdirSync(path.dirname(output), {recursive: true});
  await renderStill({composition, serveUrl, output, frame: j.frame, inputProps: j.props || {}, scale: Number(scale), browserExecutable});
  console.log(output);
}
