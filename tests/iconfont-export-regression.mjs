import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
import { outlineSvg } from 'unstroke';

const sourceFiles = readdirSync(new URL('../src/', import.meta.url))
  .filter((name) => /^tdesign-.*-icons\.ts$/.test(name));
let checked = 0;
let curved = 0;

for (const name of sourceFiles) {
  const source = readFileSync(new URL(`../src/${name}`, import.meta.url), 'utf8');
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const sandbox = { exports: {} };
  runInNewContext(compiled, sandbox);
  const icons = Object.values(sandbox.exports).flat();

  for (const icon of icons) {
    const body = icon.body
      .replaceAll('currentColor', '#000000')
      .replaceAll(/var\(--td-icon-fill, (?:white|none|transparent)\)/g, 'transparent')
      .replaceAll(/(stroke|fill)="([^"]+)"/g, (attribute, name, value) =>
        value === 'none' || value === 'transparent' ? attribute : `${name}="#000000"`)
      .replaceAll(/\sclip-path="url\(#[^"]+\)"/g, '')
      .replaceAll(/\sopacity="[^"]+"/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${icon.viewBox}" fill="none" stroke="#000000">${body}</svg>`;
    const output = outlineSvg(svg, { fill: '#000000', strict: true });
    const path = /<path d="([^"]+)"\/>/.exec(output)?.[1];
    assert.ok(path, `${icon.name}: vector outline must contain one filled path`);
    assert.match(path, /Z/, `${icon.name}: outlines must be closed`);
    assert.doesNotMatch(output, /\sstroke=/, `${icon.name}: export must not retain strokes`);
    if (path.includes('C')) curved += 1;
    checked += 1;
  }
}

assert.ok(checked > 900, 'check the imported TDesign collection');
assert.ok(curved > 100, 'curved icons must retain Bézier outlines instead of pixel-edge polygons');
console.log(`iconfont vector outlines passed: ${checked} icons, ${curved} with curves`);
