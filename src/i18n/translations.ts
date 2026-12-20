import type {
  BaliRegion,
  BaliSpot,
  EmergencyCategory,
  EmergencyContact,
  SpotCategory,
} from '../types/bali';
import type { AppLanguage } from './types';

export interface UiTranslationSchema {
  brand: {
    name: string;
    pageTitle: string;
    footerTagline: string;
    syncedWithGoogle: string;
    signInToSync: string;
    emergency112: string;
  };
  nav: {
    mainAria: string;
    mobileAria: string;
    explore: string;
    translator: string;
    itinerary: string;
    myTrip: string;
    visited: string;
    emergency: string;
    memberPanel: string;
    favorites: string;
    visitedSub: string;
    emergencySub: string;
    swipeHint: string;
    signIn: string;
    signingIn: string;
    signingOut: string;
    signOutPrefix: string;
    accountFallback: string;
  };
  common: {
    close: string;
    cancel: string;
    save: string;
    saved: string;
    favorite: string;
    favorited: string;
    all: string;
    copy: string;
    copied: string;
    listen: string;
    speaking: string;
    map: string;
    hoursShort: string;
    hoursExplore: string;
    retry: string;
    syncing: string;
    quotaBannerPre: string;
    quotaBannerLink: string;
    authPopupBlocked: string;
    authNetworkError: string;
    authGenericError: string;
    syncQuotaError: string;
    syncPermissionError: string;
    syncGenericError: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    ctaExplore: string;
    ctaItinerary: string;
    ctaEmergency: string;
    statSpots: string;
    statRegions: string;
    statCategories: string;
    imageAlt: string;
    imageCaption: string;
    addCustomSpot: string;
  };
  commandDeck: {
    ariaLabel: string;
    quickTranslatorTitle: string;
    indonesian: string;
    balinese: string;
    quickPlaceholder: string;
    quickInputAria: string;
    translateBtn: string;
    quickSamples: string[];
    translatorFooterHint: string;
    openFullTranslator: string;
    currencyTitle: string;
    idrLabel: string;
    equivalentLabel: string;
    targetCurrencyAria: string;
    swapDirectionAria: string;
    currencyNames: Record<'EUR' | 'USD' | 'TRY' | 'GBP' | 'AUD', string>;
    benchmarks: Array<{ idr: number; label: string }>;
    periodMorning: string;
    periodMidday: string;
    periodGolden: string;
    periodEvening: string;
    periodFallback: string;
    rotatingIslandNotes: string[];
    nextIslandNoteAria: string;
    tripTitle: string;
    visitedRatioSuffix: string;
    regionsProgress: (visitedRegions: number, daysCount: number) => string;
    day1Prefix: string;
    dayNumberLabel: (dayNum: number) => string;
    dayStopsCount: (count: number) => string;
    prevDayAria: string;
    nextDayAria: string;
    emptyDayStopsHint: string;
    noPlannedDay: string;
    emptyStopsHint: string;
    visitedJournalBtn: string;
    openPlannerBtn: string;
    translateError: string;
    speakNormal: string;
    speakSlow: string;
    speakingNow: string;
    pronunciationGuideTitle: (targetLabel: string) => string;
    tipSectionTitle: string;
  };
  weather: {
    title: string;
    zonesAria: string;
    refreshAria: string;
    unavailableTitle: string;
    feelsLike: string;
    sunset: string;
    waveHeight: string;
    swellPeriod: string;
    wind: string;
    seaTempHumidity: string;
    humidity: string;
    rainNow: string;
    sunrise: string;
    cachedNoticePrefix: string;
    defaultAdvisory: string;
    exploreRegionSuffix: string;
    secShort: string;
    kmhShort: string;
    fetchError: string;
  };
  surprise: {
    kicker: string;
    heading: string;
    subtitle: (count: number) => string;
    shuffleBtn: string;
    prevAria: string;
    nextAria: string;
    dragHint: string;
    moodAll: (count: number) => string;
    moodTemples: string;
    moodDining: string;
    moodBeaches: string;
    moodNature: string;
    moodHidden: string;
    physicalScale: string;
    admissionTime: string;
    openDetail: string;
    addToItinerary: string;
    addedToDay: (dayTitle: string) => string;
    nextSpotBtn: string;
    slideOf: (current: number, total: number) => string;
  };
  explore: {
    filtersAria: string;
    searchPlaceholder: string;
    searchAria: string;
    unvisitedOnly: string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    visitedCountSuffix: string;
    transportLabel: string;
    regionSpotlight: string;
    visitedBadge: string;
    markVisited: string;
    markShort: string;
    inspectSpot: string;
    inspectShort: string;
    modalTitle: string;
    modalCloseAria: string;
    fieldName: string;
    fieldNamePlaceholder: string;
    fieldRegion: string;
    fieldCategory: string;
    fieldAddress: string;
    fieldAddressPlaceholder: string;
    fieldHours: string;
    fieldNote: string;
    fieldNotePlaceholder: string;
    submitSpot: string;
    customShortFallback: (region: string) => string;
    customDescFallback: (region: string) => string;
    customBestTime: string;
    customEtiquette: string;
    customPhraseMeaning: (name: string) => string;
    openRegionBtn: string;
    closeRegionBtn: string;
    regionSpotsCount: (count: number) => string;
    scrollRegionsLeftAria: string;
    scrollRegionsRightAria: string;
    regionDirectoryTitle: string;
    regionDirectoryHint: string;
    hubTitle: string;
    hubSubtitle: string;
    tabRegions: string;
    tabCategories: string;
    allBaliLabel: string;
    allBaliSub: string;
    activeRegionPrefix: string;
    activeCategoryPrefix: string;
    showingCount: (count: number) => string;
    narrowByCategory: string;
    narrowByRegion: string;
    backToHub: string;
    quickBarAria: string;
    clearOneAria: (label: string) => string;
  };
  spotDetail: {
    backToAll: string;
    viewOnGoogleMaps: string;
    markedVisited: string;
    markVisited: string;
    addToDayLabel: string;
    dayPrefix: (n: number) => string;
    addedToDay: (dayTitle: string) => string;
    openingHours: string;
    admissionBudget: string;
    bestTime: string;
    dressCode: string;
    historyKicker: string;
    historyHeading: string;
    highlightsHeading: string;
    etiquetteTitle: string;
    usefulPhraseTitle: string;
    listenIndonesian: string;
    physicalKicker: string;
    physicalHeading: string;
    eraLabel: string;
    physicalStructureLabel: string;
    scaleElevationLabel: string;
    architectureGeologyLabel: string;
    accessDifficultyLabel: string;
    coordinatesLabel: string;
    nearbyDiningKicker: string;
    nearbyDiningHeading: string;
    nearbySpotsKicker: string;
    nearbySpotsHeading: string;
    mapKicker: string;
    mapHeading: string;
    mapSubtitle: string;
    mapFallbackText: string;
    openSpotPage: string;
    mapViewRoad: string;
    mapViewSatellite: string;
    expandMap: string;
    collapseMap: string;
    pinnedLiveLabel: string;
    focusOnMainSpot: string;
  };
  studio: {
    kickerPrefix: string;
    heading: string;
    subtitle: string;
    tabTextVideo: string;
    tabImageVideo: string;
    tabMusic: string;
    tabSvg: string;
    scenePromptLabel: string;
    aspectRatio: string;
    landscape: string;
    portrait: string;
    generatingVideo: string;
    generateVideoBtn: string;
    downloadVideo: string;
    videoWaiting: string;
    videoPlaceholder: (name: string) => string;
    uploadPhotoLabel: string;
    chooseAnotherPhoto: string;
    selectPhotoTitle: string;
    selectPhotoHint: string;
    motionPromptLabel: string;
    animatingPhoto: string;
    animatePhotoBtn: string;
    downloadAnimation: string;
    imgVideoWaiting: string;
    imgVideoPlaceholder: string;
    musicPromptLabel: string;
    trackLength: string;
    clip30s: string;
    fullTrack: string;
    composingMusic: string;
    composeMusicBtn: string;
    composedBadge: string;
    soundtrackSuffix: string;
    downloadBtn: string;
    lyricsHeading: string;
    musicWaiting: string;
    musicPlaceholder: string;
    svgPromptAria: string;
    generatingLayers: string;
    generatePostcardBtn: string;
    layersSummary: (layers: number, texts: number) => string;
    downloadSvgBtn: string;
    svgWaiting: string;
    svgPlaceholder: string;
    layerManagerTitle: string;
    layerManagerEmpty: string;
    liveTextEditing: string;
    invalidImageFormat: string;
    imageTooLarge: string;
    videoError: string;
    imgVideoError: string;
    musicError: string;
    svgError: string;
  };
  translator: {
    kicker: string;
    heading: string;
    subtitle: string;
    toneLabel: string;
    tonePolite: string;
    toneCasual: string;
    toneFormal: string;
    liveMode: string;
    swapAria: string;
    sourceLabel: string;
    targetLabel: string;
    inputPlaceholder: string;
    clearAria: string;
    translateNow: string;
    translating: string;
    charsCount: (n: number) => string;
    quickPromptsTitle: string;
    quickPrompts: Array<{ label: string; text: string }>;
    resultPlaceholder: string;
    phoneticLabel: string;
    literalLabel: string;
    localAltLabel: string;
    culturalTipLabel: string;
    showLargeCard: string;
    savePhrase: string;
    savedPhrasesHeading: string;
    savedPhrasesSubtitle: string;
    noSavedTitle: string;
    noSavedSubtitle: string;
    deleteSavedAria: string;
    largeCardAria: string;
    closeLargeCardAria: string;
    playPronunciation: string;
    errorFallback: string;
  };
  itinerary: {
    kicker: string;
    heading: string;
    subtitle: string;
    addDayBtn: string;
    poolTitle: string;
    poolSubtitle: string;
    poolSaved: string;
    poolAll: string;
    noSavedTitle: string;
    noSavedSubtitle: string;
    showAllSpotsBtn: string;
    plannedTimes: (n: number) => string;
    addToDayPlaceholder: string;
    dayTitlePrefix: (n: number) => string;
    newDayTitle: (n: number) => string;
    emptyDaysTitle: string;
    emptyDaysSubtitle: string;
    createDay1Btn: string;
    stopsCount: (n: number) => string;
    routeOnMaps: string;
    deleteDayAria: (n: number) => string;
    dropHereActive: string;
    dropHereIdle: string;
    notePlaceholder: string;
    moveUpAria: string;
    moveDownAria: string;
    removeStopAria: string;
  };
  visited: {
    kicker: string;
    heading: string;
    subtitle: string;
    tabVisited: string;
    tabRemaining: string;
    completedSpots: string;
    exploredRegions: string;
    islandProgress: string;
    emptyTitle: string;
    emptySubtitle: string;
    browseRemainingBtn: string;
    visitDateLabel: string;
    ratingLabel: string;
    personalNotesLabel: string;
    notesPlaceholder: string;
    removeVisit: string;
    allVisitedTitle: string;
    allVisitedSubtitle: string;
    markVisited: string;
  };
  emergency: {
    kicker: string;
    heading: string;
    subtitle: string;
    call112Btn: string;
    contactsHeading: string;
    contactsSubtitle: string;
    regionPrefix: string;
    callBtn: string;
    phrasebookHeading: string;
    phrasebookSubtitle: string;
    searchPlaceholder: string;
    searchAria: string;
    noPhraseMatch: string;
    showAllPhrasesBtn: string;
    urgentTag: string;
    balineseLabel: string;
    showCardBtn: string;
    flashcardAria: string;
    closeFlashcardAria: string;
    playPronunciation: string;
  };
  chat: {
    title: string;
    subtitleDefault: string;
    contextPrefix: string;
    welcome: string;
    resetDefault: string;
    resetWithSpot: (name: string) => string;
    responseModeLabel: string;
    modes: Array<{ id: 'fast' | 'balanced' | 'local'; label: string; hint: string }>;
    typing: string;
    quickQuestionsLabel: string;
    defaultPrompts: string[];
    spotPrompts: (spotName: string, regionLabel: string) => string[];
    inputPlaceholder: string;
    inputAria: string;
    sendAria: string;
    resetAria: string;
    closeAria: string;
    openAria: string;
    closeLabel: string;
    launcherLabel: string;
    unreachableError: string;
    sourceAiLabel: string;
    sourceLocalLabel: string;
    aiNoticePrefix: string;
    retryLiveAi: string;
    openSpotHint: string;
    recommendedPlacesLabel: string;
  };
  errorBoundary: {
    title: string;
    subtitle: string;
    reloadBtn: string;
    fallbackError: string;
  };
  authModal: {
    kicker: string;
    loginTitle: string;
    registerTitle: string;
    resetTitle: string;
    loginSubtitle: string;
    registerSubtitle: string;
    resetSubtitle: string;
    tabLogin: string;
    tabRegister: string;
    nameLabel: string;
    nameOptional: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    passwordHint: string;
    rememberMe: string;
    submitLogin: string;
    submitRegister: string;
    submitReset: string;
    submitting: string;
    forgotPasswordBtn: string;
    backToLoginBtn: string;
    resetSuccess: string;
    cloudPromise: string;
    showPasswordAria: string;
    hidePasswordAria: string;
    providerDisabledTitle: string;
    providerDisabledBody: string;
    providerDisabledLink: string;
    errInvalidEmail: string;
    errWeakPassword: string;
    errEmailInUse: string;
    errInvalidCredentials: string;
    errTooManyRequests: string;
    errGeneric: string;
    switchToRegisterHint: string;
  };
  memberPanel: {
    kicker: string;
    guestBannerTitle: string;
    guestBannerBody: string;
    guestLoginBtn: string;
    guestRegisterBtn: string;
    cloudActiveBadge: string;
    memberSince: (date: string) => string;
    signOutBtn: string;
    statFavorites: string;
    statVisited: string;
    statItineraryDays: string;
    statSavedItems: string;
    statExpenses: string;
    statStopsSub: (stops: number) => string;
    statExplorePctSub: (pct: number) => string;
    statSavedSub: (translations: number, custom: number) => string;
    tabFavorites: string;
    tabExpenses: string;
    tabOverview: string;
    tabProfile: string;
    favoritesTitle: string;
    favoritesSubtitle: string;
    favoritesSearchPlaceholder: string;
    favoritesEmptyTitle: string;
    favoritesEmptyBody: string;
    favoritesExploreBtn: string;
    favoritesQuickPickTitle: string;
    removeFavorite: string;
    addToDaySelect: string;
    addedToDayToast: (dayTitle: string) => string;
    overviewResumeTitle: string;
    overviewResumeSubtitle: string;
    overviewItineraryTitle: string;
    overviewOpenItinerary: string;
    overviewRegionsTitle: string;
    overviewRegionCounts: (favs: number, visited: number, total: number) => string;
    overviewSavedPhrasesTitle: string;
    overviewOpenTranslator: string;
    overviewCustomSpotsTitle: string;
    overviewNoCustomSpots: string;
    overviewNoPhrases: string;
    profileTitle: string;
    profileSubtitle: string;
    displayNameLabel: string;
    travelBioLabel: string;
    travelBioPlaceholder: string;
    preferredRegionLabel: string;
    preferredRegionNone: string;
    tripStartLabel: string;
    tripEndLabel: string;
    saveProfileBtn: string;
    savingProfileBtn: string;
    profileSavedToast: string;
    securitySectionTitle: string;
    accountEmailLabel: string;
    sendResetBtn: string;
    resetSentToast: string;
    changePasswordTitle: string;
    currentPasswordLabel: string;
    newPasswordLabel: string;
    changePasswordBtn: string;
    changingPasswordBtn: string;
    passwordChangedToast: string;
    wrongCurrentPasswordErr: string;
    exportBackupBtn: string;
    exportBackupHint: string;
  };
  expenseCalc: {
    title: string;
    subtitle: string;
    refreshRates: string;
    rateLiveLabel: string;
    rateRefLabel: string;
    allCountriesBtn: string;
    addCountryBtn: string;
    countryNamePlaceholder: string;
    createCountryBtn: string;
    addExpenseHeading: (country: string) => string;
    amountLabel: string;
    currencyLabel: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    dateLabel: string;
    addBtn: string;
    errInvalidAmount: string;
    autoConvertPreview: string;
    autoConvertHint: string;
    chartTitle: string;
    totalLabel: string;
    perPersonLabel: (people: number) => string;
    splitLabel: string;
    insightLine: (dailyEur: string, topCategory: string, topPct: number) => string;
    budgetGoalLabel: string;
    overBudgetLabel: (overBy: string) => string;
    categoryBreakdownTitle: string;
    clearFilterBtn: string;
    tableTitle: string;
    exportCsvBtn: string;
    emptyTitle: string;
    emptyBody: string;
    colItem: string;
    colIdr: string;
    deleteAria: string;
    summaryCountriesTitle: string;
    summaryCountriesEmpty: string;
    openCalculatorBtn: string;
    countryCountLabel: (count: number) => string;
    entriesUnit: string;
    inspectCountryBtn: string;
    categories: {
      food: string;
      transport: string;
      accommodation: string;
      transfer: string;
      tour: string;
    };
  };
}

export const UI_TRANSLATIONS: Record<AppLanguage, UiTranslationSchema> = {
  en: {
    brand: {
      name: 'For Melly',
      pageTitle: 'For Melly — Bali Travel Companion',
      footerTagline: 'Bali, Indonesia Travel Guide',
      syncedWithGoogle: 'Synced with your member account',
      signInToSync: 'Sign in with email to sync across devices',
      emergency112: 'Emergency 112',
    },
    nav: {
      mainAria: 'Main navigation',
      mobileAria: 'Mobile navigation',
      explore: 'Explore',
      translator: 'Translator',
      itinerary: 'Itinerary',
      myTrip: 'My Trip',
      visited: 'Visited',
      emergency: 'Emergency',
      memberPanel: 'Member Panel',
      favorites: 'Favorites',
      visitedSub: 'Journal & ratings',
      emergencySub: 'Offline 112 & hospitals',
      swipeHint: 'Slide or tap to switch',
      signIn: 'Sign In',
      signingIn: 'Signing in...',
      signingOut: 'Signing out...',
      signOutPrefix: 'Sign Out',
      accountFallback: 'Member',
    },
    common: {
      close: 'Close',
      cancel: 'Cancel',
      save: 'Save',
      saved: 'Saved',
      favorite: 'Favorite',
      favorited: 'Favorited',
      all: 'All',
      copy: 'Copy',
      copied: 'Copied',
      listen: 'Listen',
      speaking: 'Playing...',
      map: 'Map',
      hoursShort: 'h',
      hoursExplore: 'h visit',
      retry: 'Try Again',
      syncing: 'Syncing your Bali travel data...',
      quotaBannerPre: 'Google Maps API quota exceeded. To connect your own Google Cloud project, view the ',
      quotaBannerLink: 'Google Maps AI Studio guide',
      authPopupBlocked: 'Please allow authentication to complete and try again.',
      authNetworkError: 'Could not reach the account service. Please check your connection and try again.',
      authGenericError: 'Could not complete sign in.',
      syncQuotaError: 'Daily free cloud quota reached. Local offline saving continues automatically; cloud quota resets daily.',
      syncPermissionError: 'Could not verify cloud sync permissions. Please sign out and sign in again.',
      syncGenericError: 'Could not sync with cloud storage.',
    },
    hero: {
      kicker: 'For Melly · Curated Bali Travel Guide & Companion',
      headline: 'Explore every corner of Bali, from Uluwatu cliffs to West Bali',
      subtitle: 'Sacred temples, acclaimed restaurants, unspoiled beaches, jungle waterfalls, and hidden villages across 9 Bali regions—each with its own archival history, physical specs, live Google Map, and creative studio.',
      ctaExplore: 'Explore Regions',
      ctaItinerary: 'Build Day Itinerary',
      ctaEmergency: 'Offline Emergency Guide',
      statSpots: 'Bali Spots',
      statRegions: 'Region Chapters',
      statCategories: 'Curated Categories',
      imageAlt: 'Carved Balinese stone temple pavilion illuminated by warm amber lanterns in misty twilight jungle',
      imageCaption: 'Evening glow across the Island of the Gods',
      addCustomSpot: 'Add Custom Spot',
    },
    commandDeck: {
      ariaLabel: 'Bali travel command deck',
      quickTranslatorTitle: 'Quick Bali Translator',
      indonesian: 'Indonesian',
      balinese: 'Balinese',
      quickPlaceholder: 'e.g. How much is Uluwatu Temple entry?',
      quickInputAria: 'Phrase to translate quickly',
      translateBtn: 'Translate',
      quickSamples: ['Not spicy please', 'Where is the surf beach?', 'Thank you very much'],
      translatorFooterHint: 'Detailed translation & saved phrases',
      openFullTranslator: 'Full Translator',
      currencyTitle: 'IDR Converter & Bali Clock',
      idrLabel: 'Indonesian Rupiah (IDR)',
      equivalentLabel: 'Equivalent',
      targetCurrencyAria: 'Select currency',
      swapDirectionAria: 'Swap conversion direction',
      currencyNames: {
        EUR: 'Euro',
        USD: 'US Dollar',
        TRY: 'Turkish Lira',
        GBP: 'British Pound',
        AUD: 'Australian Dollar',
      },
      benchmarks: [
        { idr: 50000, label: '50k · Warung meal' },
        { idr: 150000, label: '150k · Day scooter' },
        { idr: 650000, label: '650k · Private driver' },
      ],
      periodMorning: 'Golden morning hours · ideal for rice terraces & waterfalls',
      periodMidday: 'Midday sun · ideal for beach clubs & shaded cafes',
      periodGolden: 'Golden hour window · cliffside sunset around 18:15 WITA',
      periodEvening: 'Island evening · time for local warungs & night markets',
      periodFallback: 'Sunset window ~18:15 WITA',
      rotatingIslandNotes: [
        'Uluwatu cliffs · Kecak Fire Dance begins just before sunset (~18:00 WITA)',
        'Morning ritual · watch your step around fresh Canang Sari flower offerings',
        'Jimbaran Bay · barefoot grilled seafood dinners right on the sand at dusk',
        'Smart timing · leave by 07:30 for Tegallalang & waterfalls to beat traffic',
        'Cash tip · keep 50k & 100k IDR bills handy for temples and local warungs',
        'Gianyar & Sanur · night markets serve fresh Nasi Campur & sate lilit',
        'Canggu & Seminyak · Grab or Gojek bike rides breeze past sunset traffic',
        'Sanur Harbor · morning fast boats to Nusa Penida sail between 07:30–08:30',
        'Temple etiquette · wear a sarong & waist sash when entering sacred Puras',
        'Reef care · choose mineral reef-safe sunscreen for Penida & east coast bays',
        'Coffee break · try rich Balinese Kopi Tubruk with local mangosteen or salak',
      ],
      nextIslandNoteAria: 'Show next Bali tip',
      tripTitle: 'Your Bali Journey',
      visitedRatioSuffix: 'visited',
      regionsProgress: (r, d) => `${r} of 9 regions explored · ${d} days planned`,
      day1Prefix: 'Day 1 · ',
      dayNumberLabel: (n) => `Day ${n}`,
      dayStopsCount: (n) => `${n} stops`,
      prevDayAria: 'Previous trip day',
      nextDayAria: 'Next trip day',
      emptyDayStopsHint: 'No stops added to this day yet — open the Planner to add places.',
      noPlannedDay: 'No itinerary day planned yet',
      emptyStopsHint: 'Drag and drop saved spots into your daily schedule in the Itinerary Planner.',
      visitedJournalBtn: 'Visited Journal',
      openPlannerBtn: 'Open Planner',
      translateError: 'Could not translate phrase.',
      speakNormal: 'Listen',
      speakSlow: 'Slow',
      speakingNow: 'Speaking…',
      pronunciationGuideTitle: (langLabel) => `${langLabel} Pronunciation`,
      tipSectionTitle: 'Pronunciation & Local Tip',
    },
    weather: {
      title: 'Bali Weather & Surf',
      zonesAria: 'Bali weather and surf regions',
      refreshAria: 'Refresh weather and surf conditions',
      unavailableTitle: 'Weather data temporarily unavailable',
      feelsLike: 'Feels like',
      sunset: 'Sunset',
      waveHeight: 'Wave Height',
      swellPeriod: 'Swell Period',
      wind: 'Wind',
      seaTempHumidity: 'Sea Temp / Humidity',
      humidity: 'Humidity',
      rainNow: 'Rain (Now)',
      sunrise: 'Sunrise',
      cachedNoticePrefix: 'Showing last fetched data',
      defaultAdvisory: 'Live Bali weather and Indian Ocean swell data via Open-Meteo.',
      exploreRegionSuffix: 'Explore',
      secShort: 's',
      kmhShort: 'km/h',
      fetchError: 'Live Bali weather data is currently unavailable.',
    },
    surprise: {
      kicker: 'Surprise Me · Interactive Bali Slide Deck',
      heading: 'Swipe Through Bali & Discover Your Next Stop',
      subtitle: (n) =>
        `Slide manually across all ${n} destinations in 9 regions—or pick a category and shuffle to reveal archival history, physical specs, and live maps.`,
      shuffleBtn: 'Surprise Me',
      prevAria: 'Previous destination slide',
      nextAria: 'Next destination slide',
      dragHint: 'Swipe or drag horizontally to browse destinations',
      moodAll: (n) => `All Destinations (${n})`,
      moodTemples: 'Temples & Heritage',
      moodDining: 'Restaurants & Warungs',
      moodBeaches: 'Beaches & Surf',
      moodNature: 'Waterfalls & Nature',
      moodHidden: 'Hidden Gems',
      physicalScale: 'Physical Scale & Setting',
      admissionTime: 'Best Time & Admission',
      openDetail: 'Open Destination Page',
      addToItinerary: 'Add to Trip',
      addedToDay: (d) => `Added to ${d}`,
      nextSpotBtn: 'Next Destination →',
      slideOf: (cur, tot) => `${cur} / ${tot}`,
    },
    explore: {
      filtersAria: 'Region jump bar and destination filters',
      searchPlaceholder: 'Search beaches, temples, restaurants...',
      searchAria: 'Search Bali destinations',
      unvisitedOnly: 'Unvisited Only',
      emptyTitle: 'No Bali spots match these filters',
      emptySubtitle: 'Clear your search query or category filter to view all 9 region chapters.',
      resetFilters: 'Reset Filters',
      visitedCountSuffix: 'visited',
      transportLabel: 'Getting Around:',
      regionSpotlight: 'Region Spotlight',
      visitedBadge: 'Visited',
      markVisited: 'Mark Visited',
      markShort: 'Visit',
      inspectSpot: 'View Details',
      inspectShort: 'Details',
      modalTitle: 'Add Custom Bali Spot',
      modalCloseAria: 'Close modal',
      fieldName: 'Spot Name',
      fieldNamePlaceholder: 'e.g. Mana Uluwatu or Seniman Coffee Studio',
      fieldRegion: 'Region',
      fieldCategory: 'Category',
      fieldAddress: 'Neighborhood / Street for Google Maps (optional)',
      fieldAddressPlaceholder: 'e.g. Jl. Pantai Suluban, Pecatu',
      fieldHours: 'Est. Hours',
      fieldNote: 'Short Note',
      fieldNotePlaceholder: 'Why you want to visit or what to order...',
      submitSpot: 'Save Spot',
      customShortFallback: (r) => `Personally saved spot in ${r}, Bali.`,
      customDescFallback: (r) => `Added to your ${r} list. Open its dedicated page for live Google Maps navigation.`,
      customBestTime: 'Flexible',
      customEtiquette: 'Check local opening hours and dress respectfully when visiting temples.',
      customPhraseMeaning: (name) => `Please take me to ${name}.`,
      openRegionBtn: 'Open Region',
      closeRegionBtn: 'Collapse',
      regionSpotsCount: (n) => `${n} places`,
      scrollRegionsLeftAria: 'Scroll regions left',
      scrollRegionsRightAria: 'Scroll regions right',
      regionDirectoryTitle: 'Bali Regions Directory',
      regionDirectoryHint: 'Tap any region category below to open its curated places.',
      hubTitle: 'Bali Discovery Hub',
      hubSubtitle: 'Select any region and place category together for instant results.',
      tabRegions: '9 Regions',
      tabCategories: 'Categories',
      allBaliLabel: 'All Bali',
      allBaliSub: 'All 9 regions',
      activeRegionPrefix: 'Region',
      activeCategoryPrefix: 'Category',
      showingCount: (n) => `${n} places`,
      narrowByCategory: 'Refine by category',
      narrowByRegion: 'Refine by region',
      backToHub: 'Discovery Hub',
      quickBarAria: 'Quick region and category switcher',
      clearOneAria: (label) => `Clear ${label}`,
    },
    spotDetail: {
      backToAll: 'Back to All Bali Destinations',
      viewOnGoogleMaps: 'View on Google Maps',
      markedVisited: 'Visited',
      markVisited: 'Mark Visited',
      addToDayLabel: 'Add to itinerary:',
      dayPrefix: (n) => `Day ${n}`,
      addedToDay: (d) => `Added to ${d}`,
      openingHours: 'Opening Hours',
      admissionBudget: 'Admission / Est. Budget',
      bestTime: 'Best Time to Visit',
      dressCode: 'Dress Code & Prep',
      historyKicker: 'History & Cultural Context',
      historyHeading: 'Story & Significance',
      highlightsHeading: 'Key Highlights',
      etiquetteTitle: 'Local Etiquette & Field Tip',
      usefulPhraseTitle: 'Useful Local Phrase',
      listenIndonesian: 'Listen to Indonesian Pronunciation',
      physicalKicker: 'Physical & Architectural Profile',
      physicalHeading: 'Geographic & Technical Facts',
      eraLabel: 'Era / Established',
      physicalStructureLabel: 'Physical Setting',
      scaleElevationLabel: 'Scale & Elevation',
      architectureGeologyLabel: 'Architecture & Geology',
      accessDifficultyLabel: 'Access Difficulty',
      coordinatesLabel: 'Coordinates',
      nearbyDiningKicker: 'Nearby Restaurants & Warungs',
      nearbyDiningHeading: 'Where to Eat Nearby',
      nearbySpotsKicker: 'Distance-Sorted Nearby Stops',
      nearbySpotsHeading: 'Other Bali Stops Nearby',
      mapKicker: 'Live Location & Surrounding Map',
      mapHeading: 'Location & Nearby Pins on the Map',
      mapSubtitle: 'Amber pin marks this destination; emerald pins mark the closest restaurants, temples, and stops.',
      mapFallbackText: 'Interactive map could not load right now. Use the button below to open this spot directly in Google Maps.',
      openSpotPage: 'Open Destination Page',
      mapViewRoad: 'Map',
      mapViewSatellite: 'Satellite',
      expandMap: 'Expand',
      collapseMap: 'Close Fullscreen',
      pinnedLiveLabel: 'Pinned live on Google Maps',
      focusOnMainSpot: 'Center on this spot',
    },
    studio: {
      kickerPrefix: 'Creative Bali Studio',
      heading: 'Generate Video, Music & Layered Postcards for This Spot',
      subtitle: 'Preview the atmosphere with an 8-second cinematic clip, animate your own travel photo, compose Balinese soundscapes, or customize a layered SVG postcard.',
      tabTextVideo: 'Text to Video',
      tabImageVideo: 'Photo to Video',
      tabMusic: 'Custom Soundtrack',
      tabSvg: 'Layered Postcard',
      scenePromptLabel: 'Scene Description',
      aspectRatio: 'Aspect Ratio',
      landscape: '16:9 Landscape',
      portrait: '9:16 Portrait',
      generatingVideo: 'Generating 8s Cinematic Video...',
      generateVideoBtn: 'Generate Video from Text',
      downloadVideo: 'Download Video (.mp4)',
      videoWaiting: 'Rendering scene frames (typically takes 20–60 seconds)...',
      videoPlaceholder: (name) => `Your cinematic preview video for ${name} will play here.`,
      uploadPhotoLabel: 'Upload Photo to Animate',
      chooseAnotherPhoto: 'Choose Another Photo',
      selectPhotoTitle: 'Select a photo from your device',
      selectPhotoHint: 'JPEG, PNG, or WebP · Max 8 MB',
      motionPromptLabel: 'Motion & Camera Direction',
      animatingPhoto: 'Animating Your Photo...',
      animatePhotoBtn: 'Turn Photo into Video',
      downloadAnimation: 'Download Animation (.mp4)',
      imgVideoWaiting: 'Bringing your uploaded photo to life...',
      imgVideoPlaceholder: 'Upload your own travel photo and transform it into an 8-second moving memory.',
      musicPromptLabel: 'Musical Style & Atmosphere',
      trackLength: 'Track Length',
      clip30s: '30s Clip',
      fullTrack: 'Full Track',
      composingMusic: 'Composing Bali Soundtrack...',
      composeMusicBtn: 'Compose Spot Soundtrack',
      composedBadge: 'Composed',
      soundtrackSuffix: 'Atmosphere Soundtrack',
      downloadBtn: 'Download',
      lyricsHeading: 'Generated Notes / Lyrics',
      musicWaiting: 'Lyria audio engine is composing your custom soundtrack...',
      musicPlaceholder: 'Compose bespoke gamelan, bamboo suling flute, and tropical ambient music for this destination.',
      svgPromptAria: 'Layered postcard design prompt',
      generatingLayers: 'Generating Layers...',
      generatePostcardBtn: 'Generate Layered Postcard',
      layersSummary: (l, t) => `${l} editable layers · ${t} text fields`,
      downloadSvgBtn: 'Download Edited .SVG',
      svgWaiting: 'Separating vector layers...',
      svgPlaceholder: 'Once generated, toggle layers on/off, reorder depth, tint colors, and edit postcard text live.',
      layerManagerTitle: 'Layer Manager (Show/Hide, Reorder, Tint)',
      layerManagerEmpty: 'Generate a layered postcard above first.',
      liveTextEditing: 'Live Text Editing',
      invalidImageFormat: 'Please select a JPEG, PNG, or WebP image.',
      imageTooLarge: 'Photo size must be 8 MB or smaller.',
      videoError: 'Video generation failed.',
      imgVideoError: 'Photo animation failed.',
      musicError: 'Music generation failed.',
      svgError: 'Layered postcard generation failed.',
    },
    translator: {
      kicker: 'Text Translation & Audio Pronunciation · Indonesian & Balinese',
      heading: 'Bali Travel Translator',
      subtitle: 'Translate natural phrases into Bahasa Indonesia and Basa Bali with syllable phonetics, cultural etiquette tips, and clear audio playback.',
      toneLabel: 'Tone',
      tonePolite: 'Polite',
      toneCasual: 'Casual',
      toneFormal: 'Formal',
      liveMode: 'Auto-translate',
      swapAria: 'Swap languages',
      sourceLabel: 'From',
      targetLabel: 'To',
      inputPlaceholder: 'Type a phrase for your driver, warung, temple visit, or market...',
      clearAria: 'Clear text',
      translateNow: 'Translate',
      translating: 'Translating...',
      charsCount: (n) => `${n} / 1,500`,
      quickPromptsTitle: 'Quick Bali Scenarios',
      quickPrompts: [
        {
          label: 'Warung order',
          text: 'Excuse me, may I have Nasi Campur with no peanuts and a fresh young coconut?',
        },
        {
          label: 'Driver stop',
          text: 'Hello, on the way back to Ubud could we stop at a local coffee garden?',
        },
        {
          label: 'Temple etiquette',
          text: 'Good morning! Is it respectful to take photos from outside this courtyard?',
        },
        {
          label: 'Market bargaining',
          text: 'This handwoven sarong is lovely. What is your best price if I take two?',
        },
      ],
      resultPlaceholder: 'Type or choose a quick scenario on the left to see the Indonesian/Balinese translation, phonetic syllables, and cultural tip.',
      phoneticLabel: 'Pronunciation',
      literalLabel: 'Literal meaning',
      localAltLabel: 'Local Balinese / Indonesian equivalent',
      culturalTipLabel: 'Bali cultural tip',
      showLargeCard: 'Show Large Card',
      savePhrase: 'Save Phrase',
      savedPhrasesHeading: 'Saved Travel Phrases',
      savedPhrasesSubtitle: 'Stored on your device and synced when signed in with Google.',
      noSavedTitle: 'No saved phrases yet',
      noSavedSubtitle: 'Translate a phrase above and tap “Save Phrase” to keep it handy.',
      deleteSavedAria: 'Delete saved phrase',
      largeCardAria: 'Fullscreen translation card',
      closeLargeCardAria: 'Close fullscreen card',
      playPronunciation: 'Play Pronunciation',
      errorFallback: 'Could not complete translation right now.',
    },
    itinerary: {
      kicker: 'Drag-and-Drop Trip Studio · Multi-Stop Google Maps Routes',
      heading: 'Daily Itinerary Planner',
      subtitle: 'Drag your saved Bali destinations into each day, adjust times and notes, or launch the entire day’s multi-stop route in Google Maps.',
      addDayBtn: 'Add Day',
      poolTitle: 'Spot Pool',
      poolSubtitle: 'Drag any destination onto a day',
      poolSaved: 'Saved',
      poolAll: 'All',
      noSavedTitle: 'No saved spots yet',
      noSavedSubtitle: 'Switch to “All” above or bookmark destinations from Explore.',
      showAllSpotsBtn: 'Show All Bali Spots',
      plannedTimes: (n) => `Planned ×${n}`,
      addToDayPlaceholder: '+ Add to day...',
      dayTitlePrefix: (n) => `Day ${n}`,
      newDayTitle: (n) => `Bali Day ${n}`,
      emptyDaysTitle: 'Start crafting your Bali route',
      emptyDaysSubtitle: 'Create your first travel day and drag spots from the left pool into your schedule.',
      createDay1Btn: 'Create Day 1',
      stopsCount: (n) => `${n} ${n === 1 ? 'stop' : 'stops'}`,
      routeOnMaps: 'Day Route on Maps',
      deleteDayAria: (n) => `Delete day ${n}`,
      dropHereActive: 'Release to add this Bali spot here',
      dropHereIdle: 'Drag spots from the left panel here to plan this day',
      notePlaceholder: 'Add timing tip, driver pickup note, or coffee stop...',
      moveUpAria: 'Move stop up',
      moveDownAria: 'Move stop down',
      removeStopAria: 'Remove stop from day',
    },
    visited: {
      kicker: 'Island Travel Journal · Dates, Ratings & Notes',
      heading: 'Visited Places',
      subtitle: 'Keep a permanent travel log of the temples, cliffs, beaches, and highlands you have explored across Bali.',
      tabVisited: 'Visited',
      tabRemaining: 'To Visit',
      completedSpots: 'Completed Spots',
      exploredRegions: 'Regions Explored',
      islandProgress: 'Island Progress',
      emptyTitle: 'No places marked as visited yet',
      emptySubtitle: 'Check off temples, beaches, and waterfalls as you go to record dates, star ratings, and personal memories.',
      browseRemainingBtn: 'Browse Unvisited Spots',
      visitDateLabel: 'Visit date',
      ratingLabel: 'Rating',
      personalNotesLabel: 'Personal travel notes',
      notesPlaceholder: 'Record highlights, favorite nearby warungs, or tips for next time...',
      removeVisit: 'Remove Visit',
      allVisitedTitle: 'You have visited every spot on your Bali list',
      allVisitedSubtitle: 'Add custom spots from the Explore tab to keep tracking new discoveries.',
      markVisited: 'Mark Visited',
    },
    emergency: {
      kicker: '100% Offline Ready · No Internet Required',
      heading: 'Bali Emergency Numbers & Offline Phrasebook',
      subtitle: 'Verified Indonesian emergency lines, 24/7 international hospitals across Bali, and essential medical and safety phrases stored offline on your device.',
      call112Btn: 'Call 112 (Indonesia Emergency)',
      contactsHeading: 'Emergency Numbers & 24/7 Hospitals',
      contactsSubtitle: 'Tap any number to dial directly or open hospital directions in Google Maps.',
      regionPrefix: 'Area:',
      callBtn: 'Call',
      phrasebookHeading: 'Offline Medical & Essential Indonesian Phrases',
      phrasebookSubtitle: 'Tap “Show Card” to display large high-contrast Indonesian text to a doctor, pharmacist, driver, or officer.',
      searchPlaceholder: 'Search symptoms, allergies, pharmacy, police, or Indonesian...',
      searchAria: 'Search offline emergency phrases',
      noPhraseMatch: 'No matching offline phrases found',
      showAllPhrasesBtn: 'Show All Phrases',
      urgentTag: 'Urgent',
      balineseLabel: 'Balinese:',
      showCardBtn: 'Show Card',
      flashcardAria: 'Emergency phrase flashcard',
      closeFlashcardAria: 'Close flashcard',
      playPronunciation: 'Play Pronunciation',
    },
    chat: {
      title: 'Local Bali Expert',
      subtitleDefault: 'Routes, restaurants, temples & hidden spots',
      contextPrefix: 'Viewing:',
      welcome: 'Om Swastiastu! I am your Local Bali Expert guide. Ask me anything about 9-region itineraries, acclaimed restaurants, temple etiquette, hidden waterfalls, or IDR budgets.',
      resetDefault: 'New conversation started. Ready to help with your Bali itinerary, restaurant picks, or hidden spots!',
      resetWithSpot: (name) => `New conversation started. Ask me anything about "${name}" or anywhere else in Bali.`,
      responseModeLabel: 'Response Mode',
      modes: [
        { id: 'fast', label: 'Fast', hint: 'Quick Live AI reply' },
        { id: 'balanced', label: 'Balanced', hint: 'Detailed Live AI guide' },
        { id: 'local', label: 'Local Guide', hint: 'Instant 114-spot offline guide' },
      ],
      typing: 'Bali guide is typing...',
      quickQuestionsLabel: 'Quick Questions',
      defaultPrompts: [
        'Suggest a balanced 3-day itinerary for Ubud and East Bali',
        'What are 4 must-visit restaurants in Seminyak and Canggu?',
        'What temple etiquette rules should I know before visiting?',
      ],
      spotPrompts: (spotName, regionLabel) => [
        `What is the best time to visit ${spotName} and how should I get there?`,
        `Can you recommend 2 great restaurants or warungs near ${spotName}?`,
        `Build an ideal 1-day route around ${regionLabel}.`,
      ],
      inputPlaceholder: 'Ask anything about Bali...',
      inputAria: 'Message the Bali guide',
      sendAria: 'Send message',
      resetAria: 'Reset chat',
      closeAria: 'Close Bali guide chat',
      openAria: 'Open Local Bali Expert chat guide',
      closeLabel: 'Close Guide',
      launcherLabel: 'Bali Guide',
      unreachableError: 'Could not reach Live AI right now.',
      sourceAiLabel: 'Live AI',
      sourceLocalLabel: '114-Spot Local Guide',
      aiNoticePrefix: 'Live AI is paused — answered via our 114-Spot Local Guide.',
      retryLiveAi: 'Retry Live AI',
      openSpotHint: 'Open place details',
      recommendedPlacesLabel: 'Recommended places',
    },
    errorBoundary: {
      title: 'Something went wrong',
      subtitle: 'An unexpected error occurred while loading your Bali travel data. Reload the app to continue.',
      reloadBtn: 'Reload For Melly',
      fallbackError: 'An unexpected error occurred.',
    },
    authModal: {
      kicker: 'For Melly · Member Access',
      loginTitle: 'Welcome back to your Bali plan',
      registerTitle: 'Create your member account',
      resetTitle: 'Reset your password',
      loginSubtitle: 'Sign in with your email and password to resume your favorites, itinerary, and visited journal.',
      registerSubtitle: 'Register with just your email and password — all your favorites, plans, and notes sync automatically.',
      resetSubtitle: 'Enter your email address and we will send you a password reset link.',
      tabLogin: 'Sign In',
      tabRegister: 'Create Account',
      nameLabel: 'Display Name',
      nameOptional: 'optional',
      namePlaceholder: 'e.g. Melly',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@example.com',
      passwordLabel: 'Password',
      passwordPlaceholder: 'At least 6 characters',
      passwordHint: 'Minimum 6 characters. Your session stays remembered on this device.',
      rememberMe: 'Keep me signed in on this device',
      submitLogin: 'Sign In to Member Panel',
      submitRegister: 'Create Member Account',
      submitReset: 'Send Reset Link',
      submitting: 'Please wait...',
      forgotPasswordBtn: 'Forgot password?',
      backToLoginBtn: 'Back to Sign In',
      resetSuccess: 'Password reset link sent. Please check your inbox.',
      cloudPromise: 'Your favorites, daily itineraries, visited ratings, custom spots, and saved phrases are stored securely in your personal cloud vault.',
      showPasswordAria: 'Show password',
      hidePasswordAria: 'Hide password',
      providerDisabledTitle: 'Enable Email/Password in Firebase Console',
      providerDisabledBody: 'Email/Password sign-in is not yet switched on in your Firebase project. Open Firebase Authentication → Sign-in method → Enable Email/Password, then click Submit again.',
      providerDisabledLink: 'Open Firebase Sign-in Providers',
      errInvalidEmail: 'Please enter a valid email address.',
      errWeakPassword: 'Password must be at least 6 characters long.',
      errEmailInUse: 'An account with this email already exists. Switch to Sign In instead.',
      errInvalidCredentials: 'Incorrect email or password. Please check your details and try again.',
      errTooManyRequests: 'Too many attempts. Please wait a moment before trying again.',
      errGeneric: 'Could not complete authentication. Please try again.',
      switchToRegisterHint: 'New here? Switch to Create Account with these details →',
    },
    memberPanel: {
      kicker: 'Member Dashboard',
      guestBannerTitle: 'Save your Bali favorites & trip data permanently',
      guestBannerBody: 'Sign in or create a quick account with your email and password so your favorites, daily schedule, visited ratings, and saved phrases stay synced wherever you log in.',
      guestLoginBtn: 'Sign In',
      guestRegisterBtn: 'Create Account',
      cloudActiveBadge: 'Cloud Sync Active',
      memberSince: (date) => `Member since ${date}`,
      signOutBtn: 'Sign Out',
      statFavorites: 'Favorite Spots',
      statVisited: 'Visited Places',
      statItineraryDays: 'Planned Days',
      statSavedItems: 'Phrases & Custom',
      statExpenses: 'Trip Spending',
      statStopsSub: (stops) => `${stops} scheduled stops`,
      statExplorePctSub: (pct) => `${pct}% of island explored`,
      statSavedSub: (translations, custom) => `${translations} phrases · ${custom} custom`,
      tabFavorites: 'Favorites',
      tabExpenses: 'Trip Budget',
      tabOverview: 'Overview & Resume',
      tabProfile: 'Profile & Settings',
      favoritesTitle: 'Your Favorite Bali Spots',
      favoritesSubtitle: 'Quickly access your hearted temples, beaches, restaurants, and add them straight to any trip day.',
      favoritesSearchPlaceholder: 'Search your favorites...',
      favoritesEmptyTitle: 'No favorite spots yet',
      favoritesEmptyBody: 'Tap the heart icon on any Bali place to build your personal shortlist.',
      favoritesExploreBtn: 'Explore 114 Bali Spots',
      favoritesQuickPickTitle: 'Popular picks to add to Favorites',
      removeFavorite: 'Remove favorite',
      addToDaySelect: 'Add to day...',
      addedToDayToast: (dayTitle) => `Added to "${dayTitle}"`,
      overviewResumeTitle: 'Pick Up Right Where You Left Off',
      overviewResumeSubtitle: 'Every change to your favorites, itinerary days, visited journal, and translations is stored in your account.',
      overviewItineraryTitle: 'Active Daily Itinerary',
      overviewOpenItinerary: 'Open Itinerary Planner',
      overviewRegionsTitle: 'Bali Region Progress (9 Regions)',
      overviewRegionCounts: (favs, visited, total) => `${favs} fav · ${visited}/${total} visited`,
      overviewSavedPhrasesTitle: 'Saved Phrases',
      overviewOpenTranslator: 'Open Translator',
      overviewCustomSpotsTitle: 'Your Custom Spots',
      overviewNoCustomSpots: 'No custom places added yet.',
      overviewNoPhrases: 'No saved phrases yet.',
      profileTitle: 'Member Profile & Trip Preferences',
      profileSubtitle: 'Personalize your traveler profile and planned Bali trip window.',
      displayNameLabel: 'Display Name',
      travelBioLabel: 'Trip Goal / Personal Note',
      travelBioPlaceholder: 'e.g. Autumn Bali surf, temples & Ubud culinary route',
      preferredRegionLabel: 'Favorite Bali Region',
      preferredRegionNone: 'Not selected',
      tripStartLabel: 'Trip Start Date',
      tripEndLabel: 'Trip End Date',
      saveProfileBtn: 'Save Profile Changes',
      savingProfileBtn: 'Saving...',
      profileSavedToast: 'Profile synced to your account.',
      securitySectionTitle: 'Account & Backup',
      accountEmailLabel: 'Registered Email',
      sendResetBtn: 'Send Password Reset Email',
      resetSentToast: 'Password reset link sent to your email.',
      changePasswordTitle: 'Change Password',
      currentPasswordLabel: 'Current Password',
      newPasswordLabel: 'New Password (min. 6 chars)',
      changePasswordBtn: 'Update Password',
      changingPasswordBtn: 'Updating...',
      passwordChangedToast: 'Password updated successfully.',
      wrongCurrentPasswordErr: 'Current password is incorrect.',
      exportBackupBtn: 'Download Trip Backup (JSON)',
      exportBackupHint: 'Export a copy of all your favorites, itinerary days, visited notes, and saved phrases.',
    },
    expenseCalc: {
      title: 'Trip Budget & Tour Calculator',
      subtitle: 'Log food, transport, accommodation, transfers, and tours per country with automatic IDR, EUR & USD conversion.',
      refreshRates: 'Refresh live rates',
      rateLiveLabel: 'Live FX',
      rateRefLabel: 'Ref FX',
      allCountriesBtn: 'All Countries',
      addCountryBtn: 'Add Country',
      countryNamePlaceholder: 'Country name (e.g. Vietnam, Portugal)',
      createCountryBtn: 'Add',
      addExpenseHeading: (country) => `Add Expense — ${country}`,
      amountLabel: 'Amount',
      currencyLabel: 'Currency',
      descriptionLabel: 'Short Note (optional)',
      descriptionPlaceholder: 'e.g. Ubud lunch, airport taxi...',
      dateLabel: 'Date',
      addBtn: 'Save Expense',
      errInvalidAmount: 'Please enter a valid amount greater than 0.',
      autoConvertPreview: 'Auto-saved in',
      autoConvertHint: 'Type any price in IDR or local currency to automatically calculate & save EUR and USD columns.',
      chartTitle: 'Spending Distribution',
      totalLabel: 'Total',
      perPersonLabel: (people) => `Per person (÷${people})`,
      splitLabel: 'Split',
      insightLine: (dailyEur, topCategory, topPct) => `Daily average: ${dailyEur} · Top category: ${topCategory} (${topPct}%)`,
      budgetGoalLabel: 'Country Budget',
      overBudgetLabel: (overBy) => `+${overBy} over`,
      categoryBreakdownTitle: 'Category Breakdown (click to filter)',
      clearFilterBtn: 'Show all',
      tableTitle: 'Recorded Expenses',
      exportCsvBtn: 'Export CSV',
      emptyTitle: 'No expenses logged yet',
      emptyBody: 'Pick a category above, enter a price in IDR or local currency, and it will be saved with EUR & USD columns automatically.',
      colItem: 'Category & Note',
      colIdr: 'IDR (Rp)',
      deleteAria: 'Delete expense',
      summaryCountriesTitle: 'Country-by-Country Spending Charts',
      summaryCountriesEmpty: 'Track your food, transport, stay, transfer, and tour costs per country to compare visual charts here.',
      openCalculatorBtn: 'Open Calculator',
      countryCountLabel: (count) => `${count} countries`,
      entriesUnit: 'items',
      inspectCountryBtn: 'Open country chart & table',
      categories: {
        food: 'Food',
        transport: 'Transport',
        accommodation: 'Stay',
        transfer: 'Transfer',
        tour: 'Tour',
      },
    },
  },

  de: {
    brand: {
      name: 'For Melly',
      pageTitle: 'For Melly — Bali Reiseführer',
      footerTagline: 'Bali, Indonesien Reiseführer',
      syncedWithGoogle: 'Mit deinem Mitgliedskonto synchronisiert',
      signInToSync: 'Mit E-Mail anmelden für Geräte-Sync',
      emergency112: 'Notruf 112',
    },
    nav: {
      mainAria: 'Hauptnavigation',
      mobileAria: 'Mobile Navigation',
      explore: 'Entdecken',
      translator: 'Übersetzer',
      itinerary: 'Reiseplan',
      myTrip: 'Meine Reise',
      visited: 'Besucht',
      emergency: 'Notfall',
      memberPanel: 'Mitgliederbereich',
      favorites: 'Favoriten',
      visitedSub: 'Tagebuch & Bewertungen',
      emergencySub: 'Offline 112 & Kliniken',
      swipeHint: 'Wischen oder tippen',
      signIn: 'Anmelden',
      signingIn: 'Anmeldung...',
      signingOut: 'Abmeldung...',
      signOutPrefix: 'Abmelden',
      accountFallback: 'Mitglied',
    },
    common: {
      close: 'Schließen',
      cancel: 'Abbrechen',
      save: 'Merken',
      saved: 'Gemerkt',
      favorite: 'Favorit',
      favorited: 'Favorisiert',
      all: 'Alle',
      copy: 'Kopieren',
      copied: 'Kopiert',
      listen: 'Anhören',
      speaking: 'Wird gespielt...',
      map: 'Karte',
      hoursShort: 'Std.',
      hoursExplore: 'Std. Besuch',
      retry: 'Erneut versuchen',
      syncing: 'Deine Bali-Reisedaten werden synchronisiert...',
      quotaBannerPre: 'Google Maps API-Kontingent erreicht. Um dein eigenes Google Cloud-Projekt zu verbinden, sieh dir den ',
      quotaBannerLink: 'Google Maps AI Studio Leitfaden an',
      authPopupBlocked: 'Bitte erlaube den Anmeldevorgang und versuche es erneut.',
      authNetworkError: 'Kontodienst nicht erreichbar. Bitte prüfe deine Internetverbindung.',
      authGenericError: 'Anmeldung fehlgeschlagen.',
      syncQuotaError: 'Tägliches kostenloses Cloud-Kontingent erreicht. Lokales Speichern läuft offline weiter.',
      syncPermissionError: 'Cloud-Synchronisierungsrechte konnten nicht geprüft werden. Bitte erneut anmelden.',
      syncGenericError: 'Synchronisierung mit der Cloud fehlgeschlagen.',
    },
    hero: {
      kicker: 'For Melly · Kuratierter Bali-Reiseführer & Begleiter',
      headline: 'Entdecke ganz Bali – von Uluwatus Klippen bis West-Bali',
      subtitle: 'Heilige Tempel, Spitzenrestaurants, unberührte Strände, Dschungel-Wasserfälle und versteckte Dörfer in 9 Regionen – jeder Ort mit Geschichte, Fakten, Live-Google-Karte und Kreativstudio.',
      ctaExplore: 'Regionen entdecken',
      ctaItinerary: 'Tagesroute planen',
      ctaEmergency: 'Offline-Notfallhilfe',
      statSpots: 'Bali-Orte',
      statRegions: 'Regionskapitel',
      statCategories: 'Kategorien',
      imageAlt: 'Geschnitzter balinesischer Tempelpavillon beleuchtet von warmen Laternen im nebligen Abenddschungel',
      imageCaption: 'Abendlicht über der Insel der Götter',
      addCustomSpot: 'Eigenen Ort hinzufügen',
    },
    commandDeck: {
      ariaLabel: 'Bali Reise-Steuerzentrale',
      quickTranslatorTitle: 'Schnell-Übersetzer Bali',
      indonesian: 'Indonesisch',
      balinese: 'Balinesisch',
      quickPlaceholder: 'z. B. Wie hoch ist der Eintritt am Uluwatu-Tempel?',
      quickInputAria: 'Satz zum schnellen Übersetzen',
      translateBtn: 'Übersetzen',
      quickSamples: ['Bitte nicht scharf', 'Wo ist der Surfstrand?', 'Vielen Dank'],
      translatorFooterHint: 'Ausführlicher Übersetzer & gespeicherte Sätze',
      openFullTranslator: 'Zum Übersetzer',
      currencyTitle: 'IDR-Rechner & Bali-Uhrzeit',
      idrLabel: 'Indonesische Rupiah (IDR)',
      equivalentLabel: 'Gegenwert',
      targetCurrencyAria: 'Währung auswählen',
      swapDirectionAria: 'Umrechnungsrichtung tauschen',
      currencyNames: {
        EUR: 'Euro',
        USD: 'US-Dollar',
        TRY: 'Türkische Lira',
        GBP: 'Britisches Pfund',
        AUD: 'Australischer Dollar',
      },
      benchmarks: [
        { idr: 50000, label: '50k · Warung-Essen' },
        { idr: 150000, label: '150k · Roller/Tag' },
        { idr: 650000, label: '650k · Privatfahrer' },
      ],
      periodMorning: 'Goldener Morgen · ideal für Reisterrassen & Wasserfälle',
      periodMidday: 'Mittagssonne · perfekt für Beach Clubs & schattige Cafés',
      periodGolden: 'Goldene Stunde · Sonnenuntergang an den Klippen ca. 18:15 WITA',
      periodEvening: 'Inselabend · Zeit für lokale Warungs & Nachtmärkte',
      periodFallback: 'Sonnenuntergang ~18:15 WITA',
      rotatingIslandNotes: [
        'Uluwatu-Klippen · Kecak-Feuertanz startet kurz vor Sonnenuntergang (~18:00 WITA)',
        'Morgenritual · achte auf frische Canang-Sari-Blumenopfer auf den Gehwegen',
        'Jimbaran-Bucht · frischer Grillfisch direkt mit den Füßen im Sand bei Sonnenuntergang',
        'Clever starten · vor 07:30 Uhr nach Tegallalang & zu Wasserfällen losfahren',
        'Bargeld-Tipp · kleine 50k- & 100k-IDR-Scheine für Tempel und Warungs bereithalten',
        'Gianyar & Sanur · abends locken Nachtmärkte mit Nasi Campur & Sate Lilit',
        'Canggu & Seminyak · Grab- oder Gojek-Roller umgehen den Abendverkehr',
        'Hafen Sanur · Schnellboote nach Nusa Penida starten ruhig zwischen 07:30–08:30',
        'Tempel-Etikette · Sarong und Schärpe beim Betreten heiliger Pura-Anlagen tragen',
        'Riffschutz · mineralische Sonnencreme schützt die Korallen vor Penida & Ost-Bali',
        'Kaffeepause · probiere kräftigen Bali Kopi Tubruk mit frischer Mangostan oder Salak',
      ],
      nextIslandNoteAria: 'Nächsten Bali-Tipp anzeigen',
      tripTitle: 'Deine Bali-Reise',
      visitedRatioSuffix: 'besucht',
      regionsProgress: (r, d) => `${r} von 9 Regionen entdeckt · ${d} Tage geplant`,
      day1Prefix: 'Tag 1 · ',
      dayNumberLabel: (n) => `Tag ${n}`,
      dayStopsCount: (n) => `${n} Stopps`,
      prevDayAria: 'Vorheriger Reisetag',
      nextDayAria: 'Nächster Reisetag',
      emptyDayStopsHint: 'Noch keine Stopps an diesem Tag – füge Orte im Reiseplaner hinzu.',
      noPlannedDay: 'Noch kein Reisetag geplant',
      emptyStopsHint: 'Ziehe gespeicherte Orte im Reiseplaner per Drag & Drop in deinen Tagesablauf.',
      visitedJournalBtn: 'Besucht-Tagebuch',
      openPlannerBtn: 'Planer öffnen',
      translateError: 'Übersetzung fehlgeschlagen.',
      speakNormal: 'Anhören',
      speakSlow: 'Langsam',
      speakingNow: 'Spricht…',
      pronunciationGuideTitle: (langLabel) => `${langLabel} Aussprache`,
      tipSectionTitle: 'Aussprache & Lokaler Tipp',
    },
    weather: {
      title: 'Bali Wetter & Surf',
      zonesAria: 'Bali Wetter- und Surfregionen',
      refreshAria: 'Wetter- und Surfdaten aktualisieren',
      unavailableTitle: 'Wetterdaten vorübergehend nicht verfügbar',
      feelsLike: 'Gefühlt',
      sunset: 'Sonnenuntergang',
      waveHeight: 'Wellenhöhe',
      swellPeriod: 'Swell-Periode',
      wind: 'Wind',
      seaTempHumidity: 'Meer / Luftfeuchte',
      humidity: 'Luftfeuchte',
      rainNow: 'Regen (jetzt)',
      sunrise: 'Sonnenaufgang',
      cachedNoticePrefix: 'Zuletzt geladene Daten',
      defaultAdvisory: 'Live-Wetter und Indischer-Ozean-Swell von Open-Meteo.',
      exploreRegionSuffix: 'Entdecken',
      secShort: 's',
      kmhShort: 'km/h',
      fetchError: 'Live-Wetterdaten für Bali sind derzeit nicht erreichbar.',
    },
    surprise: {
      kicker: 'Überrasch mich · Interaktiver Bali-Slider',
      heading: 'Wische durch Bali & entdecke deinen nächsten Stopp',
      subtitle: (n) =>
        `Wische manuell durch alle ${n} Orte in 9 Regionen – oder wähle eine Kategorie und lass dich überraschen.`,
      shuffleBtn: 'Überrasch mich',
      prevAria: 'Vorheriger Ort',
      nextAria: 'Nächster Ort',
      dragHint: 'Horizontal wischen oder ziehen für den nächsten Ort',
      moodAll: (n) => `Alle Orte (${n})`,
      moodTemples: 'Tempel & Geschichte',
      moodDining: 'Restaurants & Warungs',
      moodBeaches: 'Strände & Surf',
      moodNature: 'Wasserfälle & Natur',
      moodHidden: 'Geheimtipps',
      physicalScale: 'Dimensionen & Lage',
      admissionTime: 'Beste Zeit & Eintritt',
      openDetail: 'Ortsseite öffnen',
      addToItinerary: 'Zur Route',
      addedToDay: (d) => `Zu ${d} hinzugefügt`,
      nextSpotBtn: 'Nächster Ort →',
      slideOf: (cur, tot) => `${cur} / ${tot}`,
    },
    explore: {
      filtersAria: 'Regionsnavigation und Filter',
      searchPlaceholder: 'Strände, Tempel, Restaurants suchen...',
      searchAria: 'Bali-Orte durchsuchen',
      unvisitedOnly: 'Nur Unbesuchte',
      emptyTitle: 'Keine Bali-Orte für diese Filter gefunden',
      emptySubtitle: 'Setze Suche oder Kategorie zurück, um alle 9 Regionen zu sehen.',
      resetFilters: 'Filter zurücksetzen',
      visitedCountSuffix: 'besucht',
      transportLabel: 'Anreise:',
      regionSpotlight: 'Regions-Highlight',
      visitedBadge: 'Besucht',
      markVisited: 'Als besucht markieren',
      markShort: 'Besucht',
      inspectSpot: 'Details ansehen',
      inspectShort: 'Details',
      modalTitle: 'Eigenen Bali-Ort hinzufügen',
      modalCloseAria: 'Fenster schließen',
      fieldName: 'Ortsname',
      fieldNamePlaceholder: 'z. B. Mana Uluwatu oder Seniman Coffee Studio',
      fieldRegion: 'Region',
      fieldCategory: 'Kategorie',
      fieldAddress: 'Viertel / Straße für Google Maps (optional)',
      fieldAddressPlaceholder: 'z. B. Jl. Pantai Suluban, Pecatu',
      fieldHours: 'Ca. Stunden',
      fieldNote: 'Kurze Notiz',
      fieldNotePlaceholder: 'Warum du hinmöchtest oder was du bestellen willst...',
      submitSpot: 'Ort speichern',
      customShortFallback: (r) => `Persönlich gespeicherter Ort in ${r}, Bali.`,
      customDescFallback: (r) => `Zu deiner ${r}-Liste hinzugefügt. Öffne die Ortsseite für Google Maps.`,
      customBestTime: 'Flexibel',
      customEtiquette: 'Öffnungszeiten vorab prüfen und Tempel respektvoll gekleidet besuchen.',
      customPhraseMeaning: (name) => `Bitte bringen Sie mich nach ${name}.`,
      openRegionBtn: 'Region öffnen',
      closeRegionBtn: 'Einklappen',
      regionSpotsCount: (n) => `${n} Orte`,
      scrollRegionsLeftAria: 'Regionen nach links scrollen',
      scrollRegionsRightAria: 'Regionen nach rechts scrollen',
      regionDirectoryTitle: 'Bali-Regionen im Überblick',
      regionDirectoryHint: 'Tippe auf eine Region, um alle dazugehörigen Orte anzuzeigen.',
      hubTitle: 'Bali Entdeckungszentrum',
      hubSubtitle: 'Wähle Region und Kategorie kombiniert für sofortige Ergebnisse.',
      tabRegions: '9 Regionen',
      tabCategories: 'Kategorien',
      allBaliLabel: 'Ganz Bali',
      allBaliSub: 'Alle 9 Regionen',
      activeRegionPrefix: 'Region',
      activeCategoryPrefix: 'Kategorie',
      showingCount: (n) => `${n} Orte`,
      narrowByCategory: 'Nach Kategorie filtern',
      narrowByRegion: 'Nach Region filtern',
      backToHub: 'Übersicht',
      quickBarAria: 'Schnellauswahl für Regionen und Kategorien',
      clearOneAria: (label) => `${label} entfernen`,
    },
    spotDetail: {
      backToAll: 'Zurück zu allen Bali-Orten',
      viewOnGoogleMaps: 'In Google Maps ansehen',
      markedVisited: 'Besucht',
      markVisited: 'Als besucht markieren',
      addToDayLabel: 'Zur Route hinzufügen:',
      dayPrefix: (n) => `Tag ${n}`,
      addedToDay: (d) => `Zu ${d} hinzugefügt`,
      openingHours: 'Öffnungszeiten',
      admissionBudget: 'Eintritt / Ca. Budget',
      bestTime: 'Beste Besuchszeit',
      dressCode: 'Kleidung & Hinweise',
      historyKicker: 'Geschichte & Kultur',
      historyHeading: 'Geschichte & Bedeutung',
      highlightsHeading: 'Besondere Highlights',
      etiquetteTitle: 'Lokale Etikette & Praxistipp',
      usefulPhraseTitle: 'Nützlicher Satz vor Ort',
      listenIndonesian: 'Indonesische Aussprache anhören',
      physicalKicker: 'Physisches & Architektonisches Profil',
      physicalHeading: 'Geografische & Technische Fakten',
      eraLabel: 'Epoche / Erbaut',
      physicalStructureLabel: 'Physische Beschaffenheit',
      scaleElevationLabel: 'Ausmaß & Höhenlage',
      architectureGeologyLabel: 'Architektur & Geologie',
      accessDifficultyLabel: 'Zugangsschwierigkeit',
      coordinatesLabel: 'Koordinaten',
      nearbyDiningKicker: 'Restaurants & Warungs in der Nähe',
      nearbyDiningHeading: 'Essen in der Umgebung',
      nearbySpotsKicker: 'Nach Entfernung sortiert',
      nearbySpotsHeading: 'Weitere Bali-Stopps in der Nähe',
      mapKicker: 'Live-Standort & Umgebungskarte',
      mapHeading: 'Standort & nahegelegene Punkte auf der Karte',
      mapSubtitle: 'Der bernsteinfarbene Pin zeigt diesen Ort; smaragdgrüne Pins markieren nahe Restaurants, Tempel und Stopps.',
      mapFallbackText: 'Die interaktive Karte konnte gerade nicht geladen werden. Öffne den Standort direkt in Google Maps.',
      openSpotPage: 'Ortsseite öffnen',
      mapViewRoad: 'Karte',
      mapViewSatellite: 'Satellit',
      expandMap: 'Vergrößern',
      collapseMap: 'Vollbild schließen',
      pinnedLiveLabel: 'Live auf Google Maps markiert',
      focusOnMainSpot: 'Auf diesen Ort zentrieren',
    },
    studio: {
      kickerPrefix: 'Kreatives Bali-Studio',
      heading: 'Video, Musik & Ebenen-Postkarte für diesen Ort erstellen',
      subtitle: 'Erstelle einen 8-Sekunden-Clip, animiere dein eigenes Reisefoto, komponiere balinesische Klänge oder gestalte eine bearbeitbare SVG-Postkarte.',
      tabTextVideo: 'Text zu Video',
      tabImageVideo: 'Foto zu Video',
      tabMusic: 'Orts-Soundtrack',
      tabSvg: 'Ebenen-Postkarte',
      scenePromptLabel: 'Szenenbeschreibung',
      aspectRatio: 'Seitenverhältnis',
      landscape: '16:9 Querformat',
      portrait: '9:16 Hochformat',
      generatingVideo: '8s Video wird erstellt...',
      generateVideoBtn: 'Video aus Text erstellen',
      downloadVideo: 'Video herunterladen (.mp4)',
      videoWaiting: 'Szenenbilder werden gerendert (ca. 20–60 Sekunden)...',
      videoPlaceholder: (name) => `Dein Vorschauvideo für ${name} wird hier abgespielt.`,
      uploadPhotoLabel: 'Foto zum Animieren hochladen',
      chooseAnotherPhoto: 'Anderes Foto wählen',
      selectPhotoTitle: 'Foto vom Gerät auswählen',
      selectPhotoHint: 'JPEG, PNG oder WebP · Max. 8 MB',
      motionPromptLabel: 'Bewegungs- & Kameraanweisung',
      animatingPhoto: 'Foto wird animiert...',
      animatePhotoBtn: 'Foto in Video verwandeln',
      downloadAnimation: 'Animation herunterladen (.mp4)',
      imgVideoWaiting: 'Dein Foto wird in Bewegung versetzt...',
      imgVideoPlaceholder: 'Lade dein eigenes Reisefoto hoch und verwandle es in einen 8-Sekunden-Film.',
      musicPromptLabel: 'Musikstil & Stimmung',
      trackLength: 'Länge',
      clip30s: '30s Clip',
      fullTrack: 'Voller Track',
      composingMusic: 'Bali-Musik wird komponiert...',
      composeMusicBtn: 'Soundtrack komponieren',
      composedBadge: 'Komponiert',
      soundtrackSuffix: 'Atmosphären-Soundtrack',
      downloadBtn: 'Herunterladen',
      lyricsHeading: 'Notizen / Struktur',
      musicWaiting: 'Lyria komponiert deinen individuellen Soundtrack...',
      musicPlaceholder: 'Komponiere Gamelan-, Bambusflöten- und tropische Klänge passend zu diesem Ort.',
      svgPromptAria: 'Beschreibung der Ebenen-Postkarte',
      generatingLayers: 'Ebenen werden erstellt...',
      generatePostcardBtn: 'Ebenen-Postkarte erstellen',
      layersSummary: (l, t) => `${l} bearbeitbare Ebenen · ${t} Textfelder`,
      downloadSvgBtn: 'Bearbeitete .SVG laden',
      svgWaiting: 'Vektorebenen werden aufgebaut...',
      svgPlaceholder: 'Nach dem Erstellen kannst du Ebenen ein-/ausblenden, sortieren, einfärben und Texte live ändern.',
      layerManagerTitle: 'Ebenen-Manager (An/Aus, Reihenfolge, Farbe)',
      layerManagerEmpty: 'Erstelle zuerst oben eine Ebenen-Postkarte.',
      liveTextEditing: 'Live-Textbearbeitung',
      invalidImageFormat: 'Bitte wähle ein JPEG-, PNG- oder WebP-Bild.',
      imageTooLarge: 'Das Bild darf maximal 8 MB groß sein.',
      videoError: 'Videoerstellung fehlgeschlagen.',
      imgVideoError: 'Fotoanimation fehlgeschlagen.',
      musicError: 'Musikerstellung fehlgeschlagen.',
      svgError: 'Postkartenerstellung fehlgeschlagen.',
    },
    translator: {
      kicker: 'Textübersetzung & Aussprache-Audio · Indonesisch & Balinesisch',
      heading: 'Bali Reise-Übersetzer',
      subtitle: 'Übersetze natürliche Sätze ins Indonesische und Balinesische – mit Silben-Aussprache, Kultur-Tipps und klarer Sprachausgabe.',
      toneLabel: 'Tonfall',
      tonePolite: 'Höflich',
      toneCasual: 'Locker',
      toneFormal: 'Formell',
      liveMode: 'Live-Übersetzung',
      swapAria: 'Sprachen tauschen',
      sourceLabel: 'Ausgangssprache',
      targetLabel: 'Zielsprache',
      inputPlaceholder: 'Schreibe einen Satz für Fahrer, Warung, Tempelbesuch oder Markt...',
      clearAria: 'Text löschen',
      translateNow: 'Übersetzen',
      translating: 'Übersetzt...',
      charsCount: (n) => `${n} / 1.500`,
      quickPromptsTitle: 'Schnelle Bali-Situationen',
      quickPrompts: [
        {
          label: 'Warung-Bestellung',
          text: 'Entschuldigung, kann ich Nasi Campur ohne Erdnüsse und eine frische Kokosnuss bekommen?',
        },
        {
          label: 'Stopp mit Fahrer',
          text: 'Hallo, können wir auf dem Rückweg nach Ubud kurz an einem Kaffeegarten anhalten?',
        },
        {
          label: 'Tempel-Etikette',
          text: 'Guten Morgen! Ist es respektvoll, von außerhalb dieses Hofes Fotos zu machen?',
        },
        {
          label: 'Markt-Preis',
          text: 'Dieser handgewebte Sarong ist wunderschön. Was ist Ihr bester Preis für zwei?',
        },
      ],
      resultPlaceholder: 'Gib links einen Satz ein oder wähle ein Beispiel für die Übersetzung, Lautschrift und den Bali-Kulturtipp.',
      phoneticLabel: 'Aussprache',
      literalLabel: 'Wörtliche Bedeutung',
      localAltLabel: 'Balinesische / Indonesische Alternative',
      culturalTipLabel: 'Bali-Kulturtipp',
      showLargeCard: 'Großkarte zeigen',
      savePhrase: 'Speichern',
      savedPhrasesHeading: 'Gespeicherte Sätze',
      savedPhrasesSubtitle: 'Lokal gespeichert und bei Google-Anmeldung synchronisiert.',
      noSavedTitle: 'Noch keine gespeicherten Sätze',
      noSavedSubtitle: 'Übersetze oben einen Satz und klicke auf „Speichern“.',
      deleteSavedAria: 'Gespeicherten Satz löschen',
      largeCardAria: 'Vollbild-Übersetzungskarte',
      closeLargeCardAria: 'Vollbildkarte schließen',
      playPronunciation: 'Aussprache abspielen',
      errorFallback: 'Übersetzung konnte derzeit nicht durchgeführt werden.',
    },
    itinerary: {
      kicker: 'Drag-&-Drop-Reisestudio · Google Maps Tagesrouten',
      heading: 'Tages-Reiseplaner',
      subtitle: 'Ziehe deine gespeicherten Bali-Orte in deine Reisetage, passe Zeiten an oder öffne die gesamte Tagesroute direkt in Google Maps.',
      addDayBtn: 'Tag hinzufügen',
      poolTitle: 'Orts-Sammlung',
      poolSubtitle: 'Ziehe einen Ort auf einen Reisetag',
      poolSaved: 'Gemerkt',
      poolAll: 'Alle',
      noSavedTitle: 'Noch keine gemerkten Orte',
      noSavedSubtitle: 'Wechsle oben auf „Alle“ oder merke dir Orte unter Entdecken.',
      showAllSpotsBtn: 'Alle Bali-Orte anzeigen',
      plannedTimes: (n) => `Geplant ×${n}`,
      addToDayPlaceholder: '+ Zu Tag hinzufügen...',
      dayTitlePrefix: (n) => `Tag ${n}`,
      newDayTitle: (n) => `Bali Tag ${n}`,
      emptyDaysTitle: 'Beginne deine persönliche Bali-Route',
      emptyDaysSubtitle: 'Erstelle deinen ersten Reisetag und ziehe Orte aus der linken Liste hinein.',
      createDay1Btn: 'Tag 1 erstellen',
      stopsCount: (n) => `${n} ${n === 1 ? 'Stopp' : 'Stopps'}`,
      routeOnMaps: 'Route auf Maps',
      deleteDayAria: (n) => `Tag ${n} löschen`,
      dropHereActive: 'Loslassen, um diesen Bali-Ort hinzuzufügen',
      dropHereIdle: 'Orte von links hierher ziehen, um diesen Tag zu planen',
      notePlaceholder: 'Zeit-Tipp, Fahrer-Treffpunkt oder Kaffeepause notieren...',
      moveUpAria: 'Stopp nach oben',
      moveDownAria: 'Stopp nach unten',
      removeStopAria: 'Stopp entfernen',
    },
    visited: {
      kicker: 'Insel-Reisetagebuch · Daten, Sterne & Notizen',
      heading: 'Besuchte Orte',
      subtitle: 'Halte Tempel, Klippen, Strände und Hochland-Orte deiner Bali-Reise dauerhaft mit Datum, Bewertung und Erinnerungen fest.',
      tabVisited: 'Besucht',
      tabRemaining: 'Noch offen',
      completedSpots: 'Besuchte Orte',
      exploredRegions: 'Entdeckte Regionen',
      islandProgress: 'Insel-Fortschritt',
      emptyTitle: 'Noch keine Orte als besucht markiert',
      emptySubtitle: 'Hake besuchte Tempel, Strände und Wasserfälle ab, um Datum, Bewertung und persönliche Notizen zu speichern.',
      browseRemainingBtn: 'Offene Orte ansehen',
      visitDateLabel: 'Besuchsdatum',
      ratingLabel: 'Bewertung',
      personalNotesLabel: 'Persönliche Reisenotizen',
      notesPlaceholder: 'Highlights, Lieblings-Warung in der Nähe oder Tipps fürs nächste Mal...',
      removeVisit: 'Besuch entfernen',
      allVisitedTitle: 'Du hast alle Orte deiner Bali-Liste besucht',
      allVisitedSubtitle: 'Füge unter Entdecken eigene Bali-Orte hinzu, um weiter zu sammeln.',
      markVisited: 'Als besucht markieren',
    },
    emergency: {
      kicker: '100 % Offline-bereit · Kein Internet nötig',
      heading: 'Bali Notrufnummern & Offline-Sprachführer',
      subtitle: 'Geprüfte indonesische Notrufnummern, internationale 24/7-Kliniken auf Bali und wichtige medizinische Sätze – komplett offline verfügbar.',
      call112Btn: '112 anrufen (Notruf Indonesien)',
      contactsHeading: 'Notrufnummern & 24/7-Krankenhäuser',
      contactsSubtitle: 'Tippe auf eine Nummer zum direkten Anrufen oder öffne die Klinik in Google Maps.',
      regionPrefix: 'Gebiet:',
      callBtn: 'Anrufen',
      phrasebookHeading: 'Offline-Sätze für Medizin & Notfälle (Indonesisch)',
      phrasebookSubtitle: 'Tippe auf „Karte zeigen“, um großen, gut lesbaren indonesischen Text vorzuzeigen.',
      searchPlaceholder: 'Symptome, Allergie, Apotheke, Polizei oder Indonesisch suchen...',
      searchAria: 'Offline-Notfallsätze durchsuchen',
      noPhraseMatch: 'Keine passenden Offline-Sätze gefunden',
      showAllPhrasesBtn: 'Alle Sätze anzeigen',
      urgentTag: 'Dringend',
      balineseLabel: 'Balinesisch:',
      showCardBtn: 'Karte zeigen',
      flashcardAria: 'Notfall-Sprachkarte',
      closeFlashcardAria: 'Sprachkarte schließen',
      playPronunciation: 'Aussprache abspielen',
    },
    chat: {
      title: 'Lokaler Bali-Experte',
      subtitleDefault: 'Routen, Restaurants, Tempel & Geheimtipps',
      contextPrefix: 'Aktuell:',
      welcome: 'Om Swastiastu! Ich bin dein lokaler Bali-Experte. Frag mich nach Routen in allen 9 Regionen, Top-Restaurants, Tempel-Etikette, versteckten Wasserfällen oder IDR-Budgets.',
      resetDefault: 'Neues Gespräch gestartet. Bereit für deine Bali-Route, Restauranttipps oder Geheimtipps!',
      resetWithSpot: (name) => `Neues Gespräch gestartet. Frag mich alles zu „${name}“ oder jedem anderen Ort auf Bali.`,
      responseModeLabel: 'Antwortmodus',
      modes: [
        { id: 'fast', label: 'Schnell', hint: 'Kurze Live-KI-Antwort' },
        { id: 'balanced', label: 'Ausgewogen', hint: 'Detaillierter KI-Guide' },
        { id: 'local', label: 'Lokal-Guide', hint: 'Sofortiger 114-Orte Offline-Guide' },
      ],
      typing: 'Bali-Experte schreibt...',
      quickQuestionsLabel: 'Schnellfragen',
      defaultPrompts: [
        'Schlage eine ausgewogene 3-Tage-Route für Ubud und Ost-Bali vor',
        'Welche 4 Restaurants in Seminyak und Canggu muss man probieren?',
        'Welche Tempel-Etikette gilt beim Besuch heiliger Anlagen?',
      ],
      spotPrompts: (spotName, regionLabel) => [
        `Wann ist die beste Besuchszeit für ${spotName} und wie komme ich hin?`,
        `Welche 2 Restaurants oder Warungs empfiehlst du nahe ${spotName}?`,
        `Erstelle eine ideale 1-Tages-Route für ${regionLabel}.`,
      ],
      inputPlaceholder: 'Stelle eine Frage über Bali...',
      inputAria: 'Nachricht an den Bali-Experten',
      sendAria: 'Nachricht senden',
      resetAria: 'Chat zurücksetzen',
      closeAria: 'Bali-Chat schließen',
      openAria: 'Lokalen Bali-Experten öffnen',
      closeLabel: 'Guide schließen',
      launcherLabel: 'Bali-Guide',
      unreachableError: 'Live-KI ist gerade nicht erreichbar.',
      sourceAiLabel: 'Live-KI',
      sourceLocalLabel: '114-Orte Lokal-Guide',
      aiNoticePrefix: 'Live-KI pausiert – Antwort über den 114-Orte Lokal-Guide.',
      retryLiveAi: 'Live-KI testen',
      openSpotHint: 'Ortsdetails öffnen',
      recommendedPlacesLabel: 'Empfohlene Orte',
    },
    errorBoundary: {
      title: 'Etwas ist schiefgelaufen',
      subtitle: 'Beim Laden deiner Bali-Reisedaten ist ein Fehler aufgetreten. Lade die App neu, um fortzufahren.',
      reloadBtn: 'For Melly neu laden',
      fallbackError: 'Ein unerwarteter Fehler ist aufgetreten.',
    },
    authModal: {
      kicker: 'For Melly · Mitgliederzugang',
      loginTitle: 'Willkommen zurück bei deiner Bali-Reise',
      registerTitle: 'Mitgliedskonto erstellen',
      resetTitle: 'Passwort zurücksetzen',
      loginSubtitle: 'Melde dich mit E-Mail und Passwort an, um genau dort weiterzumachen, wo du aufgehört hast.',
      registerSubtitle: 'Registriere dich einfach mit E-Mail und Passwort – Favoriten, Routen und Notizen werden automatisch gespeichert.',
      resetSubtitle: 'Gib deine E-Mail-Adresse ein, um einen Link zum Zurücksetzen zu erhalten.',
      tabLogin: 'Anmelden',
      tabRegister: 'Registrieren',
      nameLabel: 'Anzeigename',
      nameOptional: 'optional',
      namePlaceholder: 'z. B. Melly',
      emailLabel: 'E-Mail-Adresse',
      emailPlaceholder: 'name@beispiel.de',
      passwordLabel: 'Passwort',
      passwordPlaceholder: 'Mindestens 6 Zeichen',
      passwordHint: 'Mindestens 6 Zeichen. Deine Sitzung bleibt auf diesem Gerät gespeichert.',
      rememberMe: 'Auf diesem Gerät angemeldet bleiben',
      submitLogin: 'Zum Mitgliederbereich',
      submitRegister: 'Konto erstellen',
      submitReset: 'Link senden',
      submitting: 'Bitte warten...',
      forgotPasswordBtn: 'Passwort vergessen?',
      backToLoginBtn: 'Zurück zur Anmeldung',
      resetSuccess: 'Link zum Zurücksetzen wurde gesendet. Bitte prüfe dein Postfach.',
      cloudPromise: 'Deine Favoriten, Tagespläne, besuchten Orte, eigenen Spots und gespeicherten Sätze bleiben dauerhaft synchronisiert.',
      showPasswordAria: 'Passwort anzeigen',
      hidePasswordAria: 'Passwort verbergen',
      providerDisabledTitle: 'E-Mail/Passwort in der Firebase Console aktivieren',
      providerDisabledBody: 'Die Anmeldung per E-Mail/Passwort ist in deinem Firebase-Projekt noch deaktiviert. Öffne Firebase Authentication → Sign-in method → E-Mail/Passwort aktivieren und versuche es erneut.',
      providerDisabledLink: 'Firebase-Anmeldeanbieter öffnen',
      errInvalidEmail: 'Bitte gib eine gültige E-Mail-Adresse ein.',
      errWeakPassword: 'Das Passwort muss mindestens 6 Zeichen lang sein.',
      errEmailInUse: 'Diese E-Mail ist bereits registriert. Wechsle zu Anmelden.',
      errInvalidCredentials: 'E-Mail oder Passwort falsch. Bitte überprüfe deine Eingaben.',
      errTooManyRequests: 'Zu viele Versuche. Bitte warte einen Moment.',
      errGeneric: 'Anmeldung konnte nicht abgeschlossen werden.',
      switchToRegisterHint: 'Noch kein Konto? Mit diesen Daten direkt registrieren →',
    },
    memberPanel: {
      kicker: 'Mitgliederbereich',
      guestBannerTitle: 'Speichere deine Bali-Favoriten & Reisedaten dauerhaft',
      guestBannerBody: 'Melde dich mit E-Mail und Passwort an oder erstelle ein Konto, damit Favoriten, Reiseplan, besuchte Orte und Übersetzungen immer verfügbar bleiben.',
      guestLoginBtn: 'Anmelden',
      guestRegisterBtn: 'Registrieren',
      cloudActiveBadge: 'Cloud-Sync aktiv',
      memberSince: (date) => `Mitglied seit ${date}`,
      signOutBtn: 'Abmelden',
      statFavorites: 'Favoriten',
      statVisited: 'Besuchte Orte',
      statItineraryDays: 'Geplante Tage',
      statSavedItems: 'Sätze & Eigene Orte',
      statExpenses: 'Reiseausgaben',
      statStopsSub: (stops) => `${stops} geplante Stopps`,
      statExplorePctSub: (pct) => `${pct}% der Insel entdeckt`,
      statSavedSub: (translations, custom) => `${translations} Sätze · ${custom} eigene`,
      tabFavorites: 'Favoriten',
      tabExpenses: 'Reisebudget',
      tabOverview: 'Übersicht & Weiter',
      tabProfile: 'Profil & Einstellungen',
      favoritesTitle: 'Deine Bali-Favoriten',
      favoritesSubtitle: 'Alle mit Herz markierten Tempel, Strände und Restaurants – direkt bereit für deinen Tagesplan.',
      favoritesSearchPlaceholder: 'Favoriten durchsuchen...',
      favoritesEmptyTitle: 'Noch keine Favoriten',
      favoritesEmptyBody: 'Tippe auf das Herz-Symbol eines Bali-Orts, um deine persönliche Merkliste aufzubauen.',
      favoritesExploreBtn: '114 Bali-Orte entdecken',
      favoritesQuickPickTitle: 'Beliebte Highlights für deine Favoriten',
      removeFavorite: 'Aus Favoriten entfernen',
      addToDaySelect: 'Zu Tag hinzufügen...',
      addedToDayToast: (dayTitle) => `Zu „${dayTitle}“ hinzugefügt`,
      overviewResumeTitle: 'Nahtlos weitermachen',
      overviewResumeSubtitle: 'Alle Änderungen an Favoriten, Reisetagen, Besucht-Tagebuch und Übersetzungen werden in deinem Konto gespeichert.',
      overviewItineraryTitle: 'Aktiver Tagesplan',
      overviewOpenItinerary: 'Reiseplaner öffnen',
      overviewRegionsTitle: 'Bali-Regionen im Überblick (9 Regionen)',
      overviewRegionCounts: (favs, visited, total) => `${favs} Fav · ${visited}/${total} besucht`,
      overviewSavedPhrasesTitle: 'Gespeicherte Sätze',
      overviewOpenTranslator: 'Übersetzer öffnen',
      overviewCustomSpotsTitle: 'Deine eigenen Orte',
      overviewNoCustomSpots: 'Noch keine eigenen Orte angelegt.',
      overviewNoPhrases: 'Noch keine Sätze gespeichert.',
      profileTitle: 'Mitgliederprofil & Reiseziele',
      profileSubtitle: 'Passe deinen Anzeigenamen, dein Reiseziel und deine Bali-Daten an.',
      displayNameLabel: 'Anzeigename',
      travelBioLabel: 'Reisenotiz / Ziel',
      travelBioPlaceholder: 'z. B. Herbst-Bali-Route: Surfen, Tempel & Ubud-Küche',
      preferredRegionLabel: 'Lieblingsregion auf Bali',
      preferredRegionNone: 'Keine Auswahl',
      tripStartLabel: 'Reisebeginn',
      tripEndLabel: 'Reiseende',
      saveProfileBtn: 'Profil speichern',
      savingProfileBtn: 'Wird gespeichert...',
      profileSavedToast: 'Profil erfolgreich gespeichert.',
      securitySectionTitle: 'Konto & Datensicherung',
      accountEmailLabel: 'Registrierte E-Mail',
      sendResetBtn: 'Passwort-Reset per E-Mail senden',
      resetSentToast: 'Link zum Zurücksetzen an deine E-Mail gesendet.',
      changePasswordTitle: 'Passwort ändern',
      currentPasswordLabel: 'Aktuelles Passwort',
      newPasswordLabel: 'Neues Passwort (mind. 6 Zeichen)',
      changePasswordBtn: 'Passwort aktualisieren',
      changingPasswordBtn: 'Wird aktualisiert...',
      passwordChangedToast: 'Passwort erfolgreich aktualisiert.',
      wrongCurrentPasswordErr: 'Das aktuelle Passwort ist falsch.',
      exportBackupBtn: 'Reise-Backup laden (JSON)',
      exportBackupHint: 'Exportiere alle Favoriten, Reisetage, Notizen und Übersetzungen als Datei.',
    },
    expenseCalc: {
      title: 'Reisebudget & Tour-Rechner',
      subtitle: 'Erfasse Essen, Transport, Unterkunft, Transfer und Touren pro Land mit automatischer IDR-, EUR- & USD-Umrechnung.',
      refreshRates: 'Kurse aktualisieren',
      rateLiveLabel: 'Live-Kurs',
      rateRefLabel: 'Ref-Kurs',
      allCountriesBtn: 'Alle Länder',
      addCountryBtn: 'Land hinzufügen',
      countryNamePlaceholder: 'Land (z. B. Vietnam, Portugal)',
      createCountryBtn: 'Hinzufügen',
      addExpenseHeading: (country) => `Ausgabe erfassen — ${country}`,
      amountLabel: 'Betrag',
      currencyLabel: 'Währung',
      descriptionLabel: 'Kurze Notiz (optional)',
      descriptionPlaceholder: 'z. B. Warung-Abendessen, Roller...',
      dateLabel: 'Datum',
      addBtn: 'Speichern',
      errInvalidAmount: 'Bitte gib einen gültigen Betrag über 0 ein.',
      autoConvertPreview: 'Automatisch gespeichert als',
      autoConvertHint: 'Gib einen Preis in IDR oder Landeswährung ein — EUR und USD werden automatisch berechnet und gespeichert.',
      chartTitle: 'Ausgabenverteilung',
      totalLabel: 'Gesamt',
      perPersonLabel: (people) => `Pro Person (÷${people})`,
      splitLabel: 'Aufteilen',
      insightLine: (dailyEur, topCategory, topPct) => `Tagesdurchschnitt: ${dailyEur} · Höchster Posten: ${topCategory} (${topPct}%)`,
      budgetGoalLabel: 'Länderbudget',
      overBudgetLabel: (overBy) => `+${overBy} drüber`,
      categoryBreakdownTitle: 'Kategorien (Klick zum Filtern)',
      clearFilterBtn: 'Alle zeigen',
      tableTitle: 'Erfasste Ausgaben',
      exportCsvBtn: 'CSV laden',
      emptyTitle: 'Noch keine Ausgaben gespeichert',
      emptyBody: 'Wähle oben eine Kategorie und gib einen Betrag ein — EUR & USD werden automatisch mitgespeichert.',
      colItem: 'Kategorie & Notiz',
      colIdr: 'IDR (Rp)',
      deleteAria: 'Ausgabe löschen',
      summaryCountriesTitle: 'Ausgaben-Grafiken pro Land',
      summaryCountriesEmpty: 'Erfasse deine Reisekosten pro Land, um hier übersichtliche Länder-Grafiken zu vergleichen.',
      openCalculatorBtn: 'Rechner öffnen',
      countryCountLabel: (count) => `${count} Länder`,
      entriesUnit: 'Einträge',
      inspectCountryBtn: 'Länder-Grafik & Tabelle öffnen',
      categories: {
        food: 'Essen',
        transport: 'Transport',
        accommodation: 'Unterkunft',
        transfer: 'Transfer',
        tour: 'Tour',
      },
    },
  },

  tr: {
    brand: {
      name: 'For Melly',
      pageTitle: 'For Melly — Bali Seyahat Rehberi',
      footerTagline: 'Bali, Endonezya Seyahat Rehberi',
      syncedWithGoogle: 'Üye hesabınızla bulutta eşitlendi',
      signInToSync: 'Verilerinizi saklamak için e-posta ile giriş yapın',
      emergency112: 'Acil 112',
    },
    nav: {
      mainAria: 'Ana gezinme',
      mobileAria: 'Mobil gezinme',
      explore: 'Keşfet',
      translator: 'Çevirmen',
      itinerary: 'Rota Planı',
      myTrip: 'Seyahatim',
      visited: 'Ziyaretler',
      emergency: 'Acil Durum',
      memberPanel: 'Üye Paneli',
      favorites: 'Favoriler',
      visitedSub: 'Günlük ve puanlar',
      emergencySub: 'Çevrimdışı 112 ve hastaneler',
      swipeHint: 'Kaydır veya dokun',
      signIn: 'Giriş Yap',
      signingIn: 'Giriş yapılıyor...',
      signingOut: 'Çıkış yapılıyor...',
      signOutPrefix: 'Çıkış',
      accountFallback: 'Üye',
    },
    common: {
      close: 'Kapat',
      cancel: 'Vazgeç',
      save: 'Kaydet',
      saved: 'Kayıtlı',
      favorite: 'Favori',
      favorited: 'Favorilerde',
      all: 'Tümü',
      copy: 'Kopyala',
      copied: 'Kopyalandı',
      listen: 'Dinle',
      speaking: 'Okunuyor...',
      map: 'Harita',
      hoursShort: 'sa',
      hoursExplore: 'sa keşif',
      retry: 'Tekrar Dene',
      syncing: 'Bali seyahat verileriniz eşitleniyor...',
      quotaBannerPre: 'Google Maps API kotası aşıldı. Kendi Google Cloud projenizi bağlamak için ',
      quotaBannerLink: 'Google Maps AI Studio rehberini inceleyin',
      authPopupBlocked: 'Oturum işlemi tamamlanamadı, lütfen tekrar deneyin.',
      authNetworkError: 'Üyelik servisine ulaşılamadı. İnternet bağlantınızı kontrol edip tekrar deneyin.',
      authGenericError: 'Giriş işlemi tamamlanamadı.',
      syncQuotaError: 'Günlük ücretsiz bulut kotasına ulaşıldı. Yerel çevrimdışı kayıt çalışmaya devam eder; bulut kotası her gün yenilenir.',
      syncPermissionError: 'Bulut senkronizasyon yetkisi doğrulanamadı. Çıkış yapıp tekrar giriş yapmayı deneyin.',
      syncGenericError: 'Bulut veritabanıyla senkronizasyon kurulamadı.',
    },
    hero: {
      kicker: 'For Melly · Bali Seyahat Rehberi ve Yol Arkadaşı',
      headline: 'Uluwatu falezlerinden Batı Bali’ye tüm adayı bölge bölge keşfet',
      subtitle: '9 Bali bölgesinde tapınaklar, ödüllü restoranlar, bakir plajlar, şelaleler ve gizli köyler—her mekanın kendi tarihçe ve fiziksel detay sayfası, canlı Google Haritası ve yaratıcı stüdyosuyla tek yerde.',
      ctaExplore: 'Bölgeleri Keşfet',
      ctaItinerary: 'Günlük Rota Oluştur',
      ctaEmergency: 'Çevrimdışı Acil Rehber',
      statSpots: 'Bali Noktası',
      statRegions: 'Bölge Rehberi',
      statCategories: 'Detaylı Kategori',
      imageAlt: 'Sisli gece ormanında sıcak kehribar fenerlerle aydınlanan oymalı Bali taş tapınak pavyonu',
      imageCaption: 'Tanrılar Adası’nda akşam ışığı',
      addCustomSpot: 'Özel Mekan Ekle',
    },
    commandDeck: {
      ariaLabel: 'Bali seyahat komuta merkezi',
      quickTranslatorTitle: 'Hızlı Bali Çevirici',
      indonesian: 'Endonezce',
      balinese: 'Balice',
      quickPlaceholder: 'Örn: Uluwatu Tapınağı ne kadar?',
      quickInputAria: 'Hızlı çevrilecek ifade',
      translateBtn: 'Çevir',
      quickSamples: ['Acısız olsun lütfen', 'Sörf plajı nerede?', 'Çok teşekkür ederim'],
      translatorFooterHint: 'Detaylı çeviri ve kayıtlı ifadeler',
      openFullTranslator: 'Tam Çevirmen',
      currencyTitle: 'IDR Döviz ve Bali Saati',
      idrLabel: 'Endonezya Rupisi (IDR)',
      equivalentLabel: 'Karşılık',
      targetCurrencyAria: 'Para birimi seçin',
      swapDirectionAria: 'Çeviri yönünü tersine çevir',
      currencyNames: {
        EUR: 'Euro',
        USD: 'ABD Doları',
        TRY: 'Türk Lirası',
        GBP: 'İngiliz Sterlini',
        AUD: 'Avustralya Doları',
      },
      benchmarks: [
        { idr: 50000, label: '50 bin · Warung yemeği' },
        { idr: 150000, label: '150 bin · Günlük motor' },
        { idr: 650000, label: '650 bin · Özel şoför' },
      ],
      periodMorning: 'Altın sabah saatleri · pirinç terasları ve şelaleler için ideal',
      periodMidday: 'Öğle güneşi · plaj kulüpleri ve gölgeli kafeler için ideal',
      periodGolden: 'Altın saat penceresi · falezlerde gün batımı ~18:15 WITA',
      periodEvening: 'Ada akşamı · yerel warunglar ve gece pazarları zamanı',
      periodFallback: 'Gün batımı penceresi ~18:15 WITA',
      rotatingIslandNotes: [
        'Uluwatu falezleri · Kecak Ateş Dansı gün batımına yakın (~18:00 WITA) başlar',
        'Sabah ritüeli · kaldırımlardaki taze Canang Sari çiçek sunularına basmamaya özen gösterin',
        'Jimbaran Koyu · akşam kumsalda gün batımına karşı taze ızgara deniz ürünleri zamanı',
        'Erken çıkış tüyosu · Tegallalang ve şelalelere 07:30’da yola çıkmak trafiği azaltır',
        'Nakit notu · tapınak gişeleri ve warunglar için 50 bin ve 100 bin IDR bulundurun',
        'Gianyar & Sanur · gece pazarlarında taze Nasi Campur ve Sate Lilit tadabilirsiniz',
        'Canggu & Seminyak · akşam trafiğinde Grab veya Gojek scooter çok hızlı çözüm sunar',
        'Sanur Limanı · Nusa Penida hızlı tekneleri en sakin denizde 07:30–08:30 arası kalkar',
        'Tapınak görgüsü · kutsal Pura girişlerinde diz altı sarong ve bel kuşağı takılır',
        'Resif koruması · Penida ve doğu koylarında mercan dostu mineral güneş kremi seçin',
        'Yerel mola · yoğun Bali Kopi Tubruk kahvesini taze mangosten veya salak ile deneyin',
      ],
      nextIslandNoteAria: 'Sonraki Bali notunu göster',
      tripTitle: 'Bali Seyahatiniz',
      visitedRatioSuffix: 'gezildi',
      regionsProgress: (r, d) => `9 bölgeden ${r} bölge keşfedildi · ${d} gün planlandı`,
      day1Prefix: '1. Gün · ',
      dayNumberLabel: (n) => `${n}. Gün`,
      dayStopsCount: (n) => `${n} durak`,
      prevDayAria: 'Önceki gezi günü',
      nextDayAria: 'Sonraki gezi günü',
      emptyDayStopsHint: 'Bu güne henüz durak eklenmemiş — Planlayıcı’dan mekan ekleyebilirsiniz.',
      noPlannedDay: 'Henüz planlanmış gün yok',
      emptyStopsHint: 'Rota Planlayıcı’da kayıtlı mekanları günlük programınıza sürükleyip bırakabilirsiniz.',
      visitedJournalBtn: 'Ziyaret Günlüğü',
      openPlannerBtn: 'Planlayıcıyı Aç',
      translateError: 'İfade çevrilemedi.',
      speakNormal: 'Normal',
      speakSlow: 'Yavaş',
      speakingNow: 'Okunuyor…',
      pronunciationGuideTitle: (langLabel) => `${langLabel} Telaffuzu`,
      tipSectionTitle: 'Telaffuz ve Yerel İpucu',
    },
    weather: {
      title: 'Bali Hava ve Sörf',
      zonesAria: 'Bali hava ve sörf bölgeleri',
      refreshAria: 'Hava ve sörf durumunu yenile',
      unavailableTitle: 'Hava durumu geçici olarak alınamadı',
      feelsLike: 'Hissedilen',
      sunset: 'Gün Batımı',
      waveHeight: 'Dalga Yüksekliği',
      swellPeriod: 'Dalga Periyodu',
      wind: 'Rüzgâr',
      seaTempHumidity: 'Deniz Suyu / Nem',
      humidity: 'Nem',
      rainNow: 'Yağış (Şu an)',
      sunrise: 'Gün Doğumu',
      cachedNoticePrefix: 'Son alınan veri gösteriliyor',
      defaultAdvisory: 'Open-Meteo canlı Bali hava ve Hint Okyanusu dalga verisi.',
      exploreRegionSuffix: 'Keşfet',
      secShort: 'sn',
      kmhShort: 'km/s',
      fetchError: 'Canlı Bali hava verisine şu an ulaşılamıyor.',
    },
    surprise: {
      kicker: 'Şaşırt Beni · Kaydırmalı Bali Keşif Slaytı',
      heading: 'Kaydırarak Bali’deki Sıradaki Durağını Keşfet',
      subtitle: (n) =>
        `9 bölgedeki ${n} mekan arasında yana kaydırarak gez veya kategori seçip sürpriz düğmesine bas.`,
      shuffleBtn: 'Beni Şaşırt',
      prevAria: 'Önceki mekan slaytı',
      nextAria: 'Sonraki mekan slaytı',
      dragHint: 'Diğer mekana geçmek için yana kaydır veya sürükle',
      moodAll: (n) => `Tüm Mekanlar (${n})`,
      moodTemples: 'Tapınak & Tarih',
      moodDining: 'Restoran & Lezzet',
      moodBeaches: 'Plaj & Sörf',
      moodNature: 'Şelale & Doğa',
      moodHidden: 'Gizli Rotalar',
      physicalScale: 'Fiziksel Ölçek & Yapı',
      admissionTime: 'Giriş & İdeal Saat',
      openDetail: 'Mekan Sayfasını Aç',
      addToItinerary: 'Rotaya Ekle',
      addedToDay: (d) => `${d} gününe eklendi`,
      nextSpotBtn: 'Sonraki Mekan →',
      slideOf: (cur, tot) => `${cur} / ${tot}`,
    },
    explore: {
      filtersAria: 'Bölge geçişi ve mekan filtreleri',
      searchPlaceholder: 'Plaj, tapınak, restoran ara...',
      searchAria: 'Bali mekanlarında ara',
      unvisitedOnly: 'Sadece Gezilmemişler',
      emptyTitle: 'Bu filtrelere uygun Bali noktası bulunamadı',
      emptySubtitle: 'Tüm 9 bölge rehberini görmek için aramayı veya kategori filtresini temizleyin.',
      resetFilters: 'Filtreleri Sıfırla',
      visitedCountSuffix: 'gezildi',
      transportLabel: 'Ulaşım:',
      regionSpotlight: 'Bölge Öne Çıkanı',
      visitedBadge: 'Gezildi',
      markVisited: 'Gezildi İşaretle',
      markShort: 'İşaretle',
      inspectSpot: 'Mekanı İncele',
      inspectShort: 'İncele',
      modalTitle: 'Özel Bali Mekanı Ekle',
      modalCloseAria: 'Pencereyi kapat',
      fieldName: 'Mekan Adı',
      fieldNamePlaceholder: 'Örn: Mana Uluwatu veya Seniman Coffee Studio',
      fieldRegion: 'Bölge',
      fieldCategory: 'Kategori',
      fieldAddress: 'Google Maps için Semt / Cadde (isteğe bağlı)',
      fieldAddressPlaceholder: 'Örn: Jl. Pantai Suluban, Pecatu',
      fieldHours: 'Tahmini Saat',
      fieldNote: 'Kısa Not',
      fieldNotePlaceholder: 'Neden gitmek istediğinizi veya ne sipariş edeceğinizi yazın...',
      submitSpot: 'Mekanı Kaydet',
      customShortFallback: (r) => `Bali ${r} bölgesinde kişisel olarak kaydedilen nokta.`,
      customDescFallback: (r) => `${r} listenize eklendi. Canlı yol tarifi için mekan sayfasını açabilirsiniz.`,
      customBestTime: 'Esnek',
      customEtiquette: 'Yerel çalışma saatlerini kontrol edin ve tapınak girişlerinde özenli giyinin.',
      customPhraseMeaning: (name) => `Lütfen beni ${name} konumuna götürün.`,
      openRegionBtn: 'Bölgeyi Aç',
      closeRegionBtn: 'Kapat',
      regionSpotsCount: (n) => `${n} mekan`,
      scrollRegionsLeftAria: 'Bölgeleri sola kaydır',
      scrollRegionsRightAria: 'Bölgeleri sağa kaydır',
      regionDirectoryTitle: 'Bali Bölge Kategorileri',
      regionDirectoryHint: 'Mekanları görmek için dilediğiniz bölge kategorisine dokunun.',
      hubTitle: 'Bali Keşif Merkezi',
      hubSubtitle: 'Dilediğiniz bölgeyi ve mekan kategorisini tek tıkla birlikte seçerek anında süzün.',
      tabRegions: '9 Bölge',
      tabCategories: 'Kategoriler',
      allBaliLabel: 'Tüm Bali',
      allBaliSub: '9 bölgenin tamamı',
      activeRegionPrefix: 'Bölge',
      activeCategoryPrefix: 'Kategori',
      showingCount: (n) => `${n} mekan`,
      narrowByCategory: 'Kategoriye göre daralt',
      narrowByRegion: 'Bölgeye göre daralt',
      backToHub: 'Keşif Merkezi',
      quickBarAria: 'Hızlı bölge ve kategori değiştirici',
      clearOneAria: (label) => `${label} filtresini kaldır`,
    },
    spotDetail: {
      backToAll: 'Tüm Bali Mekanlarına Dön',
      viewOnGoogleMaps: 'Burayı Google Maps’te Gör',
      markedVisited: 'Gezildi İşaretli',
      markVisited: 'Gezildi İşaretle',
      addToDayLabel: 'Rotaya ekle:',
      dayPrefix: (n) => `${n}. Gün`,
      addedToDay: (d) => `${d} gününe eklendi`,
      openingHours: 'Açılış Saatleri',
      admissionBudget: 'Giriş / Tahmini Bütçe',
      bestTime: 'En İdeal Zaman',
      dressCode: 'Giyim ve Hazırlık',
      historyKicker: 'Tarihçe ve Kültürel Bağlam',
      historyHeading: 'Mekanın Hikâyesi ve Önemi',
      highlightsHeading: 'Öne Çıkan Özellikler',
      etiquetteTitle: 'Yerel Görgü ve Saha İpucu',
      usefulPhraseTitle: 'Burada İşe Yarar İfade',
      listenIndonesian: 'Endonezce Telaffuzu Dinle',
      physicalKicker: 'Fiziksel ve Mimari Profil',
      physicalHeading: 'Teknik ve Coğrafi Veriler',
      eraLabel: 'Dönem / Kuruluş',
      physicalStructureLabel: 'Fiziksel Yapı',
      scaleElevationLabel: 'Ölçek ve Rakım',
      architectureGeologyLabel: 'Mimari ve Jeoloji',
      accessDifficultyLabel: 'Erişim Zorluğu',
      coordinatesLabel: 'Koordinatlar',
      nearbyDiningKicker: 'Yakındaki Restoranlar ve Warunglar',
      nearbyDiningHeading: 'Bu Mekan Çevresinde Nerede Yenir?',
      nearbySpotsKicker: 'Mesafeye Göre Sıralı Çevre Keşfi',
      nearbySpotsHeading: 'Yakındaki Diğer Bali Durakları',
      mapKicker: 'Canlı Konum ve Çevre Haritası',
      mapHeading: 'Harita Üzerinde Konum ve Yakın Noktalar',
      mapSubtitle: 'Sarı işaret bu mekanı, zümrüt işaretler ise en yakın restoran, tapınak ve durakları gösterir.',
      mapFallbackText: 'Etkileşimli harita şu an yüklenemedi. Aşağıdaki düğmeden konumu doğrudan Google Maps’te açabilirsiniz.',
      openSpotPage: 'Mekan Sayfasını Aç',
      mapViewRoad: 'Harita',
      mapViewSatellite: 'Uydu',
      expandMap: 'Büyüt',
      collapseMap: 'Tam Ekranı Kapat',
      pinnedLiveLabel: 'Google Maps üzerinde canlı işaretli',
      focusOnMainSpot: 'Bu mekana odakla',
    },
    studio: {
      kickerPrefix: 'Yaratıcı Bali Stüdyosu',
      heading: 'Bu Mekan İçin Video, Müzik ve Katmanlı Kartpostal Üret',
      subtitle: 'Mekanın atmosferini önceden hissetmek için 8 saniyelik video, kendi fotoğrafınızdan canlandırma, Bali esintili müzik veya düzenlenebilir katmanlı SVG kartpostal oluşturun.',
      tabTextVideo: 'Metinden Video',
      tabImageVideo: 'Fotoğraftan Video',
      tabMusic: 'Mekana Özel Müzik',
      tabSvg: 'Katmanlı Kartpostal',
      scenePromptLabel: 'Video Sahne Tarifi',
      aspectRatio: 'En-Boy Oranı',
      landscape: '16:9 Yatay',
      portrait: '9:16 Dikey',
      generatingVideo: '8 sn Sinematik Video Üretiliyor...',
      generateVideoBtn: 'Metinden Video Üret',
      downloadVideo: 'Videoyu İndir (.mp4)',
      videoWaiting: 'Sahne kareleri işleniyor (yaklaşık 20–60 saniye sürebilir)...',
      videoPlaceholder: (name) => `${name} için sinematik önizleme videonuz burada oynatılacak.`,
      uploadPhotoLabel: 'Canlandırılacak Fotoğrafı Yükleyin',
      chooseAnotherPhoto: 'Başka Fotoğraf Seç',
      selectPhotoTitle: 'Cihazınızdan bir fotoğraf seçin',
      selectPhotoHint: 'JPEG, PNG veya WebP · En fazla 8 MB',
      motionPromptLabel: 'Hareket ve Kamera Yönlendirmesi',
      animatingPhoto: 'Fotoğraf Canlandırılıyor...',
      animatePhotoBtn: 'Fotoğrafı Videoya Dönüştür',
      downloadAnimation: 'Canlandırmayı İndir (.mp4)',
      imgVideoWaiting: 'Yüklediğiniz fotoğraf videoya dönüştürülüyor...',
      imgVideoPlaceholder: 'Kendi seyahat fotoğrafınızı yükleyip 8 saniyelik hareketli bir anıya dönüştürün.',
      musicPromptLabel: 'Müzik Tarzı ve Atmosfer Tarifi',
      trackLength: 'Parça Uzunluğu',
      clip30s: '30 sn Klip',
      fullTrack: 'Tam Parça',
      composingMusic: 'Bali Müziği Besteleniyor...',
      composeMusicBtn: 'Mekana Özel Müzik Bestele',
      composedBadge: 'Bestelendi',
      soundtrackSuffix: 'Atmosfer Müziği',
      downloadBtn: 'İndir',
      lyricsHeading: 'Üretilen Sözler / Yapı Notları',
      musicWaiting: 'Lyria ses motoru mekana özel bestenizi oluşturuyor...',
      musicPlaceholder: 'Gamelan, suling flütü ve tropikal tınılarla bu mekana özel müzik besteleyin.',
      svgPromptAria: 'Katmanlı kartpostal tasarım tarifi',
      generatingLayers: 'Katmanlar Üretiliyor...',
      generatePostcardBtn: 'Katmanlı Kartpostal Üret',
      layersSummary: (l, t) => `${l} düzenlenebilir katman · ${t} metin alanı`,
      downloadSvgBtn: 'Düzenlenmiş .SVG İndir',
      svgWaiting: 'Vektörel katmanlar ayrıştırılıyor...',
      svgPlaceholder: 'Katmanlı kartpostal üretildikten sonra katmanları gizleyebilir, sıralayabilir, renk ve metinleri canlı değiştirebilirsiniz.',
      layerManagerTitle: 'Katman Yöneticisi (Aç/Kapat, Sırala, Renklendir)',
      layerManagerEmpty: 'Önce yukarıdan bir katmanlı kartpostal üretin.',
      liveTextEditing: 'Canlı Metin Düzenleme',
      invalidImageFormat: 'Lütfen JPEG, PNG veya WebP formatında bir fotoğraf seçin.',
      imageTooLarge: 'Fotoğraf boyutu en fazla 8 MB olmalıdır.',
      videoError: 'Video üretimi başarısız oldu.',
      imgVideoError: 'Fotoğraf canlandırma başarısız oldu.',
      musicError: 'Müzik üretimi başarısız oldu.',
      svgError: 'Katmanlı kartpostal üretimi başarısız oldu.',
    },
    translator: {
      kicker: 'Yazılı Çeviri ve Telaffuz Dinleme · Endonezce ve Balice',
      heading: 'Bali Seyahat Çevirmeni',
      subtitle: 'Bahasa Indonesia ve Basa Bali dillerine doğal çeviri, hece hece telaffuz, yerel görgü ipucu ve sesli telaffuz dinleme.',
      toneLabel: 'Üslup',
      tonePolite: 'Kibar',
      toneCasual: 'Günlük',
      toneFormal: 'Resmi',
      liveMode: 'Anlık çeviri',
      swapAria: 'Dilleri değiştir',
      sourceLabel: 'Kaynak Dil',
      targetLabel: 'Hedef Dil',
      inputPlaceholder: 'Şoför, warung, tapınak veya pazar için bir cümle yazın...',
      clearAria: 'Metni temizle',
      translateNow: 'Çevir',
      translating: 'Çevriliyor...',
      charsCount: (n) => `${n} / 1.500`,
      quickPromptsTitle: 'Hazır Bali İfadeleri',
      quickPrompts: [
        {
          label: 'Warung siparişi',
          text: 'Afedersiniz, fıstıksız Nasi Campur ve taze genç hindistan cevizi alabilir miyim?',
        },
        {
          label: 'Şoförle duraklama',
          text: 'Merhaba, Ubud’a dönerken yol üzerindeki yerel bir kahve bahçesinde durabilir miyiz?',
        },
        {
          label: 'Tapınak görgüsü',
          text: 'Günaydın! Bu avlunun dışından fotoğraf çekmem saygılı olur mu?',
        },
        {
          label: 'Pazar pazarlığı',
          text: 'Bu el dokuması sarong çok güzel. İki tane alırsam son fiyatınız ne olur?',
        },
      ],
      resultPlaceholder: 'Endonezce/Balice çeviri, hece telaffuzu ve kültürel ipucu için soldan bir ifade yazın veya hazır örnek seçin.',
      phoneticLabel: 'Okunuş',
      literalLabel: 'Kelime anlamı',
      localAltLabel: 'Yerel Balice / Endonezce karşılığı',
      culturalTipLabel: 'Bali kültürel ipucu',
      showLargeCard: 'Büyük Kart Göster',
      savePhrase: 'İfadeyi Kaydet',
      savedPhrasesHeading: 'Kayıtlı Seyahat İfadeleri',
      savedPhrasesSubtitle: 'Cihazınızda saklanır ve Google ile giriş yaptığınızda eşitlenir.',
      noSavedTitle: 'Henüz kayıtlı ifade yok',
      noSavedSubtitle: 'Yukarıda bir cümle çevirip “İfadeyi Kaydet” düğmesine basın.',
      deleteSavedAria: 'Kayıtlı ifadeyi sil',
      largeCardAria: 'Tam ekran çeviri kartı',
      closeLargeCardAria: 'Tam ekran kartı kapat',
      playPronunciation: 'Telaffuzu Dinle',
      errorFallback: 'Çeviri şu an tamamlanamadı.',
    },
    itinerary: {
      kicker: 'Sürükle-Bırak Gezi Stüdyosu · Çok Duraklı Google Maps Rotaları',
      heading: 'Günlük Rota Planlayıcı',
      subtitle: 'Kaydettiğiniz Bali noktalarını günlük programınıza sürükleyin, sırayı düzenleyin veya tüm günün rotasını tek tıkla Google Maps’te açın.',
      addDayBtn: 'Gün Ekle',
      poolTitle: 'Mekan Havuzu',
      poolSubtitle: 'Herhangi bir mekanı günün üzerine sürükleyin',
      poolSaved: 'Kayıtlı',
      poolAll: 'Tümü',
      noSavedTitle: 'Henüz kayıtlı mekan yok',
      noSavedSubtitle: 'Yukarıdan “Tümü” sekmesine geçin veya Keşfet bölümünden mekan kaydedin.',
      showAllSpotsBtn: 'Tüm Bali Noktalarını Göster',
      plannedTimes: (n) => `Planlandı ×${n}`,
      addToDayPlaceholder: '+ Güne ekle...',
      dayTitlePrefix: (n) => `${n}. Gün`,
      newDayTitle: (n) => `Bali ${n}. Gün`,
      emptyDaysTitle: 'Kendi Bali rotanızı oluşturmaya başlayın',
      emptyDaysSubtitle: 'İlk gezi gününüzü oluşturun ve sol paneldeki mekanları zaman çizelgenize sürükleyin.',
      createDay1Btn: '1. Günü Oluştur',
      stopsCount: (n) => `${n} durak`,
      routeOnMaps: 'Haritada Rota',
      deleteDayAria: (n) => `${n}. günü sil`,
      dropHereActive: 'Bu Bali mekanını buraya eklemek için bırakın',
      dropHereIdle: 'Bu günü planlamak için soldaki mekanları buraya sürükleyin',
      notePlaceholder: 'Saat ipucu, şoför buluşma notu veya kafe molası ekleyin...',
      moveUpAria: 'Durağı yukarı taşı',
      moveDownAria: 'Durağı aşağı taşı',
      removeStopAria: 'Durağı günden çıkar',
    },
    visited: {
      kicker: 'Ada Seyahat Günlüğü · Tarihler, Puanlar ve Notlar',
      heading: 'Ziyaret Edilen Yerler',
      subtitle: 'Bali’de keşfettiğiniz tapınakları, falezleri, plajları ve yaylaları kişisel gezi günlüğünüzde kalıcı olarak saklayın.',
      tabVisited: 'Gezilenler',
      tabRemaining: 'Gezilecekler',
      completedSpots: 'Tamamlanan Nokta',
      exploredRegions: 'Keşfedilen Bölge',
      islandProgress: 'Ada İlerlemesi',
      emptyTitle: 'Henüz gezildi olarak işaretlenen yer yok',
      emptySubtitle: 'Bali’de keşfettiğiniz tapınakları, plajları ve şelaleleri işaretleyerek ziyaret tarihlerini, puanlarınızı ve kişisel anılarınızı kaydedin.',
      browseRemainingBtn: 'Gezilecek Yerlere Göz At',
      visitDateLabel: 'Ziyaret tarihi',
      ratingLabel: 'Puan',
      personalNotesLabel: 'Kişisel gezi notları',
      notesPlaceholder: 'Öne çıkan detayları, yakındaki favori warungları veya bir sonraki sefer için ipuçlarını yazın...',
      removeVisit: 'Ziyareti Kaldır',
      allVisitedTitle: 'Bali listenizdeki tüm noktaları ziyaret ettiniz',
      allVisitedSubtitle: 'Takibe devam etmek için Keşfet sekmesinden yeni özel Bali mekanları ekleyebilirsiniz.',
      markVisited: 'Gezildi İşaretle',
    },
    emergency: {
      kicker: '%100 Çevrimdışı Hazır · İnternet Gerektirmez',
      heading: 'Bali Acil Numaraları ve Çevrimdışı Sözlük',
      subtitle: 'Doğrulanmış Endonezya acil yardım hatları, Bali genelindeki 7/24 uluslararası hastaneler ve cihazınızda çevrimdışı saklanan temel sağlık ile güvenlik cümleleri.',
      call112Btn: '112’yi Ara (Endonezya Acil)',
      contactsHeading: 'Acil Numaralar ve 7/24 Hastaneler',
      contactsSubtitle: 'Doğrudan aramak için herhangi bir numaraya dokunun veya hastane konumunu Google Maps’te açın.',
      regionPrefix: 'Bölge:',
      callBtn: 'Ara',
      phrasebookHeading: 'Çevrimdışı Sağlık ve Temel Endonezce Cümleler',
      phrasebookSubtitle: 'Doktora, eczacıya, şoföre veya görevliye büyük puntolu Endonezce metni göstermek için “Kartı Göster” düğmesini kullanın.',
      searchPlaceholder: 'Belirti, alerji, eczane, polis veya Endonezce kelime ara...',
      searchAria: 'Çevrimdışı acil durum cümlelerinde ara',
      noPhraseMatch: 'Eşleşen çevrimdışı cümle bulunamadı',
      showAllPhrasesBtn: 'Tüm Cümleleri Göster',
      urgentTag: 'Acil',
      balineseLabel: 'Balice:',
      showCardBtn: 'Kartı Göster',
      flashcardAria: 'Acil durum ifade kartı',
      closeFlashcardAria: 'İfade kartını kapat',
      playPronunciation: 'Telaffuzu Çal',
    },
    chat: {
      title: 'Yerel Bali Uzmanı',
      subtitleDefault: 'Rota, restoran, tapınak ve gizli nokta rehberi',
      contextPrefix: 'Bağlam:',
      welcome: 'Om Swastiastu! Ben yerel Bali rehberinizim. 9 bölgede rota planı, en iyi restoranlar, tapınak görgü kuralları, gizli şelaleler veya bütçe (IDR) hakkında ne sormak istersiniz?',
      resetDefault: 'Yeni sohbet başlatıldı. Bali rotanız, restoran önerileri veya gizli duraklar için hazırım!',
      resetWithSpot: (name) => `Yeni sohbet başlatıldı. Şu an incelediğiniz "${name}" mekanı veya Bali’nin herhangi bir bölgesi hakkında bana soru sorabilirsiniz.`,
      responseModeLabel: 'Yanıt Modu',
      modes: [
        { id: 'fast', label: 'Hızlı', hint: 'Anlık Canlı AI yanıtı' },
        { id: 'balanced', label: 'Dengeli', hint: 'Detaylı Canlı AI rehberi' },
        { id: 'local', label: 'Yerel Rehber', hint: 'Anında 114 mekanlık çevrimdışı rehber' },
      ],
      typing: 'Bali rehberi yazıyor...',
      quickQuestionsLabel: 'Hızlı Sorular',
      defaultPrompts: [
        'Ubud ve Doğu Bali için 3 günlük dengeli rota öner',
        'Seminyak ve Canggu’da mutlaka gidilecek 4 restoran?',
        'Tapınaklara girerken dikkat etmem gereken görgü kuralları neler?',
      ],
      spotPrompts: (spotName, regionLabel) => [
        `${spotName} için en iyi ziyaret saati ve ulaşım tüyosu nedir?`,
        `${spotName} yakınında önereceğin 2 restoran veya warung?`,
        `${regionLabel} bölgesinde 1 günlük ideal rota çıkar.`,
      ],
      inputPlaceholder: 'Bali hakkında bir soru sorun...',
      inputAria: 'Bali rehberine mesaj yazın',
      sendAria: 'Mesajı gönder',
      resetAria: 'Sohbeti sıfırla',
      closeAria: 'Bali rehberi sohbetini kapat',
      openAria: 'Yerel Bali Uzmanı sohbet rehberini aç',
      closeLabel: 'Rehberi Kapat',
      launcherLabel: 'Bali Rehberi',
      unreachableError: 'Canlı AI servisine şu an ulaşılamıyor.',
      sourceAiLabel: 'Canlı AI',
      sourceLocalLabel: '114 Mekan Yerel Rehber',
      aiNoticePrefix: 'Canlı AI şu an beklemede — 114 Mekanlık Yerel Rehber yanıtladı.',
      retryLiveAi: 'Canlı AI’ı Dene',
      openSpotHint: 'Mekanı aç',
      recommendedPlacesLabel: 'Önerilen mekanlar',
    },
    errorBoundary: {
      title: 'Bir sorun oluştu',
      subtitle: 'Bali seyahat verileriniz yüklenirken bir hata meydana geldi. Uygulamayı yenileyerek devam edebilirsiniz.',
      reloadBtn: 'For Melly’yi Yenile',
      fallbackError: 'Beklenmeyen bir hata oluştu.',
    },
    authModal: {
      kicker: 'For Melly · Üyelik Paneli',
      loginTitle: 'Bali planınıza kaldığınız yerden devam edin',
      registerTitle: 'Hemen ücretsiz üye olun',
      resetTitle: 'Şifrenizi sıfırlayın',
      loginSubtitle: 'E-posta ve şifrenizle giriş yapın; favorileriniz, rotalarınız ve tüm notlarınız anında yüklensin.',
      registerSubtitle: 'Sadece e-posta ve şifrenizle veritabanına kolayca kayıt olun; tüm seyahat verileriniz güvenle saklansın.',
      resetSubtitle: 'Kayıtlı e-posta adresinizi girin, şifre yenileme bağlantısını gönderelim.',
      tabLogin: 'Giriş Yap',
      tabRegister: 'Kayıt Ol',
      nameLabel: 'Görünen Ad',
      nameOptional: 'isteğe bağlı',
      namePlaceholder: 'Örn: Melly',
      emailLabel: 'E-posta Adresi',
      emailPlaceholder: 'ornek@mail.com',
      passwordLabel: 'Şifre',
      passwordPlaceholder: 'En az 6 karakter',
      passwordHint: 'En az 6 karakter. Oturumunuz bu cihazda hatırlanır.',
      rememberMe: 'Oturumumu açık tut (beni hatırla)',
      submitLogin: 'Üye Paneline Giriş Yap',
      submitRegister: 'Üye Ol ve Başla',
      submitReset: 'Sıfırlama Bağlantısı Gönder',
      submitting: 'İşlem yapılıyor...',
      forgotPasswordBtn: 'Şifremi unuttum',
      backToLoginBtn: 'Giriş ekranına dön',
      resetSuccess: 'Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.',
      cloudPromise: 'Favorileriniz, günlük rotalarınız, ziyaret notlarınız, özel mekanlarınız ve kayıtlı ifadeleriniz veritabanında saklanır.',
      showPasswordAria: 'Şifreyi göster',
      hidePasswordAria: 'Şifreyi gizle',
      providerDisabledTitle: 'Firebase Konsolda E-posta/Şifre Girişini Etkinleştirin',
      providerDisabledBody: 'Projenizde E-posta/Şifre oturum yöntemi henüz açık değil. Firebase Console → Authentication → Sign-in method bölümünden "Email/Password" seçeneğini etkinleştirip tekrar deneyin.',
      providerDisabledLink: 'Firebase Oturum Ayarlarını Aç',
      errInvalidEmail: 'Lütfen geçerli bir e-posta adresi girin.',
      errWeakPassword: 'Şifre en az 6 karakter olmalıdır.',
      errEmailInUse: 'Bu e-posta adresiyle zaten bir hesap var. Giriş Yap sekmesini kullanın.',
      errInvalidCredentials: 'E-posta veya şifre hatalı. Bilgilerinizi kontrol edip tekrar deneyin.',
      errTooManyRequests: 'Çok fazla deneme yapıldı. Lütfen kısa bir süre bekleyip tekrar deneyin.',
      errGeneric: 'İşlem tamamlanamadı. Lütfen tekrar deneyin.',
      switchToRegisterHint: 'Henüz kayıt olmadınız mı? Bu bilgilerle Kayıt Ol sekmesine geçin →',
    },
    memberPanel: {
      kicker: 'Profesyonel Üye Paneli',
      guestBannerTitle: 'Favorilerinizi ve Bali rotanızı hesabınıza kaydedin',
      guestBannerBody: 'Sadece e-posta ve şifre ile giriş yapın veya kayıt olun; siteye her döndüğünüzde favorileriniz, günlük planlarınız, ziyaret notlarınız ve çevirileriniz kaldığınız yerden devam etsin.',
      guestLoginBtn: 'Giriş Yap',
      guestRegisterBtn: 'Kayıt Ol',
      cloudActiveBadge: 'Veritabanı Eşitleme Aktif',
      memberSince: (date) => `Üyelik: ${date}`,
      signOutBtn: 'Çıkış Yap',
      statFavorites: 'Favori Mekanlar',
      statVisited: 'Gezilen Yerler',
      statItineraryDays: 'Planlanan Günler',
      statSavedItems: 'Çeviri & Özel Mekan',
      statExpenses: 'Toplam Harcama',
      statStopsSub: (stops) => `${stops} planlı durak`,
      statExplorePctSub: (pct) => `Adanın %${pct}’i keşfedildi`,
      statSavedSub: (translations, custom) => `${translations} ifade · ${custom} özel mekan`,
      tabFavorites: 'Favorilerim',
      tabExpenses: 'Hesaplama',
      tabOverview: 'Özet & Devam Et',
      tabProfile: 'Profil & Ayarlar',
      favoritesTitle: 'Favori Bali Mekanlarınız',
      favoritesSubtitle: 'Kalp ile beğendiğiniz tapınak, plaj ve restoranlara tek yerden ulaşın, dilediğiniz güne ekleyin.',
      favoritesSearchPlaceholder: 'Favorilerinizde arayın...',
      favoritesEmptyTitle: 'Henüz favori mekan eklemediniz',
      favoritesEmptyBody: 'Beğendiğiniz herhangi bir Bali mekanında kalp simgesine dokunarak kişisel favori listenizi oluşturun.',
      favoritesExploreBtn: '114 Bali Mekanını Keşfet',
      favoritesQuickPickTitle: 'Hemen Favorilere Ekleyebileceğiniz Öne Çıkanlar',
      removeFavorite: 'Favoriden çıkar',
      addToDaySelect: 'Güne ekle...',
      addedToDayToast: (dayTitle) => `“${dayTitle}” gününe eklendi`,
      overviewResumeTitle: 'Kaldığınız Yerden Devam Edin',
      overviewResumeSubtitle: 'Favorileriniz, günlük rota planlarınız, ziyaret günlüğünüz ve kayıtlı ifadeleriniz üye hesabınızda güvenle saklanır.',
      overviewItineraryTitle: 'Aktif Günlük Rotanız',
      overviewOpenItinerary: 'Rota Planlayıcıyı Aç',
      overviewRegionsTitle: '9 Bali Bölgesi Keşif İlerlemesi',
      overviewRegionCounts: (favs, visited, total) => `${favs} favori · ${visited}/${total} gezildi`,
      overviewSavedPhrasesTitle: 'Kayıtlı Çevirileriniz',
      overviewOpenTranslator: 'Çevirmeni Aç',
      overviewCustomSpotsTitle: 'Özel Eklediğiniz Mekanlar',
      overviewNoCustomSpots: 'Henüz özel mekan eklemediniz.',
      overviewNoPhrases: 'Henüz kayıtlı ifade yok.',
      profileTitle: 'Üye Profili ve Seyahat Tercihleri',
      profileSubtitle: 'Görünen adınızı, Bali seyahat notunuzu ve planlanan tarih aralığınızı güncelleyin.',
      displayNameLabel: 'Görünen Ad',
      travelBioLabel: 'Seyahat Notu / Hedefi',
      travelBioPlaceholder: 'Örn: Ekim 2026 Bali rotası — Uluwatu sörf, Ubud tapınakları ve lezzet durakları',
      preferredRegionLabel: 'Favori Bali Bölgeniz',
      preferredRegionNone: 'Seçilmedi',
      tripStartLabel: 'Seyahat Başlangıç Tarihi',
      tripEndLabel: 'Seyahat Bitiş Tarihi',
      saveProfileBtn: 'Profili Kaydet',
      savingProfileBtn: 'Kaydediliyor...',
      profileSavedToast: 'Profil bilgileriniz veritabanına kaydedildi.',
      securitySectionTitle: 'Hesap ve Veri Yedeği',
      accountEmailLabel: 'Kayıtlı E-posta',
      sendResetBtn: 'Şifre Sıfırlama Bağlantısı Gönder',
      resetSentToast: 'Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.',
      changePasswordTitle: 'Şifre Değiştir',
      currentPasswordLabel: 'Mevcut Şifre',
      newPasswordLabel: 'Yeni Şifre (en az 6 karakter)',
      changePasswordBtn: 'Şifreyi Güncelle',
      changingPasswordBtn: 'Güncelleniyor...',
      passwordChangedToast: 'Şifreniz başarıyla güncellendi.',
      wrongCurrentPasswordErr: 'Mevcut şifreniz hatalı.',
      exportBackupBtn: 'Seyahat Yedeğini İndir (JSON)',
      exportBackupHint: 'Tüm favorilerinizi, günlük rotalarınızı, harcamalarınızı, ziyaret notlarınızı ve kayıtlı ifadelerinizi yedekleyin.',
    },
    expenseCalc: {
      title: 'Tur ve Harcama Hesaplama',
      subtitle: 'Yemek, ulaşım, konaklama, transfer ve tur giderlerinizi ülke ülke girin; IDR yazdığınızda EUR ve USD otomatik hesaplanıp kaydedilsin.',
      refreshRates: 'Güncel kuru yenile',
      rateLiveLabel: 'Güncel Kur',
      rateRefLabel: 'Referans Kur',
      allCountriesBtn: 'Tüm Ülkeler',
      addCountryBtn: 'Ülke Ekle',
      countryNamePlaceholder: 'Ülke adı (örn: Vietnam, Portekiz)',
      createCountryBtn: 'Ekle',
      addExpenseHeading: (country) => `Harcama Ekle — ${country}`,
      amountLabel: 'Tutar',
      currencyLabel: 'Para Birimi',
      descriptionLabel: 'Kısa Açıklama (isteğe bağlı)',
      descriptionPlaceholder: 'Örn: Ubud akşam yemeği, havalimanı transferi...',
      dateLabel: 'Tarih',
      addBtn: 'Harcamayı Ekle',
      errInvalidAmount: 'Lütfen 0’dan büyük geçerli bir tutar girin.',
      autoConvertPreview: 'Otomatik kaydedilecek tutar',
      autoConvertHint: 'Endonezya Rupisi (IDR) veya yerel tutar yazdığınızda EUR ve USD karşılığı güncel kurla otomatik hesaplanıp sütunlara kaydedilir.',
      chartTitle: 'Kategori Dağılım Grafiği',
      totalLabel: 'Toplam',
      perPersonLabel: (people) => `Kişi başı (÷${people})`,
      splitLabel: 'Kişi sayısı',
      insightLine: (dailyEur, topCategory, topPct) => `Günlük ortalama: ${dailyEur} · En yüksek kalem: ${topCategory} (%${topPct})`,
      budgetGoalLabel: 'Ülke Hedef Bütçesi',
      overBudgetLabel: (overBy) => `+${overBy} aşıldı`,
      categoryBreakdownTitle: 'Kategori Bazlı Grafik (filtrelemek için tıklayın)',
      clearFilterBtn: 'Tümünü göster',
      tableTitle: 'Kayıtlı Harcamalar',
      exportCsvBtn: 'CSV İndir',
      emptyTitle: 'Henüz harcama eklenmedi',
      emptyBody: 'Yukarıdan kategori seçip IDR veya yerel tutarı yazın; sistem EUR ve USD sütunlarını otomatik hesaplayıp hesabınıza kaydeder.',
      colItem: 'Kategori & Açıklama',
      colIdr: 'IDR (Rp)',
      deleteAria: 'Harcamayı sil',
      summaryCountriesTitle: 'Ülke Ülke Harcama Grafikleri',
      summaryCountriesEmpty: 'Hesaplama bölümünden ülke ülke harcama eklediğinizde her ülkenin kategori grafiği burada özet olarak görünür.',
      openCalculatorBtn: 'Hesaplamayı Aç',
      countryCountLabel: (count) => `${count} ülke`,
      entriesUnit: 'kayıt',
      inspectCountryBtn: 'Ülke grafiğini ve tabloyu aç',
      categories: {
        food: 'Yemek',
        transport: 'Ulaşım',
        accommodation: 'Konaklama',
        transfer: 'Transfer',
        tour: 'Tur',
      },
    },
  },
};

const REGION_LABELS: Record<AppLanguage, Record<BaliRegion, string>> = {
  en: {
    Uluwatu: 'Uluwatu',
    Ubud: 'Ubud',
    Canggu: 'Canggu',
    Seminyak: 'Seminyak',
    'Nusa Penida': 'Nusa Penida & Islands',
    'East Bali': 'East Bali',
    'North & Kintamani': 'North & Kintamani',
    'Sanur & Nusa Dua': 'Sanur & Nusa Dua',
    'West Bali & Tabanan': 'West Bali & Tabanan',
  },
  de: {
    Uluwatu: 'Uluwatu',
    Ubud: 'Ubud',
    Canggu: 'Canggu',
    Seminyak: 'Seminyak',
    'Nusa Penida': 'Nusa Penida & Inseln',
    'East Bali': 'Ost-Bali',
    'North & Kintamani': 'Nord-Bali & Kintamani',
    'Sanur & Nusa Dua': 'Sanur & Nusa Dua',
    'West Bali & Tabanan': 'West-Bali & Tabanan',
  },
  tr: {
    Uluwatu: 'Uluwatu',
    Ubud: 'Ubud',
    Canggu: 'Canggu',
    Seminyak: 'Seminyak',
    'Nusa Penida': 'Nusa Penida & Adalar',
    'East Bali': 'Doğu Bali',
    'North & Kintamani': 'Kuzey & Kintamani',
    'Sanur & Nusa Dua': 'Sanur & Nusa Dua',
    'West Bali & Tabanan': 'Batı Bali & Tabanan',
  },
};

const CATEGORY_LABELS: Record<AppLanguage, Record<SpotCategory, string>> = {
  en: {
    'Beaches & Surf': 'Beaches & Surf',
    'Beach Clubs': 'Beach Clubs',
    Temples: 'Temples',
    'Waterfalls & Nature': 'Waterfalls & Nature',
    'Fine Dining & Restaurants': 'Restaurants',
    'Warungs & Cafes': 'Warungs & Cafes',
    'Markets & Hidden Gems': 'Markets & Hidden Gems',
  },
  de: {
    'Beaches & Surf': 'Strände & Surf',
    'Beach Clubs': 'Beach Clubs',
    Temples: 'Tempel',
    'Waterfalls & Nature': 'Wasserfälle & Natur',
    'Fine Dining & Restaurants': 'Restaurants',
    'Warungs & Cafes': 'Warungs & Cafés',
    'Markets & Hidden Gems': 'Märkte & Geheimtipps',
  },
  tr: {
    'Beaches & Surf': 'Plaj & Sörf',
    'Beach Clubs': 'Plaj Kulüpleri',
    Temples: 'Tapınaklar',
    'Waterfalls & Nature': 'Şelale & Doğa',
    'Fine Dining & Restaurants': 'Restoranlar',
    'Warungs & Cafes': 'Warung & Kafe',
    'Markets & Hidden Gems': 'Pazar & Gizli Rotalar',
  },
};

const PRICE_TIER_LABELS: Record<AppLanguage, Record<NonNullable<BaliSpot['priceTier']>, string>> = {
  en: {
    Free: 'Free',
    Budget: 'Budget',
    'Mid-Range': 'Mid-Range',
    Upscale: 'Upscale',
  },
  de: {
    Free: 'Kostenlos',
    Budget: 'Günstig',
    'Mid-Range': 'Mittelklasse',
    Upscale: 'Gehoben',
  },
  tr: {
    Free: 'Ücretsiz',
    Budget: 'Ekonomik',
    'Mid-Range': 'Orta Segment',
    Upscale: 'Üst Segment',
  },
};

const EMERGENCY_CATEGORY_LABELS: Record<AppLanguage, Record<EmergencyCategory, string>> = {
  en: {
    'Urgent & Safety': 'Urgent & Safety',
    'Medical & Symptoms': 'Medical & Symptoms',
    'Allergies & Pharmacy': 'Allergies & Pharmacy',
    'Police & Lost Items': 'Police & Lost Items',
    'Everyday & Transport': 'Everyday & Transport',
  },
  de: {
    'Urgent & Safety': 'Notfall & Sicherheit',
    'Medical & Symptoms': 'Medizin & Symptome',
    'Allergies & Pharmacy': 'Allergien & Apotheke',
    'Police & Lost Items': 'Polizei & Verlust',
    'Everyday & Transport': 'Alltag & Transport',
  },
  tr: {
    'Urgent & Safety': 'Acil & Güvenlik',
    'Medical & Symptoms': 'Sağlık & Belirtiler',
    'Allergies & Pharmacy': 'Alerji & Eczane',
    'Police & Lost Items': 'Polis & Kayıp Eşya',
    'Everyday & Transport': 'Günlük & Ulaşım',
  },
};

const CONTACT_CATEGORY_LABELS: Record<AppLanguage, Record<EmergencyContact['category'], string>> = {
  en: {
    'Emergency Line': 'Emergency Line',
    '24/7 Hospital': '24/7 Hospital',
    'Tourist Support': 'Tourist Support',
  },
  de: {
    'Emergency Line': 'Notruf',
    '24/7 Hospital': '24/7 Klinik',
    'Tourist Support': 'Touristen-Hilfe',
  },
  tr: {
    'Emergency Line': 'Acil Hat',
    '24/7 Hospital': '7/24 Hastane',
    'Tourist Support': 'Turist Destek',
  },
};

export function getRegionLabel(region: BaliRegion, lang: AppLanguage): string {
  return REGION_LABELS[lang]?.[region] ?? region;
}

export function getCategoryLabel(category: SpotCategory, lang: AppLanguage): string {
  return CATEGORY_LABELS[lang]?.[category] ?? category;
}

export function getPriceTierLabel(tier: BaliSpot['priceTier'], lang: AppLanguage): string {
  if (!tier) return '';
  return PRICE_TIER_LABELS[lang]?.[tier] ?? tier;
}

export function getEmergencyCategoryLabel(category: EmergencyCategory, lang: AppLanguage): string {
  return EMERGENCY_CATEGORY_LABELS[lang]?.[category] ?? category;
}

export function getContactCategoryLabel(
  category: EmergencyContact['category'],
  lang: AppLanguage,
): string {
  return CONTACT_CATEGORY_LABELS[lang]?.[category] ?? category;
}

export function getDifficultyLabel(
  difficulty: 'Kolay' | 'Orta' | 'Zorlu',
  lang: AppLanguage,
): string {
  if (lang === 'tr') return difficulty;
  if (lang === 'de') {
    if (difficulty === 'Kolay') return 'Leicht';
    if (difficulty === 'Orta') return 'Mittel';
    return 'Anspruchsvoll';
  }
  if (difficulty === 'Kolay') return 'Easy';
  if (difficulty === 'Orta') return 'Moderate';
  return 'Challenging';
}

export function formatCoords(lat: number, lng: number, lang: AppLanguage): string {
  const s = lang === 'tr' ? 'G' : 'S';
  const e = lang === 'tr' ? 'D' : lang === 'de' ? 'O' : 'E';
  return `${Math.abs(lat).toFixed(4)}°${s}, ${lng.toFixed(4)}°${e}`;
}
