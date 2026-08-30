export type Lang = "en" | "ta" | "hi" | "te" | "ml";

export const LANG_LABELS: Record<Lang, string> = {
  en: "English",
  ta: "தமிழ்",
  hi: "हिन्दी",
  te: "తెలుగు",
  ml: "മലയാളം",
};

interface T {
  siteTitle: string;
  heroTitle: string;
  heroLine2: string;
  heroSubtitle: string;
  scrollToMap: string;
  mapSectionTitle: string;
  openGoogleMaps: string;
  openAppleMaps: string;
  spotsListTitle: string;
  footerTagline: string;
  footerNote: string;
  viewOnMap: string;
}

export const translations: Record<Lang, T> = {
  en: {
    siteTitle: "Chennai Calimap",
    heroTitle: "PARKS WITH PULLUP BARS & MORe",
    heroLine2: "CUrated with love for calisthenics",
    heroSubtitle: "Chennai's free outdoor calisthenics spots, mapped.",
    scrollToMap: "Explore the map",
    mapSectionTitle: "Training Spots",
    openGoogleMaps: "Open in Google Maps",
    openAppleMaps: "Open in Apple Maps",
    spotsListTitle: "All Spots",
    footerTagline: "Train outside. Train free.",
    footerNote:
      "Spot data is crowd-sourced and approximate. Coordinates may vary.",
    viewOnMap: "View on map",
  },
  ta: {
    siteTitle: "சென்னை கேலிமேப்",
    heroTitle: "உங்கள்",
    heroLine2: "பயிற்சி மைதானம்",
    heroSubtitle: "சென்னையின் இலவச வெளிப்புற பயிற்சி இடங்கள், வரைபடத்தில்.",
    scrollToMap: "வரைபடம் காண்க",
    mapSectionTitle: "பயிற்சி இடங்கள்",
    openGoogleMaps: "Google Maps-ல் திற",
    openAppleMaps: "Apple Maps-ல் திற",
    spotsListTitle: "அனைத்து இடங்கள்",
    footerTagline: "வெளியில் பயிற்சி. இலவசமாக பயிற்சி.",
    footerNote: "தகவல்கள் தோராயமானவை. ஆள்கூறுகள் மாறுபடலாம்.",
    viewOnMap: "வரைபடத்தில் காண்க",
  },
  hi: {
    siteTitle: "चेन्नई कैलिमैप",
    heroTitle: "अपना",
    heroLine2: "प्रशिक्षण मैदान",
    heroSubtitle: "चेन्नई के मुफ्त आउटडोर पार्क और ओपन जिम, नक्शे पर।",
    scrollToMap: "नक्शा देखें",
    mapSectionTitle: "प्रशिक्षण स्थान",
    openGoogleMaps: "Google Maps में खोलें",
    openAppleMaps: "Apple Maps में खोलें",
    spotsListTitle: "सभी स्थान",
    footerTagline: "बाहर प्रशिक्षण। मुफ्त प्रशिक्षण।",
    footerNote: "डेटा अनुमानित है। निर्देशांक भिन्न हो सकते हैं।",
    viewOnMap: "नक्शे पर देखें",
  },
  te: {
    siteTitle: "చెన్నై కేలిమ్యాప్",
    heroTitle: "మీ",
    heroLine2: "శిక్షణా మైదానం",
    heroSubtitle: "చెన్నైలోని ఉచిత ఆరుబయలు పార్కులు, మ్యాప్‌లో.",
    scrollToMap: "మ్యాప్ చూడండి",
    mapSectionTitle: "శిక్షణా స్థలాలు",
    openGoogleMaps: "Google Maps లో తెరవండి",
    openAppleMaps: "Apple Maps లో తెరవండి",
    spotsListTitle: "అన్ని స్థలాలు",
    footerTagline: "బయట శిక్షణ. ఉచిత శిక్షణ.",
    footerNote: "డేటా సుమారుగా ఉంటుంది. కోఆర్డినేట్లు మారవచ్చు.",
    viewOnMap: "మ్యాప్‌లో చూడండి",
  },
  ml: {
    siteTitle: "ചെന്നൈ കേലിമാപ്",
    heroTitle: "നിങ്ങളുടെ",
    heroLine2: "പരിശീലന മൈതാനം",
    heroSubtitle: "ചെന്നൈയിലെ സൗജന്യ ഔട്ട്ഡോർ പരിശീലന ഇടങ്ങൾ, ഭൂപടത്തിൽ.",
    scrollToMap: "ഭൂപടം കാണുക",
    mapSectionTitle: "പരിശീലന ഇടങ്ങൾ",
    openGoogleMaps: "Google Maps-ൽ തുറക്കുക",
    openAppleMaps: "Apple Maps-ൽ തുറക്കുക",
    spotsListTitle: "എല്ലാ ഇടങ്ങളും",
    footerTagline: "പുറത്ത് പരിശീലനം. സൗജന്യ പരിശീലനം.",
    footerNote: "ഡേറ്റ ഏകദേശ കണക്കാണ്. കോഓർഡിനേറ്റ് വ്യത്യാസപ്പെടാം.",
    viewOnMap: "ഭൂപടത്തിൽ കാണുക",
  },
};
