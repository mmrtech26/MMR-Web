// On Windows, Next.js exports page-preload files as folders (__next.a/b.txt)
// while the browser asks for __next.a.b.txt. Rename them so preloading works.
import { readdirSync, renameSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const flatten = (dir, prefix, target) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const name = `${prefix}.${e.name}`;
    if (e.isDirectory()) flatten(join(dir, e.name), name, target);
    else renameSync(join(dir, e.name), join(target, name));
  }
};
const walk = (dir) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === '_next') continue;
    const path = join(dir, e.name);
    if (e.name.startsWith('__next.')) { flatten(path, e.name, dir); rmSync(path, { recursive: true }); }
    else walk(path);
  }
};
walk('out');
