import { pageMetadata } from '@/lib/seo';
import { ArticlesView } from '@/components/pages/ArticlesView';

export const metadata = pageMetadata('ml', 'articles');

export default function Page() {
  return <ArticlesView locale="ml" />;
}
