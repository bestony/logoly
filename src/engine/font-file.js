/**
 * 去掉字体里的 GSUB（连字等替换规则）。引擎逐字取字形，用不到它，
 * 而 opentype.js 遇到不认识的规则会读不下去。
 * @param {ArrayBuffer} buffer
 */
export function withoutLigatures(buffer) {
  const view = new DataView(buffer);
  // 0x774f4646 是 WOFF：表目录从 44 开始，每项 20 字节；TTF 和 OTF 从 12 开始，每项 16 字节
  const woff = view.getUint32(0) === 0x774f4646;
  const [count, start, size] = woff ? [view.getUint16(12), 44, 20] : [view.getUint16(4), 12, 16];
  for (let i = 0; i < count; i++) {
    const at = start + i * size;
    // 'GSUB' 改成一个不存在的名字，解析时就会跳过
    if (view.getUint32(at) === 0x47535542) view.setUint32(at, 0x78535542);
  }
  return buffer;
}
