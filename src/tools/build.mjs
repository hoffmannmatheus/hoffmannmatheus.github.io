// node tools/build.mjs  -> dist/serra, copied to ../serra (the folder the website serves)
import { build } from 'esbuild'; import { cpSync, rmSync, mkdirSync, readFileSync, statSync, readdirSync } from 'fs'; import { join } from 'path'; import { shared } from './lang.mjs';
rmSync('dist', { recursive: true, force: true }); mkdirSync('dist/serra', { recursive: true });
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', target: 'es2022', outfile: 'dist/serra/serra.js', plugins: [shared('./lang.js')], legalComments: 'none', banner: { js: '/* includes three.js (MIT) https://threejs.org/license */' } });
await build({ entryPoints: ['src/sleep-page.js'], bundle: true, minify: true, format: 'esm', target: 'es2022', outfile: 'dist/serra/sleep/sleep.js', plugins: [shared('../lang.js')], legalComments: 'none' });
await build({ entryPoints: ['src/lang.js'], bundle: true, minify: true, charset: 'utf8', format: 'esm', target: 'es2022', outfile: 'dist/serra/lang.js' });
cpSync('public', 'dist/serra', { recursive: true, filter: s => !s.endsWith('.DS_Store') });
const size = d => readdirSync(d, { withFileTypes: true }).reduce((a, f) => a + (f.isDirectory() ? size(join(d, f.name)) : statSync(join(d, f.name)).size), 0); console.log('dist/serra', (size('dist/serra') / 1e6).toFixed(2), 'MB');
const out = join(process.env.SITE || '..', 'serra'); rmSync(out, { recursive: true, force: true }); cpSync('dist/serra', out, { recursive: true }); console.log('copied to', out);
