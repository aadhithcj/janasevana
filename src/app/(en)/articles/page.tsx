import { pageMetadata } from '@/lib/seo';
import { ArticlesView } from '@/components/pages/ArticlesView';

export const metadata = pageMetadata('en', 'articles');

export default function Page() {
  return <ArticlesView locale="en" />;
}
