'use client';

import { useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import ps from '@/components/home/Posters.module.css';
import s from './Articles.module.css';

const full = (id: string, n: number) => `/articles/${id}-${n}.webp`;
const small = (id: string, n: number) => `/articles/${id}-${n}-sm.webp`;

/** Worked out on the server, one entry per page, so no dictionary ships to the browser. */
export type PageLabels = { close: string; prev: string; next: string; page: string[]; openPage: string[]; pageAlt: string[] };

/**
 * An article's printed pages as thumbnails. A tap opens a page full size in the posters' modal
 * dialog, with previous and next for articles of more than one page (arrow keys work too).
 * Without JavaScript each thumbnail is a plain link to the full image.
 */
export function ArticlePages({ id, pages, t }: { id: string; pages: { width: number; height: number }[]; t: PageLabels }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const total = pages.length;
  const titleId = `${id}-page-title`;

  const show = (e: React.MouseEvent, n: number) => {
    const el = dialog.current;
    if (!el || typeof el.showModal !== 'function') return;
    e.preventDefault();
    setOpen(n);
    el.showModal();
  };

  const go = (step: number) => setOpen((n) => (n === null ? n : Math.min(total, Math.max(1, n + step))));

  return (
    <>
      <ul role="list" className={s.thumbs} data-count={total}>
        {pages.map((p, i) => (
          <li key={i}>
            <a
              href={full(id, i + 1)}
              className={s.thumbLink}
              onClick={(e) => show(e, i + 1)}
              aria-label={t.openPage[i]}
              aria-haspopup="dialog"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={small(id, i + 1)} alt="" width={p.width} height={p.height} loading="lazy" decoding="async" className={s.thumb} />
              <span className={s.thumbLabel}>{t.page[i]}</span>
            </a>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className={ps.dialog}
        aria-labelledby={titleId}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          // A tap on the dim backdrop (outside the sheet) closes it.
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1);
          if (e.key === 'ArrowLeft') go(-1);
        }}
      >
        {open !== null && (
          <div className={ps.sheet}>
            <div className={ps.sheetBar}>
              <h2 id={titleId} className={ps.sheetTitle}>
                {t.page[open - 1]}
              </h2>
              <button type="button" className={ps.close} onClick={() => dialog.current?.close()} autoFocus>
                <Icon name="close" />
                <span>{t.close}</span>
              </button>
            </div>
            <div className={s.pageBody}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={open}
                src={full(id, open)}
                alt={t.pageAlt[open - 1]}
                width={pages[open - 1].width}
                height={pages[open - 1].height}
                className={s.pageFull}
              />
              {total > 1 && (
                <div className={s.pager}>
                  <button type="button" className={s.pagerBtn} onClick={() => go(-1)} disabled={open === 1}>
                    <Icon name="arrow" className={s.back} />
                    <span>{t.prev}</span>
                  </button>
                  <button type="button" className={s.pagerBtn} onClick={() => go(1)} disabled={open === total}>
                    <span>{t.next}</span>
                    <Icon name="arrow" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
