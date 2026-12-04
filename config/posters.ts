/**
 * The lab's posters, shown on the home page under the packages.
 * Owner-editable. To add a poster: put the image in public/posters/ as poster-N.webp (1200px wide)
 * and poster-N-sm.webp (560px wide), then add an entry here. Posters appear in this order.
 *
 * `alt` describes everything printed on the poster, for people who cannot see it.
 * `text` is the lab's own wording sent with the poster (Malayalam, emojis removed).
 */
import type { PageId } from '../src/lib/paths';

type L = { en: string; ml: string };

export type Poster = {
  id: string;
  width: number;
  height: number;
  title: L;
  alt: L;
  /** The lab's own text for the poster, in Malayalam: a headline and paragraphs. */
  text?: { headline: string; body: string[] };
  /** A short English summary of `text`, for the English pages. */
  summaryEn?: string;
  /** Where "See more" goes. */
  link?: { page: PageId; hash?: string; search?: string; label: L };
};

export const posters: Poster[] = [
  {
    id: '1',
    width: 1130,
    height: 1600,
    title: { en: 'Cardiac Risk Assessment Package', ml: 'കാർഡിയാക് റിസ്ക് അസസ്മെന്റ് പാക്കേജ്' },
    alt: {
      en: 'Poster, Anniversary Edition: a special health check-up for your heart. Test package: Fasting Blood Sugar (FBS), Fasting Lipid Profile, Lipoprotein(a) and hs-CRP, each with a line on what it checks. Special offer ₹1,299, 23 October to 15 November 2026. Free home collection. Phone 0477 2288 413, +91 91884 90413.',
      ml: 'പോസ്റ്റർ, ആനിവേഴ്സറി എഡിഷൻ: ഹൃദയസുരക്ഷയ്ക്കായി ഒരു സ്പെഷ്യൽ ഹെൽത്ത് ചെക്കപ്പ്. ടെസ്റ്റ് പാക്കേജ്: Fasting Blood Sugar (FBS), Fasting Lipid Profile, Lipoprotein(a), hs-CRP. സ്പെഷ്യൽ ഓഫർ ₹1,299, 2026 ഒക്ടോബർ 23 മുതൽ നവംബർ 15 വരെ. ഫ്രീ ഹോം കളക്ഷൻ. ഫോൺ 0477 2288 413, +91 91884 90413.',
    },
    text: {
      headline: 'ഹൃദയസുരക്ഷയ്ക്കായി ഒരു സ്പെഷ്യൽ ഹെൽത്ത് ചെക്കപ്പ്',
      body: [
        'ജനസേവന ലാബിന്റെ ആനിവേഴ്സറി സ്പെഷ്യൽ ഓഫർ',
        'Cardiac Risk Assessment Package',
        'ഭാവിയിലെ ഹൃദ്രോഗസാധ്യതകൾ വിലയിരുത്താനും ഹൃദയാരോഗ്യത്തെക്കുറിച്ച് കൂടുതൽ അറിയാനും സഹായിക്കുന്ന പ്രത്യേക പരിശോധനാ പാക്കേജ്. ആനിവേഴ്സറിയോടനുബന്ധിച്ച് ആകർഷകമായ ഓഫറിൽ!',
      ],
    },
    summaryEn:
      'A special health check-up for your heart, as the lab’s anniversary offer. The Cardiac Risk Assessment Package helps assess the risk of heart disease in future and tells you more about your heart health.',
    link: { page: 'packages', hash: 'cardio', label: { en: 'See the package', ml: 'പാക്കേജ് കാണുക' } },
  },
  {
    id: '2',
    width: 905,
    height: 1280,
    title: { en: 'Royal Package', ml: 'റോയൽ പാക്കേജ്' },
    alt: {
      en: 'Poster: Royal Package. 16 tests: complete blood count, ESR, absolute eosinophil count, glucose, lipid profile, total bilirubin, SGOT, SGPT, serum creatinine, uric acid, electrolytes, TSH, vitamin D, calcium, urine routine examination and urine albumin creatinine ratio. Special offer ₹2,000. Free home collection. Phone 0477 2288 413, +91 91884 90413.',
      ml: 'പോസ്റ്റർ: റോയൽ പാക്കേജ്. 16 ടെസ്റ്റുകൾ: Complete Blood Count, ESR, AEC, Glucose, Lipid Profile, Total Bilirubin, SGOT, SGPT, Serum Creatinine, Uric Acid, Electrolytes, TSH, Vitamin D, Calcium, Urine Routine, Urine Albumin Creatinine Ratio. സ്പെഷ്യൽ ഓഫർ ₹2,000. ഫ്രീ ഹോം കളക്ഷൻ. ഫോൺ 0477 2288 413, +91 91884 90413.',
    },
    text: {
      headline: 'ജനസേവന ലാബ് അവതരിപ്പിക്കുന്നു… പുതിയ ഹെൽത്ത് ചെക്കപ്പ് പാക്കേജ്!',
      body: ['നിങ്ങളുടെയും നിങ്ങളുടെ കുടുംബത്തിന്റെയും ആരോഗ്യസംരക്ഷണത്തിനായി ജനസേവന ലാബിന്റെ പുതിയ പാക്കേജ് ഇതാ!'],
    },
    summaryEn: 'Janasevana Lab presents a new health check-up package, for your health and your family’s.',
    link: { page: 'packages', hash: 'royal', label: { en: 'See the package', ml: 'പാക്കേജ് കാണുക' } },
  },
  {
    id: '3',
    width: 1280,
    height: 1280,
    title: { en: 'The lab comes to your home', ml: 'ലാബ് നിങ്ങളുടെ വീട്ടിൽ വരും' },
    alt: {
      en: 'Poster: The lab comes to your home. Free home service. Call 9188 490 413. Janasevana Lab, Promoting Better Diagnostic Tools, Kaichoondi Jn., Alappuzha. Phone 0477 2288 413, 9188 490 413.',
      ml: 'പോസ്റ്റർ: ലാബ് നിങ്ങളുടെ വീട്ടിൽ വരും. Free Home Service. വിളിക്കുക: 9188 490 413. ജനസേവന ലാബ്, കൈചൂണ്ടി ജം., ആലപ്പുഴ. ഫോൺ 0477 2288 413, 9188 490 413.',
    },
    link: { page: 'homeCollection', label: { en: 'How home collection works', ml: 'ഹോം കളക്ഷൻ എങ്ങനെ' } },
  },
  {
    id: '4',
    width: 1600,
    height: 1600,
    title: { en: 'Thyroid test in minutes', ml: 'തൈറോയ്ഡ് ടെസ്റ്റ് മിനിറ്റുകൾക്കകം' },
    alt: {
      en: 'Poster: Constant tiredness, weight gain, weight loss, hair fall, irregular periods or low mood can be caused by thyroid disease. Thyroid test in minutes. Do not stop thyroid medicine without your doctor’s advice. Janasevana Lab, Kaichoondi Jn., Alappuzha. Phone 0477 2288 413, 9188490413, 9633598413.',
      ml: 'പോസ്റ്റർ: വിട്ടുമാറാത്ത ക്ഷീണം, അമിതവണ്ണം, മെലിച്ചിൽ, മുടി കൊഴിച്ചിൽ, ആർത്തവ ക്രമക്കേടുകൾ, വിഷാദം: കാരണം തൈറോയ്ഡ് രോഗങ്ങൾ ആകാം. തൈറോയ്ഡ് ടെസ്റ്റ് മിനിറ്റുകൾക്കകം. ഡോക്ടറുടെ നിർദ്ദേശമില്ലാതെ തൈറോയ്ഡ് മരുന്ന് മുടക്കരുത്. ജനസേവന ലാബ്, കൈചൂണ്ടി ജം., ആലപ്പുഴ. ഫോൺ 0477 2288 413, 9188490413, 9633598413.',
    },
    link: { page: 'tests', search: 'thyroid', label: { en: 'See thyroid tests', ml: 'തൈറോയ്ഡ് ടെസ്റ്റുകൾ കാണുക' } },
  },
];
