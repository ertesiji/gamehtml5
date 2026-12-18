import { BrowserRouter, Routes, Route } from "react-router-dom";
import { NavLink } from "./utils/navigation";
import { createContext, useState, useContext, useEffect } from "react";
import Home from "./pages/Home";
import AppDetails from "./pages/AppDetails";
import Collection from "./pages/Collection";
import AllCollections from "./pages/AllCollections";
import { CategoryPage, ProfilePage } from "./pages/ExtraPages";
import AppsPage from "./pages/AppsPage";
import GamesPage from "./pages/GamesPage";
import NewsPage from "./pages/NewsPage";
import NewsDetail from "./pages/NewsDetail";
import BrowsePage from "./pages/BrowsePage";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import AdminPanel from "./pages/AdminPanel";
import InfoPage from "./pages/InfoPage";
import {
  Home as HomeIcon,
  LayoutGrid,
  Gamepad2,
  Flame,
  Skull,
  Search,
} from "lucide-react";
import { getStoreState, saveStoreState, syncState } from "./data";
import MainSkeleton from "./components/MainSkeleton";

import DownloadAppPage from "./pages/DownloadAppPage";

const ThemeContext = createContext({
  isDarkMode: false,
  toggleDarkMode: () => {},
});
export const useTheme = () => useContext(ThemeContext);

function BottomNav() {
  const navItems = [
    { label: "Home", icon: HomeIcon, path: "/" },
    { label: "Apps", icon: LayoutGrid, path: "/apps" },
    { label: "Games", icon: Gamepad2, path: "/games" },
    { label: "News", icon: Flame, path: "/news" },
    { label: "Browse", icon: Search, path: "/browse" },
  ];

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[1920px] bg-white dark:bg-slate-950 border-t border-gray-100 dark:border-slate-800 flex md:hidden items-center justify-around py-3 px-2 z-[60] shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
      {navItems.map((item) => (
        <NavLink
          key={item.label}
          to={item.path}
          end={item.path === "/"}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 transition-all ${isActive ? "text-lite scale-110" : "text-gray-400 hover:text-gray-600 dark:text-gray-400"}`
          }
        >
          {({ isActive }) => (
            <>
              <item.icon size={22} strokeWidth={isActive ? 3 : 2} />
              <span className="text-[10px] font-bold uppercase tracking-widest">
                {item.label}
              </span>
            </>
          )}
        </NavLink>
      ))}
    </div>
  );
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [loadingStore, setLoadingStore] = useState(true);
  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  useEffect(() => {
    // 1. Fetch initial synchronized store state from server
    fetch("/api/store-state")
      .then((res) => {
        if (!res.ok) throw new Error("Could not load backend state");
        return res.json();
      })
      .then((fetchedState) => {
        if (
          fetchedState &&
          typeof fetchedState === "object" &&
          Object.keys(fetchedState).length > 0
        ) {
          // Sync backend state into our local storage cache
          localStorage.setItem(
            "rapidapk_dynamic_state_v5",
            JSON.stringify(fetchedState),
          );
          syncState();
        } else {
          // If server state is empty, push the current configuration to the server
          const currentState = getStoreState();
          fetch("/api/store-state", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(currentState),
          }).catch((err) => console.error("Initial push failed:", err));
        }
      })
      .catch((err) => {
        console.warn(
          "Backend dynamic state loading failed, falls back to offline LocalStorage:",
          err,
        );
      })
      .finally(() => {
        // Enforce premium animated loading feeling like modern social networks
        setTimeout(() => {
          setLoadingStore(false);
        }, 900);
      });
  }, []);

  useEffect(() => {
    const applyDynamicMetaTags = () => {
      const state = getStoreState();

      // Update Title
      if (state.siteSettings.seo?.metaTitle) {
        document.title = state.siteSettings.seo.metaTitle;
      } else if (state.siteSettings.title) {
        document.title = state.siteSettings.title;
      }

      // Update Meta Description
      if (state.siteSettings.seo?.metaDescription) {
        let metaDesc: HTMLMetaElement | null = document.querySelector(
          "meta[name='description']",
        );
        if (!metaDesc) {
          metaDesc = document.createElement("meta");
          metaDesc.setAttribute("name", "description");
          document.head.appendChild(metaDesc);
        }
        metaDesc.content = state.siteSettings.seo.metaDescription;
      }

      // Update Meta Keywords
      if (state.siteSettings.seo?.metaKeywords) {
        let metaKey: HTMLMetaElement | null = document.querySelector(
          "meta[name='keywords']",
        );
        if (!metaKey) {
          metaKey = document.createElement("meta");
          metaKey.setAttribute("name", "keywords");
          document.head.appendChild(metaKey);
        }
        metaKey.content = state.siteSettings.seo.metaKeywords;
      }

      // Update Favicon
      if (state.siteSettings.faviconUrl) {
        let link: HTMLLinkElement | null =
          document.querySelector("link[rel~='icon']");
        if (!link) {
          link = document.createElement("link");
          link.rel = "icon";
          document.head.appendChild(link);
        }
        link.href = state.siteSettings.faviconUrl;
      }

      // Update OG Image
      if (state.siteSettings.ogImageUrl) {
        let metaOgImage: HTMLMetaElement | null = document.querySelector(
          "meta[property='og:image']",
        );
        if (!metaOgImage) {
          metaOgImage = document.createElement("meta");
          metaOgImage.setAttribute("property", "og:image");
          document.head.appendChild(metaOgImage);
        }
        metaOgImage.content = state.siteSettings.ogImageUrl;
      }

      // Update Google Site Verification
      if (state.siteSettings.seo?.googleSiteVerification) {
        let metaVerif: HTMLMetaElement | null = document.querySelector(
          "meta[name='google-site-verification']",
        );
        if (!metaVerif) {
          metaVerif = document.createElement("meta");
          metaVerif.setAttribute("name", "google-site-verification");
          document.head.appendChild(metaVerif);
        }
        metaVerif.content = state.siteSettings.seo.googleSiteVerification;
      }

      // Update Google Analytics
      if (state.siteSettings.seo?.googleAnalyticsCode) {
        let gaScript: HTMLScriptElement | null =
          document.querySelector("script#ga-tag");
        if (!gaScript) {
          // simple injection for standard tags
          const scriptStr = state.siteSettings.seo.googleAnalyticsCode;
          // create a wrapper div, get scripts and append.
          if (scriptStr.includes("<script")) {
            const parser = new DOMParser();
            const doc = parser.parseFromString(scriptStr, "text/html");
            const scripts = doc.querySelectorAll("script");
            scripts.forEach((s) => {
              const newScript = document.createElement("script");
              newScript.id = "ga-tag";
              Array.from(s.attributes).forEach((attr) =>
                newScript.setAttribute(attr.name, attr.value),
              );
              newScript.textContent = s.textContent;
              document.head.appendChild(newScript);
            });
          }
        }
      }
    };

    if (!loadingStore) {
      applyDynamicMetaTags();
    }

    // Setup an interval to keep it updated if changes are made via Admin Panel
    const interval = setInterval(applyDynamicMetaTags, 2000);
    return () => clearInterval(interval);
  }, [loadingStore]);

  if (loadingStore) {
    if (window.location.pathname === "/" || window.location.pathname === "") {
      return (
        <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
          <div id="loading-root" className={isDarkMode ? "dark" : ""}>
            <MainSkeleton />
          </div>
        </ThemeContext.Provider>
      );
    } else {
      return (
         <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
           <div className={isDarkMode ? "dark" : ""}>
             <div className="bg-white dark:bg-slate-950 min-h-screen"></div>
           </div>
         </ThemeContext.Provider>
      );
    }
  }

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
      <BrowserRouter>
        <div
          className={`${isDarkMode ? "dark" : ""} bg-white dark:bg-slate-950 min-h-screen font-sans`}
        >
          <div className="mx-auto min-h-screen relative overflow-hidden flex flex-col w-full bg-white dark:bg-slate-950 text-gray-900 dark:text-gray-100">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/apps" element={<AppsPage />} />
              <Route path="/games" element={<GamesPage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/news/:id" element={<NewsDetail />} />
              <Route path="/browse" element={<BrowsePage />} />

              <Route path="/collections" element={<AllCollections />} />
              <Route path="/collection/:id" element={<Collection />} />
              <Route path="/app/:id" element={<AppDetails />} />
              <Route path="/download/:appId" element={<DownloadAppPage />} />
              <Route path="/category/:name" element={<CategoryPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignUpPage />} />
              <Route path="/cp-page0" element={<AdminPanel />} />
              <Route path="/info/:slug" element={<InfoPage />} />
            </Routes>
            <BottomNav />
          </div>
        </div>
      </BrowserRouter>
    </ThemeContext.Provider>
  );
}
