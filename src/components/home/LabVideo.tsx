'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { Dict } from '@/i18n';
import { href, type Locale } from '@/lib/paths';
import { Icon } from '@/components/ui/Icon';
import s from './LabVideo.module.css';

const SRC = '/video/lab-tour.mp4';
const POSTER = '/video/lab-tour-poster.jpg';
const noop = () => () => {};

/**
 * The lab's own portrait video, shown at its true 9:16 shape in a tall rounded card.
 * It plays muted while on screen and pauses when scrolled away. It never starts by itself
 * for reduced motion, Data Saver or a slow connection, and nothing is downloaded until it plays (preload none).
 * Play/Pause and Sound sit under the video as labelled buttons, not on top of it.
 * Without JavaScript the browser's own controls are shown instead.
 */
export function LabVideo({ locale, v }: { locale: Locale; v: Dict['video'] }) {
  const ref = useRef<HTMLVideoElement>(null);
  // False in the static HTML, true once hydrated: the custom controls need JavaScript.
  const ready = useSyncExternalStore(noop, () => true, () => false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  // Once the visitor pauses, scrolling never restarts the video.
  const userPaused = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    // The file is 4.6MB: on Data Saver or a 2G/3G connection it waits for a tap on Play.
    const saveData = connection?.saveData || /(^|-)(2g|3g)$/.test(connection?.effectiveType ?? '');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!reduce && !saveData && !userPaused.current) el.play().catch(() => {});
        } else if (!el.paused) {
          el.pause();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      userPaused.current = false;
      el.play().catch(() => {});
    } else {
      userPaused.current = true;
      el.pause();
    }
  };

  const toggleSound = () => {
    const el = ref.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
    if (!el.muted && el.paused) {
      userPaused.current = false;
      el.play().catch(() => {});
    }
  };

  return (
    <section className={s.section} aria-labelledby="video-title">
      <div className={`wrap ${s.grid}`}>
        <div className={s.copy} data-reveal>
          <h2 id="video-title" className={s.title}>
            {v.title}
          </h2>
          <p className={s.lede}>{v.lede}</p>
          <Link href={href(locale, 'about')} className={s.link}>
            {v.aboutLink}
            <Icon name="arrow" />
          </Link>
        </div>

        <figure className={s.figure}>
          <div className={s.frame}>
            <video
              ref={ref}
              className={s.video}
              src={SRC}
              poster={POSTER}
              width={540}
              height={960}
              muted
              loop
              playsInline
              preload="none"
              controls={!ready}
              aria-label={v.label}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onClick={ready ? toggle : undefined}
            >
              {v.fallback}
            </video>
          </div>
          {ready && (
            <figcaption className={s.controls}>
              <button type="button" className={s.btn} onClick={toggle}>
                <Icon name={playing ? 'pause' : 'play'} />
                <span>{playing ? v.pause : v.play}</span>
              </button>
              <button type="button" className={s.btn} onClick={toggleSound} aria-pressed={!muted}>
                <Icon name={muted ? 'mute' : 'sound'} />
                <span>{muted ? v.soundOn : v.soundOff}</span>
              </button>
            </figcaption>
          )}
        </figure>
      </div>
    </section>
  );
}
