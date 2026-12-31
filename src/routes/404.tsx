import { createFileRoute } from '@tanstack/react-router';
import { NotFound } from '~/components/message-page';

/** 只为构建时生成 404.html，静态托管会在找不到网址时返回它 */
export const Route = createFileRoute('/404')({
  head: () => ({ meta: [{ title: 'Logoly' }, { name: 'robots', content: 'noindex' }] }),
  component: NotFound,
});
