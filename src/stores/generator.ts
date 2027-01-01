import { createStore } from '@tanstack/react-store';
import { STYLES } from '~/engine/engine.js';
import type { FullSpec, Spec } from '~/engine/types';
import { type Brief, createSpecs, resolveSpec, specKey } from '~/lib/specs';
import { showToast } from './toast';

/** 键名和格式沿用原型，在原型里收藏的 Logo 可以直接读出来 */
const STORAGE_KEY = 'logoly-v1';
const STORAGE_VERSION = 2;
const DEFAULT_SEED = 7;
const FIRST_BATCH = 3;
const MORE_ALL = 2;
const MORE_ONE_STYLE = 8;
/** 只看一种风格时，至少铺这么多个 */
const ENOUGH = 11;

export const DEFAULT_NAME = 'Logoly';

export interface GeneratorState extends Brief {
  seed: number;
  favorites: Spec[];
  specs: Spec[];
  /** 已经追加过几批 */
  page: number;
  /** 读取保存的内容后加一，让输入框换成读到的文字 */
  revision: number;
}

const initialState = (): GeneratorState => ({
  name: DEFAULT_NAME,
  sub: '',
  field: '',
  seed: DEFAULT_SEED,
  favorites: [],
  specs: createSpecs(DEFAULT_SEED, FIRST_BATCH),
  page: 0,
  revision: 0,
});

export const generatorStore = createStore<GeneratorState>(initialState());

const update = (patch: Partial<GeneratorState>) =>
  generatorStore.setState((state) => ({ ...state, ...patch }));

export const resetGenerator = () => generatorStore.setState(initialState);

/** 每次打开网站都不同，刷新之后历史记录里的旧编号就不会指到别的收藏 */
const SESSION = Math.random().toString(36).slice(2, 8);
let favoriteCount = 0;
const favoriteId = () => `fav-${SESSION}-${++favoriteCount}`;

function readFavorites(value: unknown, version: unknown): Spec[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Spec => Boolean(item?.p && item.o && STYLES[item.style]))
    .map((item) => {
      const spec: Spec = { ...item, id: favoriteId(), o: { ...item.o } };
      if (!version) {
        // 最早的版本不会自动排成两行，“逐字方格”也不默认大写，旧收藏要保持原样
        if (STYLES[spec.style].lines) spec.o.ln ??= '1';
        if (spec.style === 'tiles') spec.cs ??= 'as';
      }
      return spec;
    });
}

/** 读取这台设备上保存的内容。要等页面接管之后再调用，否则和预先生成的 HTML 对不上 */
export function restore() {
  let saved: Record<string, unknown> = {};
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') ?? {};
  } catch {
    // 浏览器禁用了存储，或者内容坏了，就从头开始
  }
  const text = (value: unknown, fallback: string) => (typeof value === 'string' ? value : fallback);
  const seed = typeof saved.seed === 'number' && saved.seed ? saved.seed : DEFAULT_SEED;
  generatorStore.setState((state) => ({
    name: text(saved.name, DEFAULT_NAME),
    sub: text(saved.sub, ''),
    field: text(saved.field, ''),
    seed,
    favorites: readFavorites(saved.favs, saved.v),
    specs: createSpecs(seed, FIRST_BATCH),
    page: 0,
    revision: state.revision + 1,
  }));
}

function persist() {
  const { seed, favorites, name, sub, field } = generatorStore.state;
  const favs = favorites.map(({ id: _, ...spec }) => spec);
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ v: STORAGE_VERSION, seed, favs, name, sub, field }),
    );
  } catch {
    // 存不下就只在这次访问里有效
  }
}

export function setBrief(patch: Partial<Brief>) {
  update(patch);
  persist();
}

/** 输入框留空时，用默认名字展示 */
export const briefOf = ({ name, sub, field }: Brief): Brief => ({
  name: name.trim() || DEFAULT_NAME,
  sub: sub.trim(),
  field,
});

/** 追加一批。style 为空表示正在看全部风格 */
export function loadMore(style?: string) {
  const { seed, specs, page } = generatorStore.state;
  const more = createSpecs(seed, style ? MORE_ONE_STYLE : MORE_ALL, page + 1);
  update({ page: page + 1, specs: [...specs, ...more] });
}

export function ensureEnough(style: string) {
  const count = () => generatorStore.state.specs.filter((spec) => spec.style === style).length;
  while (count() < ENOUGH) loadMore(style);
}

/** 换一批全新的方案 */
export function regenerate(style?: string) {
  const seed = Math.floor(Math.random() * 1e6) + 1;
  update({ seed, specs: createSpecs(seed, FIRST_BATCH), page: 0 });
  if (style) ensureEnough(style);
  persist();
}

export const favoriteKeys = (favorites: Spec[], brief: Brief) =>
  new Set(favorites.map((spec) => specKey(resolveSpec(spec, brief))));

const setFavorites = (favorites: Spec[]) => {
  update({ favorites });
  persist();
};

/** 收藏，或取消收藏。id 指明取消的是收藏里的哪一个；不指明就找画出来一样的 */
export function toggleFavorite(spec: Spec, id?: string) {
  const { favorites } = generatorStore.state;
  const brief = briefOf(generatorStore.state);
  const full = resolveSpec(spec, brief);
  const key = specKey(full);
  const index = favorites.findIndex((item) =>
    id ? item.id === id : specKey(resolveSpec(item, brief)) === key,
  );
  if (index < 0) {
    setFavorites([{ ...full, id: favoriteId() }, ...favorites]);
    return;
  }
  const removed = favorites[index];
  setFavorites(favorites.toSpliced(index, 1));
  showToast('favoriteRemoved', () =>
    setFavorites(generatorStore.state.favorites.toSpliced(index, 0, removed)),
  );
}

/** 按编号找，先找收藏，再找墙上的 */
export function findSpec(id: string) {
  const { favorites, specs } = generatorStore.state;
  return favorites.find((spec) => spec.id === id) ?? specs.find((spec) => spec.id === id);
}

/** 把微调的结果写回墙上或收藏里的那一张 */
export function saveEdit(id: string, edited: FullSpec) {
  const { favorites, specs } = generatorStore.state;
  const inFavorites = favorites.some((item) => item.id === id);
  const old = (inFavorites ? favorites : specs).find((item) => item.id === id);
  if (!old) return;

  const next: Spec = structuredClone(edited);
  if (!inFavorites) {
    // 名字没单独改过的，继续跟着输入框变
    const brief = briefOf(generatorStore.state);
    if (next.name === brief.name) delete next.name;
    if (next.sub === brief.sub) delete next.sub;
  }
  const put = (spec: Spec) => {
    const swap = (list: Spec[]) => list.map((item) => (item.id === id ? { ...spec, id } : item));
    const state = generatorStore.state;
    if (inFavorites) setFavorites(swap(state.favorites));
    else update({ specs: swap(state.specs) });
  };
  put(next);
  showToast(inFavorites ? 'favoriteUpdated' : 'changesKept', () => put(old));
}
