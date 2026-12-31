import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '~/components/home-page';
import { pageHead } from '~/lib/seo';

export const Route = createFileRoute('/{-$locale}/')({
  head: ({ match }) => pageHead(match.context.locale, '/'),
  component: HomePage,
});
