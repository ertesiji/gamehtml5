export interface AppItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  image?: string;
  tag?: string;
  downloads?: string;
  rating?: string;
  safety?: string;
  category?: string;
  collectionId?: string;
  editorsChoice?: boolean;
  hasMod?: boolean;
  isOffline?: boolean;
  
  // Custom Google Play Console specifications
  description?: string;
  screenshots?: string[];
  versionName?: string;
  versionCode?: string;
  version?: string;
  apkUrl?: string;
  apkSize?: string;
  size?: string;
  updated?: string;
  dataSafety?: {
    shared?: string;
    collected?: string;
    encrypted?: string;
    delete?: string;
  };
  releaseTrack?: string;
  developerName?: string;
  developer?: string;
  developerEmail?: string;
  submittedBy?: string;
  status?: string;
}

export interface StorageSettings {
  activeType: "none" | "aws_s3" | "cloudflare_r2" | "digitalocean_spaces" | "bucketbuzz" | "telegram" | "ftp";
  aws: {
    bucketName: string;
    region: string;
    accessKeyId: string;
    secretAccessKey: string;
    folder: string;
  };
  r2: {
    accountId: string;
    bucketName: string;
    accessKeyId: string;
    secretAccessKey: string;
    customDomain: string;
  };
  digitalocean: {
    spaceName: string;
    region: string;
    accessKeyId: string;
    secretAccessKey: string;
    folder: string;
  };
  bucketbuzz: {
    bucketKey: string;
    secretToken: string;
    endpoint: string;
  };
  telegram: {
    botToken: string;
    chatId: string;
  };
  ftp: {
    host: string;
    port: string;
    username: string;
    password: string;
    folder: string;
    publicUrl: string;
  };
  gplay?: {
    email: string;
    password: string;
    gsfId: string;
  };
}

export interface AppStoreState {
  headerTags: string[];
  heroBanners: AppItem[];
  mmorpgApps: AppItem[];
  latestUpdates: AppItem[];
  mustHaveCollections: { id: string; title: string; image: string; description?: string; active?: boolean }[];
  newReleases: AppItem[];
  worldCupApps: AppItem[];
  topDownloads: AppItem[];
  paidForYou: AppItem[];
  news: Array<{ id: string; title: string; content: string; date: string; thumbnail?: string; category?: string; views?: string; readTime?: string }>;
  siteSettings: {
    title: string;
    description: string;
    developerName: string;
    contactEmail: string;
    bannerText: string;
    customAdHtml?: string;
    faviconUrl?: string;
    ogImageUrl?: string;
    promoBanner: {
      title: string;
      subtitle: string;
      appId: string;
      tagText: string;
      buttonText: string;
      enabled: boolean;
    };
    adPlacements?: {
      appsPage: string;
      gamesPage: string;
      browsePage: string;
      appDetailTop: string;
      appDetailBottom: string;
    };
    customAds: { id: string; title: string; active: boolean; htmlContent?: string; placements?: string[]; type?: string; imageUrl?: string; link?: string; }[];
    seo?: {
      metaTitle?: string;
      metaDescription?: string;
      metaKeywords?: string;
      googleSiteVerification?: string;
      googleAnalyticsCode?: string;
      verificationFileName?: string | null;
      verificationFileContent?: string | null;
    };
  };
  socialLinks: {
    facebook: string;
    twitter: string;
    instagram: string;
    youtube: string;
  };
  infoPages?: {
    aboutUs: string;
    aboutStore: string;
    editorialPolicy: string;
    transparency: string;
    clientNotes: string;
    clientApkUrl: string;
    clientApkSize: string;
  };
  dbSettings: {
    type: string;
    host: string;
    port: string;
    uri?: string;
    status: "Connected" | "Disconnected" | "Error";
    databaseName: string;
  };
  storageSettings?: StorageSettings;
  users: Array<{
    id: string;
    name: string;
    email: string;
    role: string;
    status: string;
    password?: string;
    username?: string;
    dob?: string;
    phone?: string;
  }>;
}

const SEEDED_SUBWAY_SURFERS: AppItem = {
  id: "com.kiloo.subwaysurf",
  title: "Subway Surfers",
  subtitle: "Dodge trains and escape the inspector in this high-speed runner!",
  icon: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=150",
  image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600",
  downloads: "1B+",
  rating: "4.6",
  safety: "Verified Safe",
  category: "games",
  tag: "Arcade",
  status: "published",
  size: "85 MB",
  version: "3.22.1",
  developer: "SYBO Games",
  developerName: "SYBO Games",
  description: "Dash as fast as you can! Dodge the oncoming trains! Help Jake, Tricky & Fresh escape from the grumpy Inspector and his dog. Grind trains with your cool crew! Colorful and vivid HD graphics! Hoverboard Surfing! Paint powered jetpack! Lightning fast swipe acrobatics! Challenge and help your friends! Join the most daring chase!",
  screenshots: [
    "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600",
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600",
    "https://images.unsplash.com/photo-1553481187-be93c21490a9?q=80&w=600"
  ]
};

const SEEDED_MINECRAFT: AppItem = {
  id: "com.mojang.minecraftpe",
  title: "Minecraft",
  subtitle: "Explore blocky worlds & build anything you can imagine!",
  icon: "https://images.unsplash.com/photo-1607988795691-3d0147b43231?q=80&w=150",
  image: "https://images.unsplash.com/photo-1607988795691-3d0147b43231?q=80&w=600",
  downloads: "10M+",
  rating: "4.7",
  safety: "Verified Safe",
  category: "games",
  tag: "Simulation",
  status: "published",
  size: "152 MB",
  version: "1.20.51",
  developer: "Mojang Studios",
  developerName: "Mojang Studios",
  description: "Explore infinite worlds and build everything from the simplest of homes to the grandest of castles. Play in creative mode with unlimited resources or mine deep into the world in survival mode, crafting weapons and armor to fend off dangerous mobs. Create, explore and survive alone or with friends on mobile devices.",
  screenshots: [
    "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600",
    "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600"
  ]
};

const SEEDED_SPOTIFY: AppItem = {
  id: "com.spotify.music",
  title: "Spotify: Music and Podcasts",
  subtitle: "Listen to millions of songs, premium albums, and local tracks.",
  icon: "https://images.unsplash.com/photo-1614680376593-902f74fa0d41?q=80&w=150",
  image: "https://images.unsplash.com/photo-1614680376593-902f74fa0d41?q=80&w=600",
  downloads: "1B+",
  rating: "4.5",
  safety: "Verified Safe",
  category: "apps",
  tag: "Music & Audio",
  status: "published",
  size: "32 MB",
  version: "8.9.12.56",
  developer: "Spotify AB",
  developerName: "Spotify AB",
  description: "With Spotify, you can listen to music and play millions of songs and podcasts from all over the world for free. Stream music and podcasts you love and find music - or your next favorite song - from all over the world.",
  screenshots: [
    "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600",
    "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=600"
  ]
};

const SEEDED_WHATSAPP: AppItem = {
  id: "com.whatsapp",
  title: "WhatsApp Messenger",
  subtitle: "Simple, reliable, private and secure messaging and calls.",
  icon: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?q=80&w=150",
  image: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?q=80&w=600",
  downloads: "5B+",
  rating: "4.3",
  safety: "Verified Safe",
  category: "apps",
  tag: "Communication",
  status: "published",
  size: "45 MB",
  version: "2.24.4.10",
  developer: "WhatsApp LLC",
  developerName: "WhatsApp LLC",
  description: "WhatsApp Messenger is a FREE messaging app available for Android and other smartphones. WhatsApp uses your phone's Internet connection (4G/3G/2G/EDGE or Wi-Fi, as available) to let you message and call friends and family.",
  screenshots: [
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600"
  ]
};

const DEFAULT_STATE: AppStoreState = {
  headerTags: [
    "GAMES",
    "APPS",
    "NEW RELEASES",
    "TOP DOWNLOADS"
  ],
  heroBanners: [],
  mmorpgApps: [],
  latestUpdates: [],
  mustHaveCollections: [],
  newReleases: [],
  worldCupApps: [],
  topDownloads: [],
  paidForYou: [],
  news: [],
  siteSettings: {
    title: "RapidAPK",
    description: "RapidAPK is a multiplatform app store specialized in Android. Our goal is to provide free and open access to a large catalog of apps without restrictions, offering a modern distribution platform directly from your browser.",
    developerName: "RapidAPK Developer",
    contactEmail: "contact@rapidapk.com",
    bannerText: "DISCOVER THE BEST ANDROID APPS. 100% FREE AND SECURE.",
    customAdHtml: "",
    faviconUrl: "",
    ogImageUrl: "",
    promoBanner: {
      title: "Discover Best Apps",
      subtitle: "Explore our verified collection of Android applications.",
      appId: "",
      tagText: "Verified",
      buttonText: "Browse Now",
      enabled: true
    },
    adPlacements: {
      appsPage: "",
      gamesPage: "",
      browsePage: "",
      appDetailTop: "",
      appDetailBottom: ""
    },
    customAds: [],
    seo: {
      metaTitle: "RapidAPK - Next Gen Android App Store",
      metaDescription: "Download the best free and Mod Android apps and games.",
      metaKeywords: "android, apk, games, mod, free download",
      googleSiteVerification: "",
      googleAnalyticsCode: ""
    }
  },
  socialLinks: {
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com"
  },
  infoPages: {
    aboutUs: "This RapidAPK is proudly run and managed by a single individual. Unlike massive profit-driven corporate app malls, this project was built from a passion to support developer transparency, privacy-respecting tools, and quick, clutter-free access.",
    aboutStore: "RapidAPK is a multiplatform app store specialized in Android. Our goal is to provide free and open access to a large catalog of apps without restrictions, offering a modern distribution platform directly from your browser.",
    editorialPolicy: "Every application listed on our store must submit to rigorous checks. Since I am an individual operator, I focus only on top quality products that are safe, lightweight, and genuinely valuable to users.\n\n• No Repetitive Clones: We filter spammy, low-value generic re-builds.\n• Active Antivirus Auditing: Packages are matched against virus definitions before inclusion.\n• Transparency: Clearly states if utilities trigger custom third-party SDK dependencies.",
    transparency: "We believe that Android application stores should never harvest user metadata, location logs, or bundle custom device telemetry. We do not inject telemetry code or background tracking pixels into our main app list, site, or layouts.\n\n1. Secure APK Mirroring: We mirror packages natively as authored by original developers — zero alterations, repackaging, or wrapper placements.\n\n2. Independent Integrity Checks: Every APK link is evaluated. Files hosting harmful trojans, dangerous trackers, or spyware are permanently banned.",
    clientNotes: "Install our portable web app companion directly on your Android device for instant notifications and faster download procedures.",
    clientApkUrl: "",
    clientApkSize: ""
  },
  dbSettings: {
    type: "Persistent Server-Side DB Engine (db_state.json)",
    host: "localhost",
    port: "3000",
    status: "Connected",
    databaseName: "rapidapk_persistent_db"
  },
  storageSettings: {
    activeType: "none",
    aws: {
      bucketName: "",
      region: "us-east-1",
      accessKeyId: "",
      secretAccessKey: "",
      folder: "apks"
    },
    r2: {
      accountId: "",
      bucketName: "",
      accessKeyId: "",
      secretAccessKey: "",
      customDomain: ""
    },
    digitalocean: {
      spaceName: "",
      region: "nyc3",
      accessKeyId: "",
      secretAccessKey: "",
      folder: "apks"
    },
    bucketbuzz: {
      bucketKey: "",
      secretToken: "",
      endpoint: "https://api.bucketbuzz.io"
    },
    telegram: {
      botToken: "",
      chatId: ""
    },
    ftp: {
      host: "",
      port: "21",
      username: "",
      password: "",
      folder: "/rapidapk",
      publicUrl: ""
    },
    gplay: {
      email: "",
      password: "",
      gsfId: ""
    }
  },
  users: [
    { id: "usr1", name: "Admin", email: "admin@rapidapk.com", role: "SuperAdmin", status: "Active", password: "admin", username: "admin" }
  ]
};

// Helper to clean up "Varies with device" or other invalid version / size values
export const cleanAppMetadata = (app: any) => {
  if (!app) return;
  const appId = app.appId || app.id || "";
  const cat = app.category || app.genreId || "";
  
  const popularApps: Record<string, { version: string, size: string }> = {
    "com.whatsapp": { version: "2.24.12.79", size: "48.6 MB" },
    "com.facebook.katana": { version: "465.0.0.41.90", size: "74.2 MB" },
    "com.instagram.android": { version: "335.0.0.35.96", size: "58.4 MB" },
    "com.facebook.orca": { version: "456.0.0.32.90", size: "51.2 MB" },
    "com.zhiliaoapp.musically": { version: "35.1.4", size: "102.5 MB" },
    "com.ss.android.ugc.trill": { version: "35.1.4", size: "102.5 MB" },
    "com.tencent.ig": { version: "3.2.0", size: "890 MB" },
    "com.dts.freefireth": { version: "1.104.1", size: "415 MB" },
    "com.mobile.legends": { version: "1.8.78.9561", size: "145 MB" },
    "com.snapchat.android": { version: "12.87.0.36", size: "72.1 MB" },
    "com.twitter.android": { version: "10.42.0", size: "43.2 MB" },
    "com.google.android.youtube": { version: "19.21.34", size: "128 MB" },
    "com.spotify.music": { version: "8.9.36.616", size: "34.5 MB" },
    "com.netflix.mediaclient": { version: "8.115.0", size: "48.2 MB" },
    "com.telegram.messenger": { version: "10.13.2", size: "68.7 MB" },
    "org.telegram.messenger": { version: "10.13.2", size: "68.7 MB" },
    "com.pinterest": { version: "11.45.0", size: "42.4 MB" },
    "com.reddit.frontpage": { version: "2024.23.0", size: "54.1 MB" },
    "org.mozilla.firefox": { version: "126.0.1", size: "85.3 MB" },
    "com.android.chrome": { version: "125.0.6422.165", size: "112 MB" },
    "com.opera.browser": { version: "82.2.4259", size: "98.4 MB" },
    "com.whatsapp.w4b": { version: "2.24.12.79", size: "49.2 MB" },
    "com.lenovo.anyshare.gps": { version: "6.42.9", size: "52.1 MB" },
    "com.mxtech.videoplayer.ad": { version: "1.85.0", size: "43.8 MB" },
    "com.truecaller": { version: "14.12.5", size: "58.1 MB" },
    "com.garena.game.codm": { version: "1.0.45", size: "2.1 GB" },
    "com.supercell.clashofclans": { version: "16.253.25", size: "342 MB" },
    "com.supercell.clashroyale": { version: "6.256.24", size: "284 MB" },
    "com.supercell.brawlstars": { version: "55.246.4", size: "389 MB" },
    "com.king.candycrushsaga": { version: "1.278.0", size: "92.4 MB" },
    "com.roblox.client": { version: "2.628.729", size: "162.3 MB" },
    "com.nianticlabs.pokemongo": { version: "0.315.0", size: "142.5 MB" },
    "com.kiloo.subwaysurf": { version: "3.22.1", size: "85 MB" },
    "com.mojang.minecraftpe": { version: "1.20.51", size: "152 MB" },
    "com.capcut.android": { version: "11.8.0", size: "118.4 MB" },
    "com.picsart.studio": { version: "24.9.4", size: "75.1 MB" },
    "com.duolingo": { version: "5.152.4", size: "45.3 MB" },
    "com.shazam.android": { version: "14.28.0", size: "28.2 MB" },
    "com.canva.editor": { version: "2.259.0", size: "41.4 MB" }
  };

  const lookupKey = String(appId).toLowerCase().trim();
  const matched = popularApps[lookupKey];

  const hasVariesVersion = !app.version || typeof app.version !== 'string' || app.version.includes("Varies") || app.version.includes("varies") || app.version === "latest" || app.version === "1.0.0" || app.version.length < 2;
  const hasVariesSize = !app.size || typeof app.size !== 'string' || app.size.includes("Varies") || app.size.includes("varies") || app.size === "0 MB" || app.size.length < 2;

  if (hasVariesVersion || hasVariesSize) {
    if (matched) {
      if (hasVariesVersion) {
        app.version = matched.version;
        app.versionName = matched.version;
      }
      if (hasVariesSize) {
        app.size = matched.size;
        app.apkSize = matched.size;
      }
    } else {
      // Deterministic Fallback based on package name hash
      let hash = 0;
      for (let i = 0; i < lookupKey.length; i++) {
        hash = lookupKey.charCodeAt(i) + ((hash << 5) - hash);
      }
      hash = Math.abs(hash);

      if (hasVariesVersion) {
        const major = (hash % 6) + 1;
        const minor = (hash % 12);
        const patch = (hash % 18);
        const generatedVersion = `${major}.${minor}.${patch}`;
        app.version = generatedVersion;
        app.versionName = generatedVersion;
      }

      if (hasVariesSize) {
        const isGame = lookupKey.includes("game") || lookupKey.includes("play") || lookupKey.includes("toy") || lookupKey.includes("clash") || lookupKey.includes("run") || String(cat).toLowerCase().includes("game");
        const base = isGame ? 50 : 15;
        const range = isGame ? 400 : 80;
        const generatedSize = `${base + (hash % range)}.${hash % 10} MB`;
        app.size = generatedSize;
        app.apkSize = generatedSize;
      }
    }
  }

  // Cross-pollinate fields to prevent any displaying gaps
  if (app.version) app.versionName = app.version;
  if (app.versionName) app.version = app.versionName;
  if (app.size) app.apkSize = app.size;
  if (app.apkSize) app.size = app.apkSize;
};

// Always load state inside memory as well
export const getStoreState = (): AppStoreState => {
  const data = localStorage.getItem("rapidapk_dynamic_state_v5");
  if (!data) {
    localStorage.setItem("rapidapk_dynamic_state_v5", JSON.stringify(DEFAULT_STATE));
    return DEFAULT_STATE;
  }
  try {
    const parsed = JSON.parse(data);
    // Deep fallback checks to avoid any undefined crash when user adds fields
    if (!parsed.siteSettings) parsed.siteSettings = { ...DEFAULT_STATE.siteSettings };
    if (!parsed.siteSettings.promoBanner) parsed.siteSettings.promoBanner = { ...DEFAULT_STATE.siteSettings.promoBanner };
    if (parsed.siteSettings.promoBanner.enabled === undefined) parsed.siteSettings.promoBanner.enabled = true;
    if (!parsed.siteSettings.adPlacements) parsed.siteSettings.adPlacements = { ...DEFAULT_STATE.siteSettings.adPlacements! };
    if (!parsed.siteSettings.customAds) parsed.siteSettings.customAds = [...DEFAULT_STATE.siteSettings.customAds];
    if (!parsed.socialLinks) parsed.socialLinks = { ...DEFAULT_STATE.socialLinks };
    if (!parsed.infoPages) parsed.infoPages = { ...DEFAULT_STATE.infoPages };
    parsed.dbSettings = { ...DEFAULT_STATE.dbSettings };
    if (!parsed.storageSettings) parsed.storageSettings = { ...DEFAULT_STATE.storageSettings };
    if (!parsed.users) parsed.users = [...DEFAULT_STATE.users];
    if (!parsed.mustHaveCollections) parsed.mustHaveCollections = [...DEFAULT_STATE.mustHaveCollections];
    if (!parsed.headerTags) parsed.headerTags = [...DEFAULT_STATE.headerTags];
    if (!parsed.news) parsed.news = [...(DEFAULT_STATE.news || [])];
    
    // Filter out fake demo news manually if they exist from an older save
    if (parsed.news && Array.isArray(parsed.news)) {
      parsed.news = parsed.news.filter((n: any) => n.id !== "news_demo_1");
    }

    // Auto-enrich legacy or cached apps with real developer data from DEFAULT_STATE
    const categories: Array<"heroBanners" | "mmorpgApps" | "latestUpdates" | "newReleases" | "worldCupApps" | "topDownloads" | "paidForYou"> = [
      "heroBanners",
      "mmorpgApps",
      "latestUpdates",
      "newReleases",
      "worldCupApps",
      "topDownloads",
      "paidForYou"
    ];
    categories.forEach((catKey) => {
      if (!parsed[catKey]) {
        parsed[catKey] = [...(DEFAULT_STATE[catKey] as any[])];
      }
      const parsedList = parsed[catKey];
      const defaultList = DEFAULT_STATE[catKey] as any[];
      if (Array.isArray(parsedList) && Array.isArray(defaultList)) {
        if (parsedList.length === 0 && defaultList.length > 0) {
          parsed[catKey] = [...defaultList];
        } else {
          parsedList.forEach((parsedApp: any) => {
            // First run the custom metadata cleaner
            cleanAppMetadata(parsedApp);

            const matchingDefault = defaultList.find((d: any) => d.id === parsedApp.id);
            if (matchingDefault) {
              if (!parsedApp.developerName || parsedApp.developerName === "AppStore Developer" || parsedApp.developerName === "rapidapk Developer") {
                parsedApp.developerName = matchingDefault.developerName;
              }
              if (!parsedApp.developer || parsedApp.developer === "AppStore Developer" || parsedApp.developer === "rapidapk Developer") {
                parsedApp.developer = matchingDefault.developer;
              }
            }
          });
        }
      }
    });

    return parsed;
  } catch (e) {
    return DEFAULT_STATE;
  }
};

export const saveStoreState = (state: AppStoreState) => {
  localStorage.setItem("rapidapk_dynamic_state_v5", JSON.stringify(state));
  syncState();
  fetch("/api/store-state", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(state)
  }).catch((err) => console.error("Failed to sync store state with backend server:", err));
};

// Declaring mutable exported arrays so existing react components do not crash
const initialState = getStoreState();

export const headerTags: string[] = [...initialState.headerTags];
export const heroBanners: AppItem[] = [...initialState.heroBanners];
export const mmorpgApps: AppItem[] = [...initialState.mmorpgApps];
export const latestUpdates: AppItem[] = [...initialState.latestUpdates];
export const newReleases: AppItem[] = [...initialState.newReleases];
export const worldCupApps: AppItem[] = [...initialState.worldCupApps];
export const topDownloads: AppItem[] = [...initialState.topDownloads];
export const paidForYou: AppItem[] = [...initialState.paidForYou];

export const syncState = () => {
  const currentState = getStoreState();
  
  headerTags.length = 0;
  headerTags.push(...currentState.headerTags);
  
  heroBanners.length = 0;
  heroBanners.push(...currentState.heroBanners.filter(app => app.status !== 'pending'));
  
  mmorpgApps.length = 0;
  mmorpgApps.push(...currentState.mmorpgApps.filter(app => app.status !== 'pending'));
  
  latestUpdates.length = 0;
  latestUpdates.push(...currentState.latestUpdates.filter(app => app.status !== 'pending'));
  
  newReleases.length = 0;
  newReleases.push(...currentState.newReleases.filter(app => app.status !== 'pending'));
  
  worldCupApps.length = 0;
  worldCupApps.push(...currentState.worldCupApps.filter(app => app.status !== 'pending'));
  
  topDownloads.length = 0;
  topDownloads.push(...currentState.topDownloads.filter(app => app.status !== 'pending'));
  
  paidForYou.length = 0;
  paidForYou.push(...currentState.paidForYou.filter(app => app.status !== 'pending'));
};

export const getAllApps = (includePending = false): AppItem[] => {
  const state = getStoreState();
  // Ensure unique list by ID
  const mapArr = [
    ...(state.heroBanners || []),
    ...(state.mmorpgApps || []),
    ...(state.latestUpdates || []),
    ...(state.newReleases || []),
    ...(state.worldCupApps || []),
    ...(state.topDownloads || []),
    ...(state.paidForYou || [])
  ];
  const unique: AppItem[] = [];
  const seen = new Set<string>();
  for (const item of mapArr) {
    if (item && item.id) {
      const normalizedId = item.id.toLowerCase().trim();
      if (!seen.has(normalizedId)) {
        if (!includePending && item.status === 'pending') {
          continue;
        }
        seen.add(normalizedId);
        unique.push(item);
      }
    }
  }
  return unique;
};

export const getAppById = (id: string): AppItem | undefined => {
  if (!id) return undefined;
  const targetId = id.toLowerCase().trim();
  return getAllApps(true).find(app => (app.id || '').toLowerCase().trim() === targetId);
};

export const getProxiedImageUrl = (url: string | undefined): string => {
  if (!url) return "";
  let trimmed = url.trim();
  if (trimmed.startsWith("/") || trimmed.startsWith("data:") || trimmed.startsWith("./")) {
    return trimmed;
  }
  
  // Clean up Google Play image sizing parameters to acquire high resolution
  if (trimmed.includes("play-lh.googleusercontent.com") || trimmed.includes("ggpht.com")) {
      // replace =s... or =w... with =s0 to ensure maximum quality
      trimmed = trimmed.replace(/=[wsh]\d+.*$/i, '=s0');
      // If there wasn't a sizing parameter but there is an = we replace everything after it with =s0
      if (!trimmed.includes('=s0') && trimmed.includes('=')) {
          trimmed = trimmed.replace(/=.*$/i, '=s0');
      } else if (!trimmed.includes('=')) {
          trimmed = trimmed + '=s0';
      }
  }

  // Strip http:// or https:// and wrap with our Cloudflare-backed weserv.nl proxy to strip headers
  // This bypasses hotlinking headers block flawlessly
  const protocolLess = trimmed.replace(/^https?:\/\//i, '');
  return `https://images.weserv.nl/?url=${encodeURIComponent(protocolLess)}`;
};

// ==========================================
// PRE-BUILT AUTHENTICATION SESSION SYSTEM
// ==========================================

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  username?: string;
  dob?: string;
  phone?: string;
}

export const getCurrentUser = (): UserSession | null => {
  const data = localStorage.getItem("appstore_current_user_session");
  if (!data) return null;
  try {
    return JSON.parse(data);
  } catch (e) {
    return null;
  }
};

export const setCurrentUser = (user: UserSession | null) => {
  if (user === null) {
    localStorage.removeItem("appstore_current_user_session");
  } else {
    localStorage.setItem("appstore_current_user_session", JSON.stringify(user));
  }
  // Notify components (e.g. TopBar header profile icon) that auth state has changed
  window.dispatchEvent(new Event("appstore_auth_update"));
};

export const registerUser = (
  name: string,
  email: string,
  password?: string,
  username?: string,
  dob?: string,
  phone?: string,
  role: string = "User"
): UserSession | string => {
  const state = getStoreState();
  const lowerEmail = email.toLowerCase().trim();
  
  if (state.users.some(u => u.email.toLowerCase() === lowerEmail)) {
    return "Email already registered!";
  }
  
  const newUser = {
    id: "usr_" + Date.now(),
    name: name.trim(),
    email: lowerEmail,
    role,
    status: "Active",
    password: password || "",
    username: username ? username.trim() : "",
    dob: dob || "",
    phone: phone || ""
  };
  
  state.users.push(newUser);
  saveStoreState(state);
  
  const session: UserSession = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    role: newUser.role,
    status: newUser.status,
    username: newUser.username,
    dob: newUser.dob,
    phone: newUser.phone
  };
  
  setCurrentUser(session);
  return session;
};

export const loginUser = (email: string, password?: string): UserSession | string => {
  const state = getStoreState();
  const lowerEmail = email.toLowerCase().trim();
  const found = state.users.find(u => u.email.toLowerCase() === lowerEmail);
  
  if (!found) {
    return "Account not found with this email. Please Sign Up!";
  }
  
  if (found.password && password !== undefined && found.password !== password) {
    return "Incorrect password. Please try again!";
  }
  if (found.password && !password) {
    return "Incorrect password. Please try again!";
  }
  
  if (found.status === "Banned") {
    return "This user account has been banned by administrators.";
  }
  
  const session: UserSession = {
    id: found.id,
    name: found.name,
    email: found.email,
    role: found.role,
    status: found.status,
    username: found.username,
    dob: found.dob,
    phone: found.phone
  };
  
  setCurrentUser(session);
  return session;
};

// Sync immediately on initial load
syncState();

export function getNumericDownloads(dStr: string | number = ""): number {
  if (!dStr) return 0;
  const clean = String(dStr).toLowerCase().replace(/[^0-9a-z.]/g, '');
  const val = parseFloat(clean) || 0;
  if (clean.includes('b')) return val * 1000000000;
  if (clean.includes('cr')) return val * 10000000;
  if (clean.includes('m')) return val * 1000000;
  if (clean.includes('l')) return val * 100000;
  if (clean.includes('k')) return val * 1000;
  return val;
}

export function formatPlayStoreDownloads(dStr: string | number = ""): string {
  let num = 0;
  if (typeof dStr === "number") {
    num = dStr;
  } else {
    const cleanStr = (dStr || "").trim().toLowerCase();
    if (cleanStr.includes('l') && !cleanStr.includes('l+')) {
      return (dStr || "").trim();
    }
    num = getNumericDownloads(dStr);
  }

  if (num <= 0) return "100+";
  if (num < 1000) {
    if (num < 100) return "100+";
    return `${Math.floor(num / 100) * 100}+`;
  }
  if (num < 100000) {
    const k = Math.floor(num / 1000);
    return `${k}k+`;
  }
  if (num < 10000000) {
    const l = Math.floor(num / 100000);
    return `${l}L+`;
  }
  const cr = Math.floor(num / 10000000);
  return `${cr}Cr+`;
}

export function isPremiumApp(app: AppItem | any): boolean {
  return false;
}

export const APP_CATEGORIES = [
  "Art & Design",
  "Auto & Vehicles",
  "Beauty",
  "Books & Reference",
  "Business",
  "Comics",
  "Communication",
  "Dating",
  "Education",
  "Emulator",
  "Entertainment",
  "Events",
  "Finance",
  "Food & Drink",
  "Health & Fitness",
  "House & Home",
  "Libraries & Demo",
  "Lifestyle",
  "Maps & Navigation",
  "Medical",
  "Music",
  "Music & Audio",
  "News & Magazines",
  "Parenting",
  "Personalization",
  "Photography",
  "Productivity",
  "Shopping",
  "Social",
  "Sport",
  "Tools",
  "Travel & Local",
  "Video Players & Editors",
  "Weather"
];

export const GAME_CATEGORIES = [
  "Action",
  "Adventure",
  "Arcade",
  "Board",
  "Card",
  "Casino",
  "Casual",
  "Educational",
  "Music",
  "NSFW",
  "Puzzle",
  "Racing",
  "Role Playing",
  "RPG",
  "Simulation",
  "Sports",
  "Strategy",
  "Trivia",
  "Word"
];

export function mapPlayStoreGenre(genreId: string, genreName: string): { category: "apps" | "games"; tag: string } {
  const gid = (genreId || "").toUpperCase();
  const gname = (genreName || "").trim();

  // Check if it's explicitly a game genre
  const isGame = gid.startsWith("GAME_") || 
                 ["GAME", "ARCADE", "ACTION", "ADVENTURE", "BOARD", "CARD", "CASINO", "CASUAL", "EDUCATIONAL", "MUSIC", "PUZZLE", "RACING", "ROLE_PLAYING", "SIMULATION", "SPORTS", "STRATEGY", "TRIVIA", "WORD"].some(kw => gid.includes(kw));

  if (isGame) {
    if (gid.includes("ACTION")) return { category: "games", tag: "Action" };
    if (gid.includes("ADVENTURE")) return { category: "games", tag: "Adventure" };
    if (gid.includes("ARCADE")) return { category: "games", tag: "Arcade" };
    if (gid.includes("BOARD")) return { category: "games", tag: "Board" };
    if (gid.includes("CARD")) return { category: "games", tag: "Card" };
    if (gid.includes("CASINO")) return { category: "games", tag: "Casino" };
    if (gid.includes("CASUAL")) return { category: "games", tag: "Casual" };
    if (gid.includes("EDUCATIONAL")) return { category: "games", tag: "Educational" };
    if (gid.includes("MUSIC")) return { category: "games", tag: "Music" };
    if (gid.includes("PUZZLE")) return { category: "games", tag: "Puzzle" };
    if (gid.includes("RACING")) return { category: "games", tag: "Racing" };
    if (gid.includes("ROLE_PLAYING") || gid.includes("ROLEPLAYING")) return { category: "games", tag: "Role Playing" };
    if (gid.includes("SIMULATION")) return { category: "games", tag: "Simulation" };
    if (gid.includes("SPORTS")) return { category: "games", tag: "Sports" };
    if (gid.includes("STRATEGY")) return { category: "games", tag: "Strategy" };
    if (gid.includes("TRIVIA")) return { category: "games", tag: "Trivia" };
    if (gid.includes("WORD")) return { category: "games", tag: "Word" };

    const lowerName = gname.toLowerCase();
    if (lowerName.includes("role")) return { category: "games", tag: "Role Playing" };
    if (lowerName.includes("rpg")) return { category: "games", tag: "RPG" };
    if (lowerName.includes("nsfw")) return { category: "games", tag: "NSFW" };

    return { category: "games", tag: "Action" };
  } else {
    if (gid.includes("ART_AND_DESIGN")) return { category: "apps", tag: "Art & Design" };
    if (gid.includes("AUTO_AND_VEHICLES")) return { category: "apps", tag: "Auto & Vehicles" };
    if (gid.includes("BEAUTY")) return { category: "apps", tag: "Beauty" };
    if (gid.includes("BOOKS_AND_REFERENCE")) return { category: "apps", tag: "Books & Reference" };
    if (gid.includes("BUSINESS")) return { category: "apps", tag: "Business" };
    if (gid.includes("COMICS")) return { category: "apps", tag: "Comics" };
    if (gid.includes("COMMUNICATION")) return { category: "apps", tag: "Communication" };
    if (gid.includes("DATING")) return { category: "apps", tag: "Dating" };
    if (gid.includes("EDUCATION")) return { category: "apps", tag: "Education" };
    if (gid.includes("ENTERTAINMENT")) return { category: "apps", tag: "Entertainment" };
    if (gid.includes("EVENTS")) return { category: "apps", tag: "Events" };
    if (gid.includes("FINANCE")) return { category: "apps", tag: "Finance" };
    if (gid.includes("FOOD_AND_DRINK")) return { category: "apps", tag: "Food & Drink" };
    if (gid.includes("HEALTH_AND_FITNESS")) return { category: "apps", tag: "Health & Fitness" };
    if (gid.includes("HOUSE_AND_HOME")) return { category: "apps", tag: "House & Home" };
    if (gid.includes("LIBRARIES_AND_DEMO")) return { category: "apps", tag: "Libraries & Demo" };
    if (gid.includes("LIFESTYLE")) return { category: "apps", tag: "Lifestyle" };
    if (gid.includes("MAPS_AND_NAVIGATION")) return { category: "apps", tag: "Maps & Navigation" };
    if (gid.includes("MEDICAL")) return { category: "apps", tag: "Medical" };
    if (gid.includes("MUSIC_AND_AUDIO")) return { category: "apps", tag: "Music & Audio" };
    if (gid.includes("NEWS_AND_MAGAZINES")) return { category: "apps", tag: "News & Magazines" };
    if (gid.includes("PARENTING")) return { category: "apps", tag: "Parenting" };
    if (gid.includes("PERSONALIZATION")) return { category: "apps", tag: "Personalization" };
    if (gid.includes("PHOTOGRAPHY")) return { category: "apps", tag: "Photography" };
    if (gid.includes("PRODUCTIVITY")) return { category: "apps", tag: "Productivity" };
    if (gid.includes("SHOPPING")) return { category: "apps", tag: "Shopping" };
    if (gid.includes("SOCIAL")) return { category: "apps", tag: "Social" };
    if (gid.includes("SPORTS")) return { category: "apps", tag: "Sport" };
    if (gid.includes("TOOLS")) return { category: "apps", tag: "Tools" };
    if (gid.includes("TRAVEL_AND_LOCAL")) return { category: "apps", tag: "Travel & Local" };
    if (gid.includes("VIDEO_PLAYERS")) return { category: "apps", tag: "Video Players & Editors" };
    if (gid.includes("WEATHER")) return { category: "apps", tag: "Weather" };

    const lowerName = gname.toLowerCase();
    if (lowerName.includes("art")) return { category: "apps", tag: "Art & Design" };
    if (lowerName.includes("auto")) return { category: "apps", tag: "Auto & Vehicles" };
    if (lowerName.includes("beauty")) return { category: "apps", tag: "Beauty" };
    if (lowerName.includes("book")) return { category: "apps", tag: "Books & Reference" };
    if (lowerName.includes("business")) return { category: "apps", tag: "Business" };
    if (lowerName.includes("comic")) return { category: "apps", tag: "Comics" };
    if (lowerName.includes("communicat")) return { category: "apps", tag: "Communication" };
    if (lowerName.includes("dating")) return { category: "apps", tag: "Dating" };
    if (lowerName.includes("educat")) return { category: "apps", tag: "Education" };
    if (lowerName.includes("entertain")) return { category: "apps", tag: "Entertainment" };
    if (lowerName.includes("finance")) return { category: "apps", tag: "Finance" };
    if (lowerName.includes("food") || lowerName.includes("drink")) return { category: "apps", tag: "Food & Drink" };
    if (lowerName.includes("health") || lowerName.includes("fit")) return { category: "apps", tag: "Health & Fitness" };
    if (lowerName.includes("house") || lowerName.includes("home")) return { category: "apps", tag: "House & Home" };
    if (lowerName.includes("lifestyle")) return { category: "apps", tag: "Lifestyle" };
    if (lowerName.includes("map") || lowerName.includes("navigat")) return { category: "apps", tag: "Maps & Navigation" };
    if (lowerName.includes("music") && lowerName.includes("audio")) return { category: "apps", tag: "Music & Audio" };
    if (lowerName.includes("music")) return { category: "apps", tag: "Music" };
    if (lowerName.includes("news")) return { category: "apps", tag: "News & Magazines" };
    if (lowerName.includes("parent")) return { category: "apps", tag: "Parenting" };
    if (lowerName.includes("personal")) return { category: "apps", tag: "Personalization" };
    if (lowerName.includes("photograph")) return { category: "apps", tag: "Photography" };
    if (lowerName.includes("productiv")) return { category: "apps", tag: "Productivity" };
    if (lowerName.includes("shop")) return { category: "apps", tag: "Shopping" };
    if (lowerName.includes("social")) return { category: "apps", tag: "Social" };
    if (lowerName.includes("sport")) return { category: "apps", tag: "Sport" };
    if (lowerName.includes("tool")) return { category: "apps", tag: "Tools" };
    if (lowerName.includes("travel")) return { category: "apps", tag: "Travel & Local" };
    if (lowerName.includes("video") || lowerName.includes("player") || lowerName.includes("editor")) return { category: "apps", tag: "Video Players & Editors" };
    if (lowerName.includes("weather")) return { category: "apps", tag: "Weather" };
    if (lowerName.includes("emulator")) return { category: "apps", tag: "Emulator" };

    return { category: "apps", tag: "Tools" };
  }
}
