import assert from 'node:assert/strict';
import { unzipSync } from 'fflate';
import { createIconfontArchive } from '../src/iconfont-archive.ts';

const first = '<svg viewBox="0 0 32 32"><path d="M1 1Z" fill-rule="nonzero"/></svg>';
const second = '<svg viewBox="0 0 32 32"><path d="M2 2Z" fill-rule="nonzero"/></svg>';
const zip = await createIconfontArchive({
  '用户/user-search-iconfont.svg': first,
  '文件/file-search-iconfont.svg': second
});

assert.equal(Buffer.from(zip).subarray(0, 4).toString('hex'), '504b0304');
const extracted = unzipSync(zip);
assert.deepEqual(Object.keys(extracted).sort(), [
  '文件/file-search-iconfont.svg',
  '用户/user-search-iconfont.svg'
]);
assert.equal(Buffer.from(extracted['用户/user-search-iconfont.svg']).toString(), first);
assert.equal(Buffer.from(extracted['文件/file-search-iconfont.svg']).toString(), second);
await assert.rejects(createIconfontArchive({}), /没有可下载的图标/);
console.log('iconfont ZIP archive passed: two SVG files in separate categories');
