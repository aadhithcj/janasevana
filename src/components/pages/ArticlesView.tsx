import { articles, type ArticleBlock } from '@config/articles';
import { getDict } from '@/i18n';
import { href, type Locale } from '@/lib/paths';
import { PageHead } from '@/components/page/PageHead';
import { ArticlePages } from '@/components/articles/ArticlePages';
import { ArticleReader } from '@/components/articles/ArticleReader';
import s from '@/components/articles/Articles.module.css';

function Body({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div lang="ml" className={s.body}>
      {blocks.map((b, i) =>
        'h' in b ? (
          <h3 key={i}>{b.h}</h3>
        ) : 'p' in b ? (
          <p key={i}>{b.p}</p>
        ) : 'ol' in b ? (
          <ol key={i}>
            {b.ol.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
        ) : (
          <ul key={i}>
            {b.ul.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        ),
      )}
    </div>
  );
}

/**
 * Articles by the lab's director, each a mist panel: the printed pages as thumbnails that open
 * full size, beside the article as real text. Malayalam pages show the text in full; English
 * pages give an English summary and open the Malayalam text in a reader dialog.
 */
export function ArticlesView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const t = d.articles;
  const en = locale === 'en';
  const pageLabels = (total: number) => {
    const n = Array.from({ length: total }, (_, i) => i + 1);
    return { close: t.close, prev: t.prev, next: t.next, page: n.map((i) => t.page(i, total)), openPage: n.map((i) => t.openPage(i, total)), pageAlt: n.map((i) => t.pageAlt(i, total)) };
  };
  return (
    <>
      {/* English pages do not load the Malayalam faces by default; this page is mostly Malayalam. */}
      {/* eslint-disable-next-line @next/next/no-css-tags -- a static font-face file in public/, as RootDocument links it on /ml/ */}
      {en && <link rel="stylesheet" href="/fonts/ml.css" precedence="default" />}
      <PageHead title={t.h1} lede={t.lede} />
      {articles.map((a) => {
        const titleId = `${a.id}-title`;
        return (
          <section key={a.id} id={a.id} aria-labelledby={titleId} className={s.section}>
            <div className="wrap">
              <article className={s.panel}>
                <header className={s.head}>
                  {a.published && <p className={s.published}>{a.published[locale]}</p>}
                  <h2 id={titleId} className={s.title} lang={en ? 'en' : 'ml'}>
                    {en ? a.titleEn : a.title}
                  </h2>
                  {en && (
                    <p className={s.titleMl} lang="ml">
                      {a.title}
                    </p>
                  )}
                  <p className={s.byline}>{a.author[locale]}</p>
                </header>

                <div className={s.pages}>
                  <h3 className={s.pagesTitle}>{t.pages}</h3>
                  <ArticlePages id={a.id} pages={a.pages} t={pageLabels(a.pages.length)} />
                </div>

                <div className={s.text}>
                  {en ? (
                    <>
                      <div className={s.summary}>
                        <h3 className={s.summaryTitle}>{t.summary}</h3>
                        <p>{a.summaryEn}</p>
                      </div>
                      <ArticleReader
                        id={a.id}
                        title={a.title}
                        label={t.fullText}
                        close={t.close}
                        fallbackHref={href('ml', 'articles', a.id)}
                      >
                        <Body blocks={a.body} />
                      </ArticleReader>
                    </>
                  ) : (
                    <div className={s.full}>
                      <Body blocks={a.body} />
                    </div>
                  )}
                </div>
              </article>
            </div>
          </section>
        );
      })}
      <div className="wrap">
        <p className={s.note}>{t.note}</p>
      </div>
    </>
  );
}
