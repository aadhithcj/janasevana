'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { posters, type Poster } from '@config/posters';
import { site, telHref } from '@config/site';
import type { Dict } from '@/i18n';
import { href, type Locale } from '@/lib/paths';
import { whatsappUrl } from '@/lib/whatsapp';
import { Icon } from '@/components/ui/Icon';
import s from './Posters.module.css';

const full = (p: Poster) => `/posters/poster-${p.id}.webp`;
const small = (p: Poster) => `/posters/poster-${p.id}-sm.webp`;

function linkHref(p: Poster, locale: Locale) {
  if (!p.link) return '';
  const base = href(locale, p.link.page, p.link.hash);
  return p.link.search ? `${base.split('#')[0]}?q=${encodeURIComponent(p.link.search)}` : base;
}

/**
 * The lab's posters as a small notice board: each one pinned on a mist card at its own shape,
 * never cropped. A tap opens it full size in a native modal dialog with everything it says as
 * real text. Without JavaScript each card is a plain link to the full image.
 */
export type PosterStrings = Omit<Dict['posters'], 'askMessage'> & { askMessages: Record<string, string> };

export function Posters({ locale, t }: { locale: Locale; t: PosterStrings }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Poster | null>(null);
  const waNumber = site.phones.find((p) => p.whatsapp)!;

  const show = (e: React.MouseEvent, p: Poster) => {
    const el = dialog.current;
    if (!el || typeof el.showModal !== 'function') return;
    e.preventDefault();
    // English pages do not load the Malayalam faces; fetch them the first time a poster opens,
    // so the lab's Malayalam text is set in the site's own type. The browser caches them after.
    if (locale === 'en' && !document.getElementById('ml-fonts')) {
      const link = Object.assign(document.createElement('link'), { id: 'ml-fonts', rel: 'stylesheet', href: '/fonts/ml.css' });
      document.head.append(link);
    }
    setOpen(p);
    el.showModal();
  };

  return (
    <section className={s.section} aria-labelledby="posters-title">
      <div className="wrap">
        <div className={s.head} data-reveal>
          <h2 id="posters-title" className={s.title}>
            {t.title}
          </h2>
          <p className={s.lede}>{t.lede}</p>
        </div>

        <ul role="list" className={s.board}>
          {posters.map((p, i) => (
            <li key={p.id} data-reveal style={{ '--i': i } as React.CSSProperties}>
              <a href={full(p)} className={s.card} onClick={(e) => show(e, p)} aria-haspopup="dialog">
                <span className={s.pin}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={small(p)} alt="" width={p.width} height={p.height} loading="lazy" decoding="async" className={s.thumb} />
                </span>
                <span className={s.cardTitle}>{p.title[locale]}</span>
                <span className={s.hint}>
                  {t.openHint}
                  <Icon name="arrow" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        className={s.dialog}
        aria-labelledby="poster-dialog-title"
        onClose={() => setOpen(null)}
        onClick={(e) => {
          // A tap on the dim backdrop (outside the sheet) closes it.
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        {open && (
          <div className={s.sheet}>
            <div className={s.sheetBar}>
              <h2 id="poster-dialog-title" className={s.sheetTitle}>
                {open.title[locale]}
              </h2>
              <button type="button" className={s.close} onClick={() => dialog.current?.close()} autoFocus>
                <Icon name="close" />
                <span>{t.close}</span>
              </button>
            </div>
            <div className={s.sheetBody}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={full(open)} alt={open.alt[locale]} width={open.width} height={open.height} className={s.full} />
              <div className={s.text}>
                {locale === 'en' && open.summaryEn && <p className={s.summary}>{open.summaryEn}</p>}
                {open.text && (
                  <div lang="ml" className={s.mlText}>
                    {locale === 'en' && <p className={s.fromLab} lang="en">{t.fromLab}</p>}
                    <p className={s.headline}>{open.text.headline}</p>
                    {open.text.body.map((b) => (
                      <p key={b}>{b}</p>
                    ))}
                  </div>
                )}
                <p className={s.callLine}>
                  {t.callLine}:{' '}
                  <a href={telHref(waNumber.tel)} className={s.tel}>
                    <span className="num">{waNumber.display}</span>
                  </a>
                </p>
                <div className={s.actions}>
                  <a href={whatsappUrl(t.askMessages[open.id])} className={s.wa} target="_blank" rel="noopener noreferrer">
                    <Icon name="chat" />
                    {t.ask}
                  </a>
                  {open.link && (
                    <Link href={linkHref(open, locale)} className={s.more}>
                      {open.link.label[locale]}
                      <Icon name="arrow" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
