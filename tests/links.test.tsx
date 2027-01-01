import { existsSync, readdirSync } from 'node:fs';
import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { FONTS, GF, info, library, STYLES } from '~/engine/engine.js';
import { LOCALES, localePath } from '~/i18n/locales';
import { PAGES } from '~/lib/site';
import { getRouter } from '~/router';
import { resetGenerator } from '~/stores/generator';

async function open(url: string) {
  const router = getRouter();
  router.update({ ...router.options, history: createMemoryHistory({ initialEntries: [url] }) });
  await act(() => router.load());
  render(<RouterProvider router={router} />, { container: document });
  await screen.findByRole('banner');
  return router;
}

/** 构建时会生成的每个网址，和 vite.config.ts 里的一样 */
const generated = new Set(
  LOCALES.flatMap((locale) =>
    [
      '/',
      '/faq',
      ...PAGES.map((page) => `/${page}`),
      ...STYLES.flatMap(({ id }) => [`/${id}`, `/${id}/make`]),
    ].map((path) => localePath(locale, path)),
  ),
);
const works = (href: string) => {
  const { pathname } = new URL(href, 'https://logoly.pro');
  return generated.has(pathname) || existsSync(`public${decodeURIComponent(pathname)}`);
};
const internal = () =>
  [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href') as string);
const broken = () => internal().filter((href) => !works(href));
const licenses = () => internal().filter((href) => href.startsWith('/fonts/licenses/'));

beforeEach(resetGenerator);

describe('站内链接都打得开', () => {
  it('先用过 Google 上的字体，再打开许可页：只列放在本站的字体，每款都有文件', async () => {
    const router = await open('/zh');
    await library();
    for (const id of ['gf:Expletus Sans:700', 'gf:Lora:400i', 'gh:Jua:400']) {
      expect(info(id).name).toBe(id.split(':')[1]);
    }
    info(`gc:${[...GF.cjk.keys()][0]}`);
    expect(Object.keys(FONTS).filter((id) => id.includes(':'))).toEqual([]);

    await act(() =>
      router.navigate({ to: '/{-$locale}/$page', params: { locale: 'zh', page: 'licenses' } }),
    );
    await waitFor(() => expect(licenses().length).toBeGreaterThan(0));
    const files = readdirSync('public/fonts/licenses').map((name) => `/fonts/licenses/${name}`);
    expect(licenses().sort()).toEqual(files.sort());
  });

  it('风格和页面、语言的网址不重名', () => {
    const taken = [...PAGES, ...LOCALES, 'faq', 'make', 'region', 'fonts', 'geo', 'onlyfans'];
    expect(STYLES.map(({ id }) => id).filter((id) => taken.includes(id))).toEqual([]);
  });

  it.each(LOCALES)('%s：每一类页面', async (locale) => {
    for (const path of [
      '/',
      '/faq',
      ...PAGES.map((page) => `/${page}`),
      '/overlap',
      '/overlap/make',
    ]) {
      await open(localePath(locale, path));
      expect(internal().length).toBeGreaterThan(5);
      expect(broken(), path).toEqual([]);
      cleanup();
    }
  });

  it('用过之后才出现的：收藏、询问条、搜过全库字体、页面不存在', async () => {
    await open('/zh');
    const [heart] = await screen.findAllByRole('button', { name: '收藏' });
    fireEvent.click(heart);
    fireEvent.click(screen.getByRole('button', { name: 'Cookie 选择' }));
    await screen.findByRole('button', { name: '拒绝' });
    expect(broken()).toEqual([]);
    fireEvent.click(screen.getByRole('link', { name: '收藏 1' }));
    await waitFor(() => expect(document.querySelectorAll('.wall .card')).toHaveLength(1));
    expect(broken()).toEqual([]);
    cleanup();

    await open('/zh/no-such-page');
    fireEvent.click(screen.getByRole('button', { name: '简体中文, 语言' }));
    await screen.findByRole('link', { name: 'Deutsch' });
    expect(broken()).toEqual([]);
  });
});
