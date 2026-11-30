// Run with Node.js; installs only into this skill, never the prototype.
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {existsSync} from 'node:fs';
import {dirname, join} from 'node:path';
const root=fileURLToPath(new URL('./',import.meta.url));
const major=Number(process.versions.node.split('.')[0]);
if(major<20)throw Error('Base Studio requires Node.js 20 or newer.');
function run(command,args){const r=spawnSync(command,args,{cwd:root,stdio:'inherit',shell:process.platform==='win32'&&command==='npm.cmd'});if(r.error||r.status!==0)throw Error(`Setup failed: ${command} ${args.join(' ')}. Check the error above and rerun setup.`);}
run(process.platform==='win32'?'npm.cmd':'npm',['ci']);
const require=createRequire(import.meta.url);
const encoder=require('ffmpeg-static');
// Some npm installations disable dependency lifecycle scripts. Install explicitly then.
if(!encoder)throw Error(`No bundled encoder is available for ${process.platform}/${process.arch}. Set FFMPEG_PATH to a supported encoder.`);
if(!existsSync(encoder))run(process.execPath,[require.resolve('ffmpeg-static/install.js')]);
const {chromium}=await import('playwright');
if(!existsSync(chromium.executablePath()))run(process.execPath,[join(dirname(require.resolve('playwright/package.json')), 'cli.js'),'install','chromium']);
const {checkRuntime}=await import('./runtime.mjs');
await checkRuntime();
console.log('Base Studio ready: Chromium and H.264 encoder verified.');
