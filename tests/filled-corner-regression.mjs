import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const loadExports = (path) => {
  const compiled = ts.transpileModule(readFileSync(new URL(path, import.meta.url), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const sandbox = { exports: {} };
  runInNewContext(compiled, sandbox);
  return sandbox.exports;
};

const { tdesignSmartFilledIcons } = loadExports('../src/tdesign-smart-filled-icons.ts');
const { tdesignActionFilledIcons } = loadExports('../src/tdesign-action-filled-icons.ts');
const { tdesignAlertFilledIcons } = loadExports('../src/tdesign-alert-filled-icons.ts');
const { tdesignArrowFilledIcons } = loadExports('../src/tdesign-arrow-filled-icons.ts');
const { tdesignChartFilledIcons } = loadExports('../src/tdesign-chart-filled-icons.ts');
const { adjustPathCornerRadius } = loadExports('../src/fs-node-icon.tsx');
const pathsOf = (name) => {
  const icon = tdesignSmartFilledIcons.find((item) => item.name === name);
  assert.ok(icon, `missing ${name}`);
  return [...icon.body.matchAll(/<path\b[^>]*d="([^"]+)"[^>]*>/g)];
};
const selectedContour = (name, pathIndex, contourIndex) => {
  const path = pathsOf(name)[pathIndex];
  assert.ok(path?.[0].includes('data-corner-adjustable="outer"'), `${name} outer path is not adjustable`);
  assert.ok(path[0].includes(`data-corner-subpaths="${contourIndex}"`), `${name} selects the wrong contour`);
  return path[1].split(/(?=[Mm])/).filter(Boolean)[contourIndex];
};

for (const [name, pathIndex, contourIndex] of [
  ['ai-edit-1-filled', 1, 0],
  ['ai-edit-filled', 0, 1]
]) {
  const pen = selectedContour(name, pathIndex, contourIndex);
  const rounded = adjustPathCornerRadius(pen, 2.25);
  assert.match(pen, /^M22\.415 6\.(?:5|49951)/);
  assert.match(rounded, /^M20\.824 8\.09/,
    `${name} right pen cap must move away from its sharp start point`);
  assert.match(rounded, /L20\.824 4\.909 A2\.25 2\.25/,
    `${name} right pen cap must contain a visible arc`);
}

const terminalTop = selectedContour('ai-terminal-1-filled', 1, 0);
const roundedTop = adjustPathCornerRadius(terminalTop, 2.25);
assert.match(roundedTop, /L3\.25 8\.005 A2\.25 2\.25/,
  'the terminal upper rectangle must round its lower-left corner');
assert.match(roundedTop, /A2\.25 2\.25 0 0 1 3\.25 3/,
  'the terminal upper rectangle must round its upper-left corner');

console.log('filled exterior corners passed: two pen caps and terminal upper rectangle');

for (const name of [
  'bookmark-minus-filled', 'bug-report-filled',
  'calendar-1-filled', 'calendar-2-filled', 'calendar-3-filled',
  'calendar-edit-filled', 'calendar-event-filled', 'cart-add-filled',
  'heart-filled', 'home-filled', 'https-filled',
  'secured-filled', 'send-1-filled', 'send-cancel-filled', 'send-filled',
  'setting-1-filled', 'setting-filled', 'shop-filled', 'star-1-filled',
  'star-filled', 'sticky-note-filled'
]) {
  const icon = tdesignActionFilledIcons.find((item) => item.name === name);
  assert.ok(icon, `missing ${name}`);
  const paths = [...icon.body.matchAll(/<path\b[^>]*d="([^"]+)"[^>]*>/g)];
  assert.match(paths[0][0], /data-corner-adjustable="outer"/, `${name} outer path is fixed`);
  assert.match(paths[0][0], /data-corner-subpaths="0(?:,3)?"/, `${name} interior contour must stay fixed`);
  const outer = paths[0][1].split(/(?=[Mm])/).filter(Boolean)[0];
  assert.notEqual(adjustPathCornerRadius(outer, 0.75), outer,
    `${name} exterior must respond to the roundness slider`);
}

console.log('action filled corners passed: calendar, shield, send, settings, shop, stars and note');

for (const [name, editableIndexes] of [
  ['bookmark-add-filled', [1]],
  ['bookmark-checked-filled', [1]],
  ['bookmark-double-filled', [0, 1]],
  ['bookmark-filled', [0]],
  ['bookmark-minus-filled', [0]]
]) {
  const icon = tdesignActionFilledIcons.find((item) => item.name === name);
  assert.ok(icon, `missing ${name}`);
  const paths = [...icon.body.matchAll(/<path\b[^>]*d="([^"]+)"[^>]*>/g)];
  paths.forEach((path, index) => {
    const editable = editableIndexes.includes(index);
    assert.equal(path[0].includes('data-corner-adjustable="outer"'), editable,
      `${name} path ${index} has the wrong corner role`);
    if (editable) assert.notEqual(adjustPathCornerRadius(path[1], 1.125), path[1],
      `${name} body path ${index} must react to roundness`);
  });
}

console.log('bookmark filled corners passed: four variants and remove bookmark');

const alertEditablePaths = new Map([
  ['close-octagon-filled', 0],
  ['delete-time-filled', 1],
  ['error-triangle-filled', 0],
  ['notification-add-filled', 0],
  ['notification-error-filled', 0],
  ['notification-filled', 1],
  ['shield-error-filled', 0],
  ['no-result-filled', 2]
]);
assert.equal(tdesignAlertFilledIcons.length, 15, 'Alert must contain the 15 official filled icons');
for (const icon of tdesignAlertFilledIcons) {
  const paths = [...icon.body.matchAll(/<path\b[^>]*d="([^"]+)"[^>]*>/g)];
  const editableIndex = alertEditablePaths.get(icon.name);
  paths.forEach((path, index) => {
    const editable = index === editableIndex;
    assert.equal(path[0].includes('data-corner-adjustable="outer"'), editable,
      `${icon.name} path ${index} has the wrong corner role`);
    if (!editable) return;
    assert.match(path[0], /data-corner-subpaths="0"/, `${icon.name} must edit only its outer contour`);
    assert.match(path[0], /data-corner-progressive="true"/, `${icon.name} must respond across the full slider`);
    const contours = path[1].split(/(?=[Mm])/).filter(Boolean);
    const rounded = adjustPathCornerRadius(contours[0], 0.75);
    assert.notEqual(rounded, contours[0], `${icon.name} exterior must respond to roundness`);
    assert.notEqual(adjustPathCornerRadius(contours[0], 1.5), rounded,
      `${icon.name} exterior must continue changing at larger radius`);
  });
}

console.log('alert filled corners passed: eight exteriors editable; circular forms and details fixed');

for (const name of ['error-triangle-filled', 'shield-error-filled', 'no-result-filled']) {
  const icon = tdesignAlertFilledIcons.find((item) => item.name === name);
  const outer = [...icon.body.matchAll(/<path\b[^>]*d="([^"]+)"[^>]*>/g)]
    .find((path) => path[0].includes('data-corner-adjustable="outer"'));
  assert.match(outer[0], /data-corner-max="4\.5"/,
    `${name} needs a visible full-range corner cap`);
  const contour = outer[1].split(/(?=[Mm])/).filter(Boolean)[0];
  assert.match(adjustPathCornerRadius(contour, 2.25), /A2\.25 2\.25/,
    `${name} must visibly round at the middle slider value`);
  assert.match(adjustPathCornerRadius(contour, 4.5), /A4\.5 4\.5/,
    `${name} must visibly round at the maximum slider value`);
}

console.log('alert silhouette corners passed: triangle, shield and empty box have visible radius');

const arrowEditableNames = new Set([
  'arrow-down-rectangle-filled', 'arrow-triangle-down-filled',
  'arrow-triangle-up-filled', 'backtop-rectangle-filled',
  'chevron-down-rectangle-filled', 'chevron-left-rectangle-filled',
  'chevron-right-rectangle-filled', 'chevron-up-rectangle-filled'
]);
assert.equal(tdesignArrowFilledIcons.length, 22, 'Arrows must contain the 22 official filled icons');
for (const icon of tdesignArrowFilledIcons) {
  assert.equal(icon.viewBox, '0 0 24 24', `${icon.name} source viewBox must be preserved`);
  const paths = [...icon.body.matchAll(/<path\b[^>]*d="([^"]+)"[^>]*>/g)];
  assert.equal(paths.length, 1, `${icon.name} official path count changed`);
  const [path] = paths;
  const editable = arrowEditableNames.has(icon.name);
  assert.equal(path[0].includes('data-corner-adjustable="outer"'), editable,
    `${icon.name} has the wrong exterior corner role`);
  if (!editable) continue;
  assert.match(path[0], /data-corner-subpaths="0"/, `${icon.name} must leave the arrow hole fixed`);
  assert.match(path[0], /data-corner-progressive="true"/, `${icon.name} must respond across the slider`);
  const max = icon.name.includes('triangle') ? 3 : 4.5;
  assert.match(path[0], new RegExp(`data-corner-max="${max}"`));
  const exterior = path[1].split(/(?=[Mm])/).filter(Boolean)[0];
  assert.match(adjustPathCornerRadius(exterior, max / 2), / A/,
    `${icon.name} must show a middle-setting outer arc`);
  assert.notEqual(adjustPathCornerRadius(exterior, max), adjustPathCornerRadius(exterior, max / 2),
    `${icon.name} must keep changing at the maximum setting`);
}

console.log('arrow filled corners passed: eight editable exteriors, 14 fixed circular silhouettes');

const { tdesignChartIcons } = loadExports('../src/tdesign-chart-icons.ts');
const chartOutlineNames = new Set(tdesignChartIcons.map((icon) => icon.name));
assert.equal(tdesignChartFilledIcons.length, 31);
assert.equal(new Set(tdesignChartFilledIcons.map((icon) => icon.name)).size, 31);
let adjustableCharts = 0;
for (const icon of tdesignChartFilledIcons) {
  assert.ok(chartOutlineNames.has(icon.name.replace(/-filled$/, '')));
  assert.equal(icon.viewBox, '0 0 24 24');
  const taggedPaths = [...icon.body.matchAll(/<path\b[^>]*data-corner-adjustable="outer"[^>]*>/g)];
  if (taggedPaths.length) adjustableCharts += 1;
  for (const [path] of taggedPaths) {
    const contours = /\bd="([^"]+)"/.exec(path)[1].split(/(?=[Mm])/).filter(Boolean);
    const selected = /data-corner-subpaths="([^"]+)"/.exec(path)[1].split(',').map(Number);
    const pathMax = Number(/data-corner-max="([^"]+)"/.exec(path)[1]);
    const maxima = /data-corner-subpath-maxima="([^"]+)"/.exec(path)?.[1].split(',').map(Number);
    const points = /data-corner-points="([^"]+)"/.exec(path)?.[1];
    for (const index of selected) {
      const contour = contours[index];
      const max = maxima?.[index] ?? pathMax;
      const middle = adjustPathCornerRadius(contour, max / 2, points);
      const rounded = adjustPathCornerRadius(contour, max, points);
      assert.match(middle, / A/, icon.name);
      assert.notEqual(rounded, middle, icon.name);
      if (icon.name === 'activity-filled') {
        assert.match(rounded, / A3\.5 3\.5/);
        assert.equal((rounded.match(/ A/g) ?? []).length, 4);
      }
      if (icon.name === 'chart-line-board-filled' && index === 1) assert.match(rounded, / A4\.5 4\.5/);
      if (icon.name === 'chart-draw-io-filled') {
        assert.deepEqual(rounded.match(/C[^A-Z]+/g)?.map((curve) => curve.trim()),
          adjustPathCornerRadius(contour, 0, points).match(/C[^A-Z]+/g)?.map((curve) => curve.trim()));
        assert.equal((rounded.match(/ A/g) ?? []).length, 8);
      }
    }
    if (/^(table|view-)/.test(icon.name)) assert.deepEqual(selected, [0], icon.name);
  }
}
assert.equal(adjustableCharts, 22);
console.log('chart filled corners passed: 31 official icons, 22 with adjustable exteriors');

const { tdesignCommunicationFilledIcons } = loadExports('../src/tdesign-communication-filled-icons.ts');
const { tdesignCommunicationIcons } = loadExports('../src/tdesign-communication-icons.ts');
const communicationNames = new Set(tdesignCommunicationIcons.map((icon) => icon.name));
const fixedCommunicationNames = new Set(['dialog-history-filled', 'forum-filled', 'mentioned-filled']);
assert.equal(tdesignCommunicationFilledIcons.length, 22);
for (const icon of tdesignCommunicationFilledIcons) {
  assert.equal(icon.viewBox, '0 0 24 24');
  assert.ok(communicationNames.delete(icon.name.replace(/-filled$/, '')));
  const paths = [...icon.body.matchAll(/<path\b[^>]*data-corner-adjustable="outer"[^>]*>/g)];
  assert.equal(paths.length === 0, fixedCommunicationNames.has(icon.name), icon.name);
  for (const [path] of paths) {
    const contours = /\bd="([^"]+)"/.exec(path)[1].split(/(?=[Mm])/).filter(Boolean);
    const selection = /data-corner-subpaths="([^"]+)"/.exec(path)[1].split(',').map(Number);
    const maxima = /data-corner-subpath-maxima="([^"]+)"/.exec(path)?.[1].split(',').map(Number);
    const pathMax = Number(/data-corner-max="([^"]+)"/.exec(path)[1]);
    const points = /data-corner-points="([^"]+)"/.exec(path)?.[1];
    for (const index of selection) {
      const max = maxima?.[index] ?? pathMax;
      const middle = adjustPathCornerRadius(contours[index], max / 2, points);
      const rounded = adjustPathCornerRadius(contours[index], max, points);
      assert.match(middle, / A/, icon.name);
      assert.notEqual(rounded, middle, icon.name);
      if (points) assert.deepEqual(rounded.match(/C[^A-Z]+/g)?.map((curve) => curve.trim()),
        adjustPathCornerRadius(contours[index], 0, points).match(/C[^A-Z]+/g)?.map((curve) => curve.trim()));
    }
  }
}
assert.equal(communicationNames.size, 0);
console.log('communication filled corners passed: 22 official icons, 19 with adjustable exteriors');

const { tdesignComponentFilledIcons } = loadExports('../src/tdesign-component-filled-icons.ts');
const { tdesignComponentIcons } = loadExports('../src/tdesign-component-icons.ts');
const componentNames = new Set(tdesignComponentIcons.map((icon) => icon.name));
const fixedComponents = new Set(['component-steps-1-filled', 'component-steps-filled', 'component-switch-filled']);
assert.equal(tdesignComponentFilledIcons.length, 35);
for (const icon of tdesignComponentFilledIcons) {
  assert.equal(icon.viewBox, '0 0 24 24');
  assert.ok(componentNames.delete(icon.name.replace(/-filled$/, '')), icon.name);
  const paths = [...icon.body.matchAll(/<path\b[^>]*data-corner-adjustable="outer"[^>]*>/g)];
  assert.equal(paths.length === 0, fixedComponents.has(icon.name), icon.name);
  for (const [path] of paths) {
    const contours = /\bd="([^"]+)"/.exec(path)[1].split(/(?=[Mm])/).filter(Boolean);
    const selection = /data-corner-subpaths="([^"]+)"/.exec(path)[1].split(',').map(Number);
    const maxima = /data-corner-subpath-maxima="([^"]+)"/.exec(path)?.[1].split(',').map(Number);
    const pathMax = Number(/data-corner-max="([^"]+)"/.exec(path)[1]);
    const points = /data-corner-points="([^"]+)"/.exec(path)?.[1];
    for (const index of selection) {
      const max = maxima?.[index] ?? pathMax;
      const middle = adjustPathCornerRadius(contours[index], max / 2, points);
      assert.match(middle, / A/, icon.name);
      assert.notEqual(adjustPathCornerRadius(contours[index], max, points), middle, icon.name);
    }
    if (['button-filled', 'card-filled', 'image-carousel-filled', 'tag-state-filled'].includes(icon.name)) {
      assert.deepEqual(selection, [0], icon.name);
    }
    if (icon.name === 'card-filled') {
      const rounded = adjustPathCornerRadius(contours[0], pathMax, points);
      assert.equal((rounded.match(/ A1\.8 1\.8 /g) ?? []).length, 4, 'both side frames must visibly round');
      assert.equal((rounded.match(/ A0\.9 0\.9 /g) ?? []).length, 4, 'the central card must round within its short shoulders');
      assert.deepEqual(contours.slice(1), ['M6 7H4V17H6V7Z', 'M18 7V17H20V7H18Z']);
    }
  }
}
console.log('component filled corners passed: 35 official icons, 32 with adjustable exteriors');

const { tdesignDesignFilledIcons } = loadExports('../src/tdesign-design-filled-icons.ts');
const { tdesignDesignIcons } = loadExports('../src/tdesign-design-icons.ts');
const designNames = new Set(tdesignDesignIcons.map((icon) => icon.name));
const fixedDesignNames = new Set(['contrast-filled', 'focus-filled', 'palette-1-filled']);
assert.equal(tdesignDesignFilledIcons.length, 31);
for (const icon of tdesignDesignFilledIcons) {
  assert.ok(designNames.delete(icon.name.replace(/-filled$/, '')), icon.name);
  assert.equal(icon.viewBox, '0 0 24 24', icon.name);
  const paths = [...icon.body.matchAll(/<path\b[^>]*data-corner-adjustable="outer"[^>]*>/g)];
  assert.equal(paths.length === 0, fixedDesignNames.has(icon.name), icon.name);
  for (const [path] of paths) {
    const contours = /\bd="([^"]+)"/.exec(path)[1].split(/(?=[Mm])/).filter(Boolean);
    const selection = /data-corner-subpaths="([^"]+)"/.exec(path)[1].split(',').map(Number);
    const limit = Number(/data-corner-max="([^"]+)"/.exec(path)[1]);
    const points = /data-corner-points="([^"]+)"/.exec(path)?.[1];
    for (const index of selection) {
      const middle = adjustPathCornerRadius(contours[index], limit / 2, points);
      assert.match(middle, / A/, icon.name);
      assert.notEqual(adjustPathCornerRadius(contours[index], limit, points), middle, icon.name);
    }
    if (['fill-color-filled', 'mosaic-filled', 'pen-fluorescence-filled', 'textbox-filled', 'transform-1-filled'].includes(icon.name)) {
      assert.deepEqual(selection, [0], icon.name);
    }
  }
}
console.log('design filled corners passed: 31 official icons, 28 with adjustable exteriors');

const { tdesignDevelopmentFilledIcons } = loadExports('../src/tdesign-development-filled-icons.ts');
const { tdesignDevelopmentIcons } = loadExports('../src/tdesign-development-icons.ts');
const developmentNames = new Set(tdesignDevelopmentIcons.map((icon) => icon.name));
assert.equal(tdesignDevelopmentFilledIcons.length, 19);
let adjustableDevelopment = 0;
for (const icon of tdesignDevelopmentFilledIcons) {
  assert.ok(developmentNames.delete(icon.name.replace(/-filled$/, '')), icon.name);
  assert.equal(icon.viewBox, '0 0 24 24', icon.name);
  const paths = [...icon.body.matchAll(/<path\b[^>]*data-corner-adjustable="outer"[^>]*>/g)];
  if (paths.length) adjustableDevelopment += 1;
  if (icon.name === 'terminal-window-filled') assert.equal(paths.length, 2);
  for (const [path] of paths) {
    assert.match(path, /data-corner-subpaths="0"/, icon.name);
    const [outer] = /\bd="([^"]+)"/.exec(path)[1].split(/(?=[Mm])/).filter(Boolean);
    const limit = Number(/data-corner-max="([^"]+)"/.exec(path)[1]);
    const points = /data-corner-points="([^"]+)"/.exec(path)?.[1];
    const middle = adjustPathCornerRadius(outer, limit / 2, points);
    const rounded = adjustPathCornerRadius(outer, limit, points);
    assert.match(middle, / A/, icon.name);
    assert.notEqual(rounded, middle, icon.name);
    if (points) {
      const source = adjustPathCornerRadius(outer, 0, points);
      assert.deepEqual(rounded.match(/C[^A-Z]+/g)?.map((curve) => curve.trim()),
        source.match(/C[^A-Z]+/g)?.map((curve) => curve.trim()), icon.name);
    }
  }
}
assert.equal(adjustableDevelopment, 8);
console.log('development filled corners passed: 19 official icons, 8 with adjustable exteriors');

const { tdesignDeviceFilledIcons } = loadExports('../src/tdesign-device-filled-icons.ts');
const { tdesignDeviceIcons } = loadExports('../src/tdesign-device-icons.ts');
const deviceOutlineNames = new Set(tdesignDeviceIcons.map((icon) => icon.name));
let adjustableDevices = 0;
assert.equal(tdesignDeviceFilledIcons.length, 62);
for (const icon of tdesignDeviceFilledIcons) {
  assert.ok(deviceOutlineNames.delete(icon.name.replace(/-filled$/, '')), icon.name);
  const paths = [...icon.body.matchAll(/<path\b[^>]*data-corner-adjustable="outer"[^>]*>/g)];
  if (paths.length) adjustableDevices += 1;
  for (const [path] of paths) {
    const contours = /\bd="([^"]+)"/.exec(path)[1].split(/(?=[Mm])/).filter(Boolean);
    const selection = /data-corner-subpaths="([^"]+)"/.exec(path)[1].split(',').map(Number);
    const limit = Number(/data-corner-max="([^"]+)"/.exec(path)[1]);
    const points = /data-corner-points="([^"]+)"/.exec(path)?.[1];
    const maxima = /data-corner-subpath-maxima="([^"]+)"/.exec(path)?.[1].split(',').map(Number);
    for (const index of selection) {
      const max = maxima?.[index] ?? limit;
      const middle = adjustPathCornerRadius(contours[index], max / 2, points);
      assert.match(middle, / A/, icon.name);
      assert.notEqual(adjustPathCornerRadius(contours[index], max, points), middle, icon.name);
    }
    if (/^(camera|cpu|keyboard|mobile|tablet|sim-card|data)/.test(icon.name)) {
      assert.deepEqual(selection, [0], icon.name);
    }
  }
}
assert.equal(adjustableDevices, 47);
for (const name of ['battery-filled', 'battery-low-filled', 'battery-charging-filled']) {
  const icon = tdesignDeviceFilledIcons.find((item) => item.name === name);
  const arcs = [];
  for (const [path] of icon.body.matchAll(/<path\b[^>]*data-corner-adjustable="outer"[^>]*>/g)) {
    const contours = /\bd="([^"]+)"/.exec(path)[1].split(/(?=[Mm])/).filter(Boolean);
    const selection = /data-corner-subpaths="([^"]+)"/.exec(path)[1].split(',').map(Number);
    const maxima = /data-corner-subpath-maxima="([^"]+)"/.exec(path)?.[1].split(',').map(Number);
    const limit = Number(/data-corner-max="([^"]+)"/.exec(path)[1]);
    const points = /data-corner-points="([^"]+)"/.exec(path)?.[1];
    for (const index of selection) {
      const rounded = adjustPathCornerRadius(contours[index], maxima?.[index] ?? limit, points);
      arcs.push(...Array.from(rounded.matchAll(/ A(\d+(?:\.\d+)?) /g), (match) => Number(match[1])));
    }
    if (name === 'battery-low-filled' && contours.length === 2) assert.deepEqual(selection, [0]);
  }
  assert.deepEqual(arcs.sort((a, b) => a - b), [0.8, 0.8, 0.8, 0.8, 2.5, 2.5, 2.5, 2.5], name);
}
console.log('device filled corners passed: 62 official icons, 47 with adjustable exteriors');

const { tdesignDocumentFilledIcons } = loadExports('../src/tdesign-document-filled-icons.ts');
const { tdesignDocumentIcons } = loadExports('../src/tdesign-document-icons.ts');
const documentOutlineNames = new Set(tdesignDocumentIcons.map((icon) => icon.name));
const fixedDocuments = new Set(['add-circle-filled', 'list-bug-filled']);
assert.equal(tdesignDocumentFilledIcons.length, 27);
for (const icon of tdesignDocumentFilledIcons) {
  assert.ok(documentOutlineNames.delete(icon.name.replace(/-filled$/, '')), icon.name);
  const paths = [...icon.body.matchAll(/<path\b[^>]*data-corner-adjustable="outer"[^>]*>/g)];
  assert.equal(paths.length === 0, fixedDocuments.has(icon.name), icon.name);
  if (icon.name === 'frame-filled') assert.equal(paths.length, 4);
  for (const [path] of paths) {
    const contours = /\bd="([^"]+)"/.exec(path)[1].split(/(?=[Mm])/).filter(Boolean);
    const selection = /data-corner-subpaths="([^"]+)"/.exec(path)[1].split(',').map(Number);
    const limit = Number(/data-corner-max="([^"]+)"/.exec(path)[1]);
    const points = /data-corner-points="([^"]+)"/.exec(path)?.[1];
    for (const index of selection) {
      const middle = adjustPathCornerRadius(contours[index], limit / 2, points);
      const rounded = adjustPathCornerRadius(contours[index], limit, points);
      assert.match(middle, / A/, icon.name);
      assert.notEqual(rounded, middle, icon.name);
    }
    if (['document-location-filled', 'document-popular-filled'].includes(icon.name)) {
      assert.deepEqual(selection, [1], icon.name);
    } else if (/rectangle-filled$/.test(icon.name)) {
      assert.deepEqual(selection, [0], icon.name);
    }
  }
}
console.log('document filled corners passed: 27 official icons, 25 with adjustable exteriors');

const { tdesignFileFilledIcons } = loadExports('../src/tdesign-file-filled-icons.ts');
const { tdesignFileIcons } = loadExports('../src/tdesign-file-icons.ts');
const fileOutlineNames = new Set(tdesignFileIcons.map((icon) => icon.name));
const fixedFiles = new Set(['music-1-filled', 'music-2-filled']);
assert.equal(tdesignFileFilledIcons.length, 88);
for (const icon of tdesignFileFilledIcons) {
  assert.ok(fileOutlineNames.delete(icon.name.replace(/-filled$/, '')), icon.name);
  const paths = [...icon.body.matchAll(/<path\b[^>]*data-corner-adjustable="outer"[^>]*>/g)];
  assert.equal(paths.length === 0, fixedFiles.has(icon.name), icon.name);
  if (icon.name === 'folder-1-filled' || icon.name === 'task-filled') assert.equal(paths.length, 2);
  for (const [path] of paths) {
    const contours = /\bd="([^"]+)"/.exec(path)[1].split(/(?=[Mm])/).filter(Boolean);
    const selection = /data-corner-subpaths="([^"]+)"/.exec(path)[1].split(',').map(Number);
    const limit = Number(/data-corner-max="([^"]+)"/.exec(path)[1]);
    const maxima = /data-corner-subpath-maxima="([^"]+)"/.exec(path)?.[1].split(',').map(Number);
    const points = /data-corner-points="([^"]+)"/.exec(path)?.[1];
    for (const index of selection) {
      const max = maxima?.[index] ?? limit;
      const middle = adjustPathCornerRadius(contours[index], max / 2, points);
      assert.match(middle, / A/, icon.name);
      assert.notEqual(adjustPathCornerRadius(contours[index], max, points), middle, icon.name);
    }
    if (/^(file-|task-)/.test(icon.name)) assert.deepEqual(selection, [0], icon.name);
  }
}
console.log('file filled corners passed: 88 official icons, 86 with adjustable exteriors');
