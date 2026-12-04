/**
 * Articles by the lab's director, as printed in medical laboratory souvenirs.
 * Owner-editable. The page photos are built from assets-src/articles/ by scripts/build-articles.mjs
 * into public/articles/<id>-<n>.webp. Articles appear in this order.
 *
 * `body` is the article's own Malayalam text, typed from the printed pages word for word
 * (spellings as printed). NEEDS A CHECK against the print before launch.
 * `summaryEn` is a short English summary, for the English pages.
 */
type L = { en: string; ml: string };

export type ArticleBlock = { h: string } | { p: string } | { ol: string[] } | { ul: string[] };

export type Article = {
  id: string;
  /** The title as printed (Malayalam, with English terms as printed). */
  title: string;
  /** An English rendering of the title, for the English pages. */
  titleEn: string;
  author: L;
  /** Where it was published, when known. */
  published?: L;
  /** The printed pages, in reading order, as width × height of each photo. */
  pages: { width: number; height: number }[];
  summaryEn: string;
  body: ArticleBlock[];
};

export const articles: Article[] = [
  {
    id: 'nail-fungus',
    title: 'നഖങ്ങളിലെ ഫംഗസ് ബാധ: രോഗനിർണയത്തിൽ ലബോറട്ടറി പരിശോധനയുടെ പ്രാധാന്യം',
    titleEn: 'Fungal infection of the nails: why laboratory testing matters in diagnosis',
    author: {
      en: 'Ajmal Majeed Thoppil, Director, Janasevana Health Care Group, Alappuzha',
      ml: 'അജ്മൽ മജീദ് തോപ്പിൽ, ഡയറക്ടർ, ജനസേവന ഹെൽത്ത് കെയർ ഗ്രൂപ്പ്, ആലപ്പുഴ',
    },
    published: {
      en: 'Published in the souvenir of LABCON 2026, the conference of the Medical Laboratory Owners’ Association (MLOA)',
      ml: 'മെഡിക്കൽ ലബോററ്ററി ഓണർസ് അസോസിയേഷൻ (MLOA) “LABCON 2026” സുവനീറിൽ പ്രസിദ്ധീകരിച്ച ആർട്ടിക്കിൾ',
    },
    pages: [
      { width: 1206, height: 1600 },
      { width: 1206, height: 1600 },
      { width: 1206, height: 784 },
    ],
    summaryEn:
      'Changes in a nail’s colour, thickness or shape are often taken as only a cosmetic problem, but they can come from a fungal infection (onychomycosis) or from other conditions. The article explains the signs to watch for, what causes the infection and what raises the risk, and how a laboratory confirms it: the KOH nail test, Calcofluor White staining, and why a good sample matters most. It ends with everyday nail care and five points to remember. Not every change in a nail is a fungal infection, so a lab test is worth doing before treatment.',
    body: [
      {
        p: 'നഖങ്ങളുടെ നിറം, കട്ടി, ഘടന, ആകൃതി എന്നിവയിൽ ഉണ്ടാകുന്ന മാറ്റങ്ങൾ പലപ്പോഴും സൗന്ദര്യപരമായ പ്രശ്നമായി മാത്രമാണ് കാണപ്പെടുന്നത്. എന്നാൽ ഇത്തരം വ്യതിയാനങ്ങൾക്ക് പിന്നിൽ ഫംഗസ് ബാധ ഉൾപ്പെടെയുള്ള വിവിധ രോഗാവസ്ഥകൾ ഉണ്ടാകാം. നഖത്തെ ബാധിക്കുന്ന ഫംഗസ് അണുബാധയെ പൊതുവെ Onychomycosis എന്ന് വിളിക്കുന്നു. കൃത്യമായ രോഗനിർണയവും അനുയോജ്യമായ ചികിത്സയും ഉറപ്പാക്കുന്നതിൽ ക്ലിനിക്കൽ പരിശോധനയ്ക്കൊപ്പം ലബോറട്ടറി പരിശോധനകൾക്കും നിർണായക സ്ഥാനമുണ്ട്.',
      },
      { h: 'നഖത്തിലെ ഫംഗസ് ബാധ ശ്രദ്ധിക്കേണ്ട ലക്ഷണങ്ങൾ' },
      {
        p: 'ഫംഗസ് ബാധ സാധാരണയായി നഖത്തിന്റെ നിറത്തിലും കട്ടിയിലും ഘടനയിലുമാണ് ആദ്യം പ്രകടമാകുന്നത്. വെള്ള, മഞ്ഞ, തവിട്ട് തുടങ്ങിയ നിറവ്യത്യാസങ്ങൾ ഉണ്ടാകാം. നഖം ക്രമേണ കട്ടിയാവുകയും ദുർബലമായി പൊട്ടുകയോ പൊടിയുകയോ ചെയ്യാം. ചിലരിൽ നഖത്തിനടിയിൽ debris അടിഞ്ഞുകൂടുകയും നഖം nail bed-ൽ നിന്ന് വേർപെടുന്ന അവസ്ഥയായ onycholysis ഉണ്ടാകുകയും ചെയ്യാം.',
      },
      {
        p: 'അണുബാധ പുരോഗമിക്കുന്നതിനനുസരിച്ച് നഖത്തിന് ചുറ്റും അസ്വസ്ഥത, വേദന, വീക്കം തുടങ്ങിയവയും ഉണ്ടാകാം. ചില രോഗികളിൽ ദുർഗന്ധവും അനുഭവപ്പെടാം. എന്നാൽ നഖത്തിന്റെ നിറത്തിലോ രൂപത്തിലോ ഉണ്ടാകുന്ന എല്ലാ മാറ്റങ്ങളും ഫംഗസ് ബാധയാണെന്ന് കരുതുന്നത് ശരിയല്ല. അതിനാൽ ആവശ്യമായ സാഹചര്യങ്ങളിൽ രോഗനിർണയം ലബോറട്ടറി പരിശോധനയിലൂടെ സ്ഥിരീകരിക്കേണ്ടതുണ്ട്.',
      },
      { h: 'രോഗകാരികൾ' },
      {
        p: 'നഖത്തിലെ ഫംഗസ് ബാധയ്ക്ക് പ്രധാന കാരണമാകുന്നത് Dermatophytes വിഭാഗത്തിൽപ്പെടുന്ന ഫംഗസുകളാണ്. ഇവയിൽ Trichophyton rubrum, Trichophyton mentagrophytes എന്നിവ പ്രധാനപ്പെട്ടവയാണ്. ചില കേസുകളിൽ Candida വിഭാഗത്തിൽപ്പെട്ട yeasts ഉൾപ്പെടെയുള്ള മറ്റ് fungi-കളും നഖത്തെ ബാധിക്കാം.',
      },
      {
        p: 'ചൂടും ഈർപ്പവുമുള്ള അന്തരീക്ഷം ഫംഗസുകളുടെ വളർച്ചയ്ക്ക് അനുകൂലമാണ്. അതിനാൽ ദീർഘനേരം ഈർപ്പമുള്ള സോക്സ് ധരിക്കുന്നത്, അടഞ്ഞ ഷൂസിനുള്ളിലെ വിയർപ്പ്, പൊതുകുളിമുറികൾ തുടങ്ങിയ ഈർപ്പമുള്ള പൊതുസ്ഥലങ്ങളുമായുള്ള സമ്പർക്കം എന്നിവ അണുബാധയ്ക്കുള്ള സാധ്യത വർധിപ്പിക്കും.',
      },
      {
        p: 'നഖത്തിന് ഉണ്ടാകുന്ന ചെറിയ പരിക്കുകൾ, നഖം തെറ്റായ രീതിയിൽ മുറിക്കൽ, വ്യക്തിഗത nail-care ഉപകരണങ്ങൾ മറ്റുള്ളവരുമായി പങ്കിടൽ എന്നിവയും അണുബാധയ്ക്ക് വഴിയൊരുക്കാം.',
      },
      { h: 'KOH Nail Test — ലളിതവും പ്രയോജനകരവുമായ പരിശോധന' },
      {
        p: 'നഖത്തിൽ ഫംഗസ് ബാധ സംശയിക്കുന്ന സാഹചര്യത്തിൽ ഉപയോഗിക്കുന്ന പ്രധാന നേരിട്ടുള്ള മൈക്രോസ്കോപിക് പരിശോധനകളിലൊന്നാണ് KOH Nail Test. ബാധിച്ച നഖത്തിന്റെ ഉപരിതലത്തിൽ നിന്നോ നഖത്തിനടിയിൽ നിന്നോ അനുയോജ്യമായ ഭാഗത്ത് നിന്ന് specimen ശേഖരിച്ച് KOH preparation തയ്യാറാക്കുന്നു. നഖത്തിലെ keratin ഉൾപ്പെടെയുള്ള കോശീയ ഘടകങ്ങളെ KOH ദ്രവിപ്പിക്കുന്നതിനാൽ ഫംഗസിന്റെ ഘടനകൾ കൂടുതൽ വ്യക്തമായി നിരീക്ഷിക്കാൻ സാധിക്കും.',
      },
      {
        p: 'മൈക്രോസ്കോപ്പിക് പരിശോധനയിൽ septate hyphae, fungal elements തുടങ്ങിയ ഘടകങ്ങൾ കണ്ടെത്തുന്നത് ഫംഗസ് ബാധയിലേക്ക് സൂചന നൽകുന്നു. സാമ്പിൾ ശരിയായ രീതിയിൽ ശേഖരിക്കുന്നതും, മതിയായ അളവിൽ specimen ലഭ്യമാക്കുന്നതും, അനുയോജ്യമായ ഭാഗം തിരഞ്ഞെടുക്കുന്നതും പരിശോധനയുടെ ഗുണനിലവാരത്തെ നേരിട്ട് സ്വാധീനിക്കുന്ന ഘടകങ്ങളാണ്.',
      },
      { h: 'Calcofluor White — fungal elements കൂടുതൽ വ്യക്തമായി കാണാൻ' },
      {
        p: 'KOH preparation-നൊപ്പം ചില ലബോറട്ടറികളിൽ Calcofluor White (CFW) staining ഉപയോഗിക്കാറുണ്ട്. പ്രത്യേക fluorescence microscopy ഉപയോഗിച്ച് പരിശോധിക്കുമ്പോൾ fungal hyphae, spores തുടങ്ങിയ ഘടകങ്ങൾ കൂടുതൽ വ്യക്തമായി ദൃശ്യമാക്കാൻ ഇത് സഹായിക്കും. പ്രത്യേകിച്ച് fungal elements വളരെ കുറവായിരിക്കുന്ന specimen-കളിൽ microscopic visualization മെച്ചപ്പെടുത്തുന്നതിന് CFW പ്രയോജനകരമായേക്കാം.',
      },
      {
        p: 'എന്നിരുന്നാലും KOH അല്ലെങ്കിൽ Calcofluor White പരിശോധനയുടെ അടിസ്ഥാനത്തിൽ മാത്രം ഫംഗസിന്റെ species കൃത്യമായി നിർണയിക്കാനാവില്ല. ആവശ്യമായ സാഹചര്യങ്ങളിൽ culture, histopathology, molecular methods തുടങ്ങിയ അധിക പരിശോധനകൾ രോഗകാരിയെ കൂടുതൽ കൃത്യമായി തിരിച്ചറിയാൻ സഹായിക്കും.',
      },
      { h: 'Specimen collection — പരിശോധനയുടെ വിജയത്തിലെ ആദ്യപടി' },
      {
        p: 'നഖത്തിലെ ഫംഗസ് പരിശോധനയിൽ ശരിയായ specimen collection വളരെ പ്രധാനപ്പെട്ട ഘടകമാണ്. രോഗബാധ ഏറ്റവും കൂടുതൽ സംശയിക്കുന്ന ഭാഗത്തുനിന്നാണ് specimen ശേഖരിക്കേണ്ടത്. സാധ്യമെങ്കിൽ നഖത്തിന്റെ distal ഭാഗത്തോടൊപ്പം നഖത്തിനടിയിൽ അടിഞ്ഞുകൂടിയ debris-ൽ നിന്നുള്ള specimen-നും പ്രാധാന്യമുണ്ട്.',
      },
      {
        p: 'Specimen ശേഖരിക്കുന്നതിന് മുമ്പ് ബാധിച്ച ഭാഗം അനുയോജ്യമായ രീതിയിൽ വൃത്തിയാക്കുന്നത് contamination കുറയ്ക്കാൻ സഹായിക്കും. ആവശ്യമായ clinical history-യും lesion-ന്റെ സ്വഭാവവും പരിഗണിച്ചാണ് specimen collection നടത്തേണ്ടത്.',
      },
      {
        p: 'ശരിയായ specimen ഇല്ലെങ്കിൽ മികച്ച laboratory technique ഉപയോഗിച്ചാലും പരിശോധനയുടെ diagnostic yield കുറയാം. അതിനാൽ “Quality specimen is the foundation of quality laboratory diagnosis” എന്ന തത്വം നഖത്തിലെ fungal infection പരിശോധനയിലും പ്രസക്തമാണ്.',
      },
      { h: 'നഖപരിചരണവും പ്രതിരോധവും' },
      {
        p: 'നഖങ്ങളിൽ ഫംഗസ് ബാധ ഉണ്ടാകാനുള്ള സാധ്യത കുറയ്ക്കുന്നതിൽ വ്യക്തിഗത ശുചിത്വത്തിന് വലിയ പങ്കുണ്ട്. കൈകാലുകളിലെ നഖങ്ങൾ വൃത്തിയായും വരണ്ട നിലയിലും സൂക്ഷിക്കണം. കുളിച്ചതിന് ശേഷം പ്രത്യേകിച്ച് വിരലുകൾക്കിടയിലുള്ള ഭാഗങ്ങൾ നന്നായി ഉണക്കണം.',
      },
      {
        p: 'നഖങ്ങൾ പതിവായി പരിശോധിക്കുകയും ആവശ്യമുള്ളപ്പോൾ വെട്ടി വൃത്തിയായി സൂക്ഷിക്കുകയും ചെയ്യാം. സാധാരണയായി ആഴ്ചയിൽ ഒരിക്കൽ നഖങ്ങളുടെ നീളവും വൃത്തിയും പരിശോധിക്കുന്നത് നല്ല ശീലമാണ്. എന്നാൽ നഖം വളരെ ആഴത്തിൽ വെട്ടുകയോ ചുറ്റുമുള്ള ത്വക്കിൽ മുറിവോ രക്തസ്രാവമോ ഉണ്ടാക്കുന്ന രീതിയിൽ മുറിക്കുകയോ ചെയ്യരുത്.',
      },
      {
        p: 'നെയിൽ കട്ടർ തുടങ്ങിയ വ്യക്തിഗത ഉപകരണങ്ങൾ മറ്റുള്ളവരുമായി പങ്കിടാതിരിക്കുക. സോക്സും footwear-ഉം വൃത്തിയായി സൂക്ഷിക്കുകയും നനഞ്ഞ സോക്സ് ദീർഘനേരം ധരിക്കുന്നത് ഒഴിവാക്കുകയും വേണം.',
      },
      { h: 'ലബോറട്ടറിയുടെ പങ്ക്' },
      {
        p: 'നഖത്തിലെ ഫംഗസ് ബാധയുടെ കാര്യത്തിൽ രോഗിയിൽ പ്രകടമാകുന്ന ലക്ഷണങ്ങൾ മാത്രം അടിസ്ഥാനമാക്കി ചികിത്സ ആരംഭിക്കുന്നതിനുപകരം, ആവശ്യമായ സാഹചര്യങ്ങളിൽ ലബോറട്ടറി പരിശോധനയിലൂടെ രോഗനിർണയം സ്ഥിരീകരിക്കുന്നത് കൂടുതൽ കൃത്യമായ സമീപനമാണ്.',
      },
      {
        p: 'KOH microscopy പോലുള്ള ലളിതവും ചെലവുകുറഞ്ഞതുമായ പരിശോധനകൾ പല സാഹചര്യങ്ങളിലും fungal elements നേരിട്ട് കണ്ടെത്താൻ സഹായിക്കുന്നു. ആവശ്യമായിടത്ത് Calcofluor White പോലുള്ള സ്റ്റൈനിങ് ടെക്നിക്സ് ഉപയോഗിച്ച് microscopic visualization മെച്ചപ്പെടുത്താനും സാധിക്കും.',
      },
      {
        p: 'ഇവിടെ ലബോറട്ടറി പ്രൊഫഷണലിന്റെ ഉത്തരവാദിത്വം പരിശോധന നടത്തുന്നതിൽ മാത്രം ഒതുങ്ങുന്നില്ല. ശരിയായ സാംപിൾ സ്വീകരിക്കൽ, സാമ്പിളിന്റെ പര്യാപ്തത വിലയിരുത്തൽ, ക്വാളിറ്റി കൺട്രോൾ, മൈക്രോസ്കോപ്പിയിലെ fungal elements തിരിച്ചറിയൽ, റിപ്പോർട്ടിംഗ് എന്നിവയെല്ലാം രോഗനിർണയത്തിന്റെ ഗുണനിലവാരത്തെ നിർണയിക്കുന്ന ഘടകങ്ങളാണ്.',
      },
      { h: 'അഞ്ച് കാര്യങ്ങൾ ഓർക്കാം' },
      {
        ol: [
          'നഖത്തിന്റെ നിറം, കട്ടി, ഘടന എന്നിവയിൽ തുടർച്ചയായ മാറ്റമുണ്ടെങ്കിൽ കാരണം അന്വേഷിക്കണം.',
          'എല്ലാ നഖവ്യത്യാസങ്ങളും ഫംഗസ് ബാധയല്ല; ആവശ്യമായിടത്ത് laboratory confirmation പ്രധാനമാണ്.',
          'KOH microscopy fungal elements നേരിട്ട് കണ്ടെത്താൻ സഹായിക്കുന്ന പ്രായോഗിക പരിശോധനയാണ്.',
          'Calcofluor White fungal structures കൂടുതൽ വ്യക്തമായി കാണാൻ സഹായിക്കുന്ന fluorescent staining technique ആണ്.',
          'ശരിയായ specimen collection മുതൽ കൃത്യമായ reporting വരെ laboratory quality രോഗനിർണയത്തിൽ നിർണായകമാണ്.',
        ],
      },
      { h: 'ഉപസംഹാരം' },
      {
        p: 'നഖത്തിലെ ഫംഗസ് ബാധ സാധാരണയായി ജീവന് ഭീഷണിയാകുന്ന രോഗാവസ്ഥയല്ലെങ്കിലും, ചികിത്സ വൈകുമ്പോൾ അത് ദീർഘകാലം നിലനിൽക്കുകയും നഖത്തിന്റെ സ്വാഭാവിക ഘടനയ്ക്ക് കേടുപാടുകൾ ഉണ്ടാക്കുകയും ചെയ്യാം. അതിനാൽ നഖത്തിലെ അസാധാരണ മാറ്റങ്ങളെ അവഗണിക്കാതെ, ആവശ്യമായ സാഹചര്യങ്ങളിൽ ശരിയായ പരിശോധനയിലൂടെ രോഗകാരണം കണ്ടെത്തുന്നത് പ്രധാനമാണ്.',
      },
      {
        p: 'ക്ലിനിക്കൽ വിലയിരുത്തലിനൊപ്പം ലബോറട്ടറി പരിശോധനയുടെ കൃത്യതയും ഗുണനിലവാരവും രോഗനിർണയത്തിലും തുടർചികിത്സാ തീരുമാനങ്ങളിലും വലിയ പ്രാധാന്യമർഹിക്കുന്നു. ലളിതമായ KOH microscopy മുതൽ ആവശ്യമായ സാഹചര്യങ്ങളിലെ advanced diagnostic methods വരെ, ഓരോ ഘട്ടത്തിലും ഗുണനിലവാരമുള്ള ലബോറട്ടറി സേവനം രോഗിക്ക് മികച്ച പരിചരണം ഉറപ്പാക്കുന്നതിൽ നിർണായക പങ്ക് വഹിക്കുന്നു.',
      },
    ],
  },
  {
    id: 'needle-stick',
    title: 'Needle Stick Injury (NSI): പ്രതിരോധമാണ് ഏറ്റവും നല്ല മരുന്ന്',
    titleEn: 'Needle-stick injury (NSI): prevention is better than cure',
    author: {
      en: 'Ajmal Majeed, Director, Janasevana Lab, Alappuzha',
      ml: 'അജ്മൽ മജീദ്, ഡയറക്ടർ, ജനസേവന ലാബ്, ആലപ്പുഴ',
    },
    published: {
      en: 'Published in the MLOA souvenir Mizhivu 2023 and the MLOA LABCON ’24 souvenir',
      ml: 'MLOA സുവനീർ “മിഴിവ് 2023”-ലും MLOA Labcon’24 സുവനീറിലും പ്രസിദ്ധീകരിച്ചത്',
    },
    pages: [{ width: 1170, height: 1566 }],
    summaryEn:
      'Written for health workers. Needle-stick injuries are among the most likely injuries in health care, and most happen while recapping a used syringe. The article lists what to do first (wash the wound well with water, tell your supervisor, see the ART medical officer or a physician about post-exposure treatment, in the first 72 hours, check the patient’s viral markers with consent, check your hepatitis B antibody level, record it in the NSI register, and support the colleague it happened to) and what not to do (do not scrub the wound, squeeze or suck it, or clean it with alcohol, bleach or Betadine). Body fluids in the eye should be washed out with water or normal saline, never soap. The WHO recommends hepatitis B vaccination for all health workers. Prevention is better than cure.',
    body: [
      {
        p: 'സാധാരണയായി ആരോഗ്യ പ്രവർത്തകരിൽ സംഭവിക്കാൻ വളരെയേറെ സാധ്യതയുള്ള മുറിവുകളാണ് Needle Stick Injury (NSI). ആരോഗ്യപ്രവർത്തകർ NSI നിസാരമായി കരുതരുത്. ഏറ്റവും കൂടുതലായി NSI സംഭവിക്കുന്നത് ഉപയോഗം കഴിഞ്ഞ സിറിഞ്ച് റീ ക്യാപ് ചെയ്യുമ്പോഴാണ്.',
      },
      { h: 'NSI ഉണ്ടായാൽ ആദ്യം എന്ത് ചെയ്യണം' },
      {
        ul: [
          'മുറിവ് ഉണ്ടായ ഭാഗം വെള്ളം ഉപയോഗിച്ച് നന്നായി കഴുകുക.',
          'നിങ്ങളുടെ സ്ഥാപനത്തിലെ അധികാരികളെ അറിയിക്കുക.',
          'മുറിവ് ഉണ്ടായി 72 മണിക്കൂറിനുള്ളിൽ ART മെഡിക്കൽ ഓഫീസർ / ഫിസിഷ്യനുമായോ ബന്ധപ്പെട്ട് ആവശ്യമെങ്കിൽ Post-exposure prophylaxis (PEP) പോലുള്ള ട്രീറ്റ്മെന്റ് എടുക്കുക.',
          'രോഗിയെ കുത്തിയ സിറിഞ്ചിൽ നിന്നുമാണ് ജീവനക്കാരിൽ മുറിവ് ഉണ്ടായതെങ്കിൽ രോഗിയുടെ സമ്മതപ്രകാരം വൈറൽ മാർക്കർ പരിശോധിക്കുക.',
          'അപകടം സംഭവിച്ച ജീവനക്കാർ HBV ടൈറ്റർ പോലുള്ള ബ്ലഡ് ടെസ്റ്റുകൾ ചെയ്തു നോക്കുക. ടൈറ്റർ വാല്യൂ കുറവാണെങ്കിൽ ഒരു ഫിസിഷ്യനെ കണ്ട് വേണ്ട നിർദേശങ്ങൾ സ്വീകരിക്കുക.',
          'ആശുപത്രി, ലബോറട്ടറി തുടങ്ങിയ ആരോഗ്യ സ്ഥാപനങ്ങളിൽ NSI രജിസ്റ്റർ സൂക്ഷിക്കുകയും NSI ഉണ്ടായവരുടെ വിവരങ്ങൾ രജിസ്റ്ററിൽ രേഖപ്പെടുത്തുകയും ചെയ്യുക.',
          'NSI സംഭവിക്കുന്ന ജീവനക്കാർക്ക് ആ സ്ഥാപനത്തിലെ അധികാരികളോ മറ്റ് ജീവനക്കാരോ മാനസികമായുള്ള പിന്തുണ നൽകുക.',
        ],
      },
      { h: 'NSI സംഭവിച്ചാൽ ഇത് ചെയ്യരുത്' },
      {
        ul: [
          'മുറിവ് ഉണ്ടായ ഭാഗം സ്ക്രബ് ചെയ്യരുത്.',
          'മുറിവിൽ നിന്നും വരുന്ന രക്തം ഞെക്കി കളയുകയോ വായ കൊണ്ട് വലിച്ചെടുക്കുകയോ ചെയ്യരുത്.',
          'ആൽക്കഹോൾ, ബ്ലീച്ച്, ബെറ്റാഡിൻ പോലുള്ളവ വെച്ച് മുറിവ് ക്ലീൻ ചെയ്യരുത്.',
        ],
      },
      {
        p: 'ബ്ലഡ് അല്ലാതെ തന്നെ മറ്റുചില ബോഡി ഫ്ലൂയിഡും ആരോഗ്യ പ്രവർത്തകരിലേക്ക് എത്തിപ്പെടാൻ സാധ്യതയുണ്ട്. ഫ്ലൂയിഡ് കളക്ഷൻ സമയത്തോ, ടെസ്റ്റ് ചെയ്യുമ്പോഴോ ജീവനക്കാരുടെ കണ്ണുകളിൽ ബോഡി ഫ്ലൂയിഡ് വീണാൽ വെള്ളം, നോർമൽ സലൈനോ കൊണ്ട് കണ്ണ് കഴുകുക. സോപ്പ് പോലുള്ളവ കൊണ്ട് കണ്ണ് കഴുകാൻ പാടില്ല.',
      },
      { h: 'വാക്സിന്റെ പ്രസക്തി' },
      {
        p: 'ഹെപ്പറ്റൈറ്റീസ് ബി വൈറസുമായി (HBV) ബന്ധപ്പെട്ട കരൾ രോഗങ്ങളുടെ സംഭവങ്ങൾ ലോകമെമ്പാടുമുള്ള പൊതുജനാരോഗ്യ പ്രശ്നമാണ്. ആരോഗ്യ മേഖലയിൽ ജോലിചെയ്യുന്നവർക്ക് ചെറിയതോതിലുള്ള മുറിവുകളിലൂടെയും ആക്സ്മികമായ സൂചി മുറിവുകളിലൂടെയും HBV അണുബാധ ഉണ്ടാകാനുള്ള സാധ്യത കൂടുതലാണ്. ശരിയായ ഡോസിലൂടെയുള്ള വാക്സിനേഷൻ HBV അണുബാധ തടയാൻ കഴിയുന്നതിനാൽ ആരോഗ്യ പ്രവർത്തകർ ഹെപ്പറ്റൈറ്റീസ് ബിക്കെതിരെ വാക്സിനേഷൻ നൽകണമെന്ന് WHO ശുപാർശ ചെയ്യുന്നു.',
      },
      {
        p: 'ആരോഗ്യ സ്ഥാപനങ്ങളിലെ ജീവനക്കാർക്ക് ഇത്തരത്തിലുള്ള അപകടങ്ങൾ സംഭവിച്ചേക്കാം. കഴിവതും ഇതുപോലുള്ള അപകടങ്ങൾ ഉണ്ടാകാതിരിക്കാൻ ആരോഗ്യ സ്ഥാപങ്ങളിൽ നിന്നും ജീവനക്കാർക്ക് NSI ട്രെയിനിങ്ങിലൂടെയും മറ്റും NSI അപകടങ്ങൾ ഉണ്ടാകാതിരിക്കാൻ ബോധവാന്മാരാക്കുക. പ്രതിരോധമാണ് ഏറ്റവും നല്ല മരുന്ന്.',
      },
    ],
  },
  {
    id: 'vitamin-d',
    title: 'വൈറ്റമിൻ-ഡി എന്ന മാന്ത്രികൻ',
    titleEn: 'Vitamin D, the magician',
    // Byline as printed: written while the author was at DiaCare Lab, Mannancheri.
    // Where it was published is not yet confirmed, so no `published` line.
    author: {
      en: 'Ajmal Majeed Thoppil, DiaCare Lab, Mannancheri',
      ml: 'അജ്മൽ മജീദ് തോപ്പിൽ, ഡയാകെയർ ലാബ്, മണ്ണഞ്ചേരി',
    },
    pages: [{ width: 964, height: 1280 }],
    summaryEn:
      'Vitamin D keeps the calcium and phosphorus in the blood at normal levels, which keeps bones healthy. Experts link a shortage to the way we live, and about 60% of Indians are short of it. A healthy person’s level should be above 35 ng/ml, but in the author’s experience at the lab, 80% of the people tested are below 20 ng/ml. Body ache, knee pain, tiredness, hair fall, poor sleep, forgetfulness, tension and poor attention in children are signs to get it checked. Low vitamin D is linked with low mood, and in pregnancy with harm to the baby. Experts say it helps protect against chest infections, heart disease and stroke, and lowers the risk of diabetes. Too little sunlight or a poor diet can leave you short. If a test shows your level is low, take a supplement as your doctor advises.',
    body: [
      {
        p: 'രക്തത്തിലെ കാൽസ്യം, ഫോസ്ഫറസ് എന്നിവയുടെ അളവ് സാധാരണ നിലയിൽ നിലനിറുത്തുക എന്നതാണ് വൈറ്റമിൻ-ഡിയുടെ ജോലി. ഇത് നമ്മുടെ ശരീരത്തിലെ അസ്ഥികളെ ആരോഗ്യകരമായി നിലനിറുത്താൻ സഹായിക്കുന്നു. നമ്മുടെ ജീവിത രീതിയാണ് വിറ്റാമിൻ-ഡിയുടെ കുറവിന് കാരണമായി വിദഗ്ധർ ചൂണ്ടിക്കാട്ടുന്നത്. ഇന്ത്യക്കാരിൽ 60% പേരും വിറ്റാമിൻ-ഡിയുടെ കുറവ് അനുഭവിക്കുന്നുണ്ട്. വിറ്റാമിൻ-ഡിയുടെ അളവ് സാധാരണ ആരോഗ്യമുള്ള ഒരാളിൽ 35ng/ml ന് മുകളിൽ നിൽക്കണം. എന്റെ ലാബ് എക്സ്പീരിയൻസിൽ പരിശോധിക്കാൻ വരുന്ന 80 ശതമാനം ആളുകളിലും അത് 20ng /ml നും താഴെയാണ്. നിങ്ങളുടെ രക്ത പരിശോധനയ്ക്ക് ശേഷം വിറ്റാമിൻ ഡി യുടെ അളവ് കുറവാണെങ്കിൽ ഡോക്ടറുടെ നിർദ്ദേശപ്രകാരം വിറ്റാമിൻ സപ്ലിമെന്റ് കഴിക്കുക.',
      },
      {
        p: 'ശരീര വേദന, മുട്ട് വേദന, അമിത ക്ഷീണം, മുടി കൊഴിച്ചിൽ, രാത്രി ഉറക്കക്കുറവ്, മറവി, ടെൻഷൻ, കുട്ടികളിൽ കാണുന്ന ശ്രദ്ധ കുറവ് ഇത്തരത്തിലുള്ള ലക്ഷണങ്ങൾ കണ്ടാൽ വിറ്റാമിൻ-ഡി പരിശോധിക്കുക.',
      },
      {
        p: 'വിറ്റാമിൻ-ഡി ഒരു വ്യക്തിയുടെ മാനസിക നിലയെ ബാധിക്കുന്നു. ശരീരത്തിലെ വൈറ്റമിൻ-ഡി കുറയുന്നതിന്റെ പ്രധാന പാർശ്വഫലങ്ങളിലൊന്നാണ് വിഷാദം.',
      },
      {
        p: 'ഗർഭാവസ്ഥയിൽ അമ്മമാരിൽ വിറ്റാമിൻ-ഡി യുടെ അഭാവമുണ്ടായാൽ കുഞ്ഞുങ്ങളിൽ ജനിതക തകരാറുകൾ വരെ സംഭവിക്കാമെന്ന് പഠനം കാണിക്കുന്നുണ്ട്.',
      },
      {
        p: 'വിറ്റാമിൻ-ഡി ; ശ്വാസകോശ സംബന്ധമായ അണുബാധകൾ, ഹൃദ്രോഗം, സ്ട്രോക്ക് എന്നിവയിൽ നിന്നും സംരക്ഷിക്കുന്നു. കൂടാതെ പ്രമേഹ സാധ്യത കുറയ്ക്കുന്നതായും വിദഗ്ധർ പറയുന്നു.',
      },
      { p: 'ഈ കാലഘട്ടത്തിൽ എല്ലാവരും ചെയ്തിരിക്കേണ്ട ഒരു ബ്ലഡ് ടെസ്റ്റാണ് വിറ്റാമിൻ-ഡി.' },
      {
        p: 'സൂര്യപ്രകാശത്തിന്റെ അഭാവം മൂലമോ അല്ലെങ്കിൽ മോശം ഭക്ഷണക്രമം മൂലമോ ശരീരത്തിൽ ആവശ്യത്തിന് വിറ്റാമിൻ-ഡി ലഭിക്കുന്നില്ലെങ്കിൽ, നിങ്ങൾക്ക് വിറ്റാമിൻ-ഡിയുടെ കുറവ് ഉണ്ടാകുന്നു.',
      },
    ],
  },
];
