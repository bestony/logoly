// 网站和 scripts/google-fonts.mjs 都要用的切分大小。改了就要重新运行 npm run fonts
/** 每个 latin-*.json 里放多少款字体 */
export const LATIN_CHUNK = 60;
/** 中文字体每段多少个字。再大 Google 就会给整个文件 */
export const CHINESE_CHUNK = 480;
