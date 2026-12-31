import { expect, it } from 'vitest';
import { crc32, encodeText, ico, zip } from '~/lib/zip';

it('crc32 和标准值一致', () => {
  expect(crc32(encodeText('123456789'))).toBe(0xcbf43926);
});

it('zip 的目录指向正确的位置', async () => {
  const blob = zip([
    ['说明.txt', encodeText('你好')],
    ['logo/a.svg', encodeText('<svg/>')],
  ]);
  const view = new DataView(await blob.arrayBuffer());
  const end = view.byteLength - 22;
  expect(view.getUint32(end, true)).toBe(0x06054b50);
  expect(view.getUint16(end + 10, true)).toBe(2);
  const directory = view.getUint32(end + 16, true);
  expect(view.getUint32(directory, true)).toBe(0x02014b50);
  expect(view.getUint32(directory + 42, true)).toBe(0);
  expect(directory + view.getUint32(end + 12, true)).toBe(end);
});

it('ico 记下每张图的大小和位置', () => {
  const bytes = ico([
    [16, new Uint8Array([1, 2])],
    [32, new Uint8Array([3])],
  ]);
  const view = new DataView(bytes.buffer);
  expect(view.getUint16(4, true)).toBe(2);
  expect(view.getUint8(6)).toBe(16);
  expect(bytes[view.getUint32(6 + 12, true)]).toBe(1);
  expect(bytes[view.getUint32(22 + 12, true)]).toBe(3);
});
