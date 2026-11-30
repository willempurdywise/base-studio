import {createRequire} from 'node:module';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
const require=createRequire(import.meta.url);
export async function checkRuntime() {
  const encoder=process.env.FFMPEG_PATH || require('ffmpeg-static');
  if (!encoder || !existsSync(encoder)) throw Error('Base Studio encoder is missing. Run node setup.mjs in the skill app folder before starting Base Studio.');
  try { await promisify(execFile)(encoder,['-hide_banner','-loglevel','error','-f','lavfi','-i','color=s=16x16:d=0.04','-frames:v','1','-c:v','libx264','-f','null','-'],{timeout:15000}); }
  catch { throw Error('Base Studio encoder could not encode H.264. Run node setup.mjs, or check FFMPEG_PATH if you set it.'); }
  if (!existsSync(chromium.executablePath())) throw Error('Base Studio Chromium is missing. Run node setup.mjs in the skill app folder.');
  return encoder;
}
