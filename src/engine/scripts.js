// 英文和中文以外，名字里还能用的文字。引擎和 scripts/google-fonts.mjs 都要用；改了就要重新运行 npm run fonts

const range = (from, to) =>
  Array.from({ length: to - from + 1 }, (_, i) => String.fromCodePoint(from + i)).join('');

/** 各种字母。一款字体要收全一组里的每个字，才算支持这种文字 */
export const ALPHABETS = {
  // 欧洲各语言里带符号的拉丁字母（法语、德语、西班牙语等常用的已经在 CHARS.LAT 里）
  x: 'ĀāĂăĄąĆćČčĎďĐđĒēĖėĘęĚěĞğĢģĪīĮįİıĶķĹĺĻļĽľŁłŃńŅņŇňŐőŔŕŘřŚśŞşŠšŤťŪūŮůŰűŲųŹźŻżŽžȘșȚț',
  // 西里尔字母：俄语、乌克兰语、塞尔维亚语等
  c: `ЁЂЃЄЅІЇЈЉЊЋЌЎЏ${range(0x410, 0x44f)}ёђѓєѕіїјљњћќўџҐґ`,
  // 希腊字母
  g: `ΆΈΉΊΌΎΏΐ${range(0x391, 0x3a1)}${range(0x3a3, 0x3ce)}`,
  // 希伯来字母
  h: range(0x5d0, 0x5ea),
  // 泰文
  t: range(0xe01, 0xe3a) + range(0xe40, 0xe4d) + range(0xe50, 0xe59),
};

export const HANGUL = /[\uac00-\ud7a3]/;
/** 每段多少个韩文字。再大 Google 就会给整个文件 */
export const KOREAN_CHUNK = 480;
/** 常用的 2350 个韩文字（KS X 1001），每款韩文字体都有；其余的字少数字体才有 */
export const COMMON_HANGUL = 2350;

/** 全部韩文字，常用的排在前面，字体按这个顺序切成小段 */
export function hangulOrder() {
  const decoder = new TextDecoder('euc-kr');
  const common = [];
  for (let lead = 0xb0; lead <= 0xc8; lead++) {
    for (let trail = 0xa1; trail <= 0xfe; trail++)
      common.push(decoder.decode(new Uint8Array([lead, trail])));
  }
  return [...new Set([...common, ...range(0xac00, 0xd7a3)])];
}
