'use client';

import Link from 'next/link';
import { useBasket, type BasketItem } from '@/components/booking/BasketContext';
import { Icon } from '@/components/ui/Icon';
import s from './AddToBooking.module.css';

/** Add to booking / Added + Remove. The live region in the basket announces each change. */
export function AddToBooking({
  item,
  labels,
  size = 'md',
  next,
}: {
  item: BasketItem;
  labels: { add: string; added: string; remove: string; addedLive: string; removedLive: string };
  /** lg: the one full-width booking action of a package panel. */
  size?: 'md' | 'lg';
  /** Once added, a plain link on to the booking form, so the next step is always in view. */
  next?: { href: string; label: string };
}) {
  const basket = useBasket();
  const added = basket.has(item.id);
  if (added) {
    const button = (
      <button
        type="button"
        className={`${s.added} ${size === 'lg' ? s.lg : ''}`}
        onClick={() => {
          basket.remove(item.id);
          basket.announce(labels.removedLive);
        }}
      >
        <Icon name="check" className={s.check} />
        <span>{labels.added}</span>
        <span className={s.remove}>
          {labels.remove}
          <span className="visually-hidden">: {item.name}</span>
        </span>
      </button>
    );
    if (!next) return button;
    return (
      <span className={s.addedWrap}>
        {button}
        <Link href={next.href} className={s.next}>
          {next.label}
          <Icon name="arrow" />
        </Link>
      </span>
    );
  }
  return (
    <button
      type="button"
      className={`${s.add} ${size === 'lg' ? s.lg : ''}`}
      onClick={() => {
        basket.add(item);
        basket.announce(labels.addedLive);
      }}
    >
      <Icon name="plus" />
      <span>
        {labels.add}
        <span className="visually-hidden">: {item.name}</span>
      </span>
    </button>
  );
}
