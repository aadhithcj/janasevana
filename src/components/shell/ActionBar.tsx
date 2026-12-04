'use client';

import { site, telHref } from '@config/site';
import { generalMessage, whatsappUrl } from '@/lib/whatsapp';
import type { Locale } from '@/lib/paths';
import { Icon } from '@/components/ui/Icon';
import { useBasket } from '@/components/booking/BasketContext';
import s from './ActionBar.module.css';

/**
 * Phones only: Call and WhatsApp, plus "Review (n)" in the same bar once a
 * selection exists (never a second fixed bar). Body padding equals the
 * bar's height, and the bar slides away while a form field has focus.
 * Its words come from the server as props, so neither dictionary ships in the shared bundle.
 */
export function ActionBar({
  locale,
  t,
  reviewHref,
}: {
  locale: Locale;
  t: { actionBarLabel: string; call: string; whatsapp: string; review: string };
  reviewHref: string;
}) {
  const { items, loaded } = useBasket();
  const landline = site.phones[0];
  const count = loaded ? items.length : 0;
  return (
    <nav className={`${s.bar} ${count ? s.withReview : ''}`} aria-label={t.actionBarLabel} data-print="hide">
      <a href={telHref(landline.tel)} className={`${s.item} ${s.call}`}>
        <Icon name="phone" />
        <span>{t.call}</span>
      </a>
      <a href={whatsappUrl(generalMessage(locale))} className={`${s.item} ${s.wa}`} target="_blank" rel="noopener">
        <Icon name="chat" />
        <span>{t.whatsapp}</span>
      </a>
      {count > 0 && (
        <a href={reviewHref} className={`${s.item} ${s.review}`}>
          <span className={`${s.count} num`} key={count}>
            {count}
          </span>
          <span>{t.review}</span>
        </a>
      )}
    </nav>
  );
}
