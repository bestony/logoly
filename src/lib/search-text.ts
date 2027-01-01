/** 搜索时大小写和音标都不管：cestina 能找到 Čeština */
const simple = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();

/** 名字里有没有要找的字；什么都没填时都算有 */
export function matches(query: string, names: string[]) {
  const wanted = simple(query);
  return names.some((name) => simple(name).includes(wanted));
}
