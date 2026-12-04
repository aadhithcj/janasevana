'use client';

import { useRef } from 'react';
import { Icon } from '@/components/ui/Icon';
import ps from '@/components/home/Posters.module.css';
import s from './Articles.module.css';

/**
 * English pages: the article's full Malayalam text in the posters' modal dialog, so Close stays
 * at the top while reading and the page underneath keeps its place. Without JavaScript the
 * button is a link to the Malayalam page, which shows the text in full.
 */
export function ArticleReader({
  id,
  title,
  label,
  close,
  fallbackHref,
  children,
}: {
  id: string;
  title: string;
  label: string;
  close: string;
  fallbackHref: string;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = `${id}-reader-title`;

  return (
    <>
      <a
        href={fallbackHref}
        className={s.readBtn}
        aria-haspopup="dialog"
        onClick={(e) => {
          const el = dialog.current;
          if (!el || typeof el.showModal !== 'function') return;
          e.preventDefault();
          el.showModal();
        }}
      >
        <span>{label}</span>
        <Icon name="arrow" />
      </a>
      <dialog
        ref={dialog}
        className={`${ps.dialog} ${s.reader}`}
        aria-labelledby={titleId}
        onClick={(e) => {
          // A tap on the dim backdrop (outside the sheet) closes it.
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className={ps.sheet}>
          <div className={ps.sheetBar}>
            <h2 id={titleId} lang="ml" className={ps.sheetTitle}>
              {title}
            </h2>
            <button type="button" className={ps.close} onClick={() => dialog.current?.close()}>
              <Icon name="close" />
              <span>{close}</span>
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
