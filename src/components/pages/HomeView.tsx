import { posters } from '@config/posters';
import { getDict } from '@/i18n';
import type { Locale } from '@/lib/paths';
import { Hero } from '@/components/home/Hero';
import { LabVideo } from '@/components/home/LabVideo';
import { Posters } from '@/components/home/Posters';
import { Search } from '@/components/home/Search';
import { Departments } from '@/components/home/Departments';
import { HomePackages } from '@/components/home/HomePackages';
import { Collection } from '@/components/home/Collection';
import { TeamQuality } from '@/components/home/TeamQuality';
import { HomeContact } from '@/components/home/HomeContact';
import { SectionNav } from '@/components/home/SectionNav';

const sectionIds = ['hero-title', 'video-title', 'search-title', 'dept-title', 'posters-title', 'pk-title', 'collection-title', 'team-title', 'contact-title'];

/** Home: the mist field and offer slip, search, departments, packages, collection, the team panel, then one contact block. */
export function HomeView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const { askMessage, ...posterText } = d.posters;
  const posterStrings = { ...posterText, askMessages: Object.fromEntries(posters.map((p) => [p.id, askMessage(p.title[locale])])) };
  return (
    <>
      <SectionNav label={d.front.sectionNavLabel} items={sectionIds.map((id, i) => ({ id, label: d.front.sectionNav[i] }))} />
      <Hero locale={locale} />
      <LabVideo locale={locale} v={d.video} />
      <Search locale={locale} />
      <Departments locale={locale} />
      <Posters locale={locale} t={posterStrings} />
      <HomePackages locale={locale} />
      <Collection locale={locale} />
      <TeamQuality locale={locale} />
      <HomeContact locale={locale} />
    </>
  );
}
