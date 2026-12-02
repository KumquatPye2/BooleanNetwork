import { mkdir, copyFile, readdir, rm, lstat } from 'node:fs/promises';
import { resolve, relative } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const output = resolve(root, 'dist');
if (relative(root, output) !== 'dist') throw new Error('Build output must be the project dist directory.');
const existing = await lstat(output).catch(error => { if (error.code !== 'ENOENT') throw error; });
if (existing?.isSymbolicLink()) throw new Error('Build output must not be a symbolic link.');
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
// Explicit allowlist: never deploy the archived ASP.NET files, binaries,
// repository metadata, tests, or local configuration.
const files = ['index.html', 'styles.css', 'app.js', 'network.js', 'favicon.svg', '_headers'];
for (const file of files) await copyFile(resolve(root, 'public', file), resolve(output, file));
await copyFile(resolve(root, 'public', 'index.html'), resolve(output, '404.html'));
console.log(`Static site built in ${output} (${(await readdir(output)).length} files).`);
