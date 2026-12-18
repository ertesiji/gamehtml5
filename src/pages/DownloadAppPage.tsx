import { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { useNavigate } from "../utils/navigation";
import { getStoreState, getAppById } from "../data";
import {
  Download,
  ShieldCheck,
  CheckCircle,
  Info,
  Smartphone,
  AlertTriangle,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { TopBar, Footer } from "../components/Shared";

export default function DownloadAppPage() {
  const { appId } = useParams<{ appId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const versionParam = searchParams.get("version");
  const manualFileParam = searchParams.get("file");

  const [countdown, setCountdown] = useState(6);
  const [started, setStarted] = useState(false);

  const state = getStoreState();
  const app = appId ? getAppById(appId) : undefined;

  useEffect(() => {
    if (!app) return;

    if (countdown > 0 && !started) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && !started) {
      setStarted(true);
      startDownload();
    }
  }, [countdown, started, app]);

  const startDownload = () => {
    if (!app) return;

    const cleanName = (app.title || "").replace(/[^a-zA-Z0-9]/g, "_").trim();

    // Determine file URL
    let downloadUrl =
      app.apkUrl ||
      `/api/download-apk?appId=${app.id}&appName=${encodeURIComponent(cleanName)}&version=${encodeURIComponent(app.version || "latest")}`;
    let fileExt = ".apk";

    if (manualFileParam) {
      if (manualFileParam === "apk") {
        downloadUrl = app.apkUrl || downloadUrl;
        fileExt = ".apk";
      }
    }

    // For local environments/API download proxy endpoints, trigger a standard direct download or blob anchor click
    const dummyA = document.createElement("a");
    dummyA.href = downloadUrl;

    // Setup target and download name if it's an external url
    if (!downloadUrl.includes("/api/download-apk")) {
      dummyA.target = "_blank";
      dummyA.download = `${cleanName}-${versionParam || app.version || "1.0"}${fileExt}`;
    }

    document.body.appendChild(dummyA);
    dummyA.click();
    setTimeout(() => {
      document.body.removeChild(dummyA);
    }, 2000);
  };

  if (!app) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col pt-0 animate-fade-in text-gray-900 dark:text-gray-100">
        <TopBar />
        <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
          <h2 className="text-2xl font-bold">App Package Not Found</h2>
          <p className="opacity-70 mt-4">
            The application you are trying to download may have been removed.
          </p>
          <button
            onClick={() => navigate("/")}
            className="mt-8 bg-green-500 hover:bg-green-600 px-6 py-2 rounded-xl text-white font-bold"
          >
            Return to Home
          </button>
        </main>
        <Footer />
      </div>
    );
  }

  // Active Ads Configuration Filter
  const activeAds =
    state.siteSettings?.customAds?.filter(
      (ad) => ad.active && ad.placements?.includes("secondary_download"),
    ) || [];
  // Take 2 ads for top and bottom placements
  const topAd = activeAds.length > 0 ? activeAds[0] : null;
  const bottomAd = activeAds.length > 1 ? activeAds[1] : null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col pt-0 animate-fade-in font-sans">
      <TopBar />
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-12">
        {/* Top Ad Placement */}
        {topAd && (
          <div className="w-full max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm flex items-center justify-center p-2 mb-8 relative border border-slate-100 dark:border-slate-800">
            <span className="text-[10px] uppercase font-bold text-gray-400 absolute top-2 right-4 tracking-widest z-10 bg-white/80 dark:bg-slate-900/80 px-2 py-0.5 rounded-md backdrop-blur-sm shadow-sm">
              Advertisement
            </span>
            {topAd.type === "html" && topAd.htmlContent ? (
              <div
                dangerouslySetInnerHTML={{ __html: topAd.htmlContent }}
                className="w-full overflow-hidden flex justify-center py-4 min-h-[100px]"
              />
            ) : topAd.imageUrl ? (
              <a
                href={topAd.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full"
              >
                <img
                  src={topAd.imageUrl}
                  alt={topAd.title}
                  className="w-full object-cover rounded-xl"
                />
              </a>
            ) : null}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Main Content */}
          <div className="lg:col-span-8 space-y-8">
            {/* Download Preparation Card */}
            <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-100 dark:border-slate-800 shadow-sm text-center">
              <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto bg-slate-100 dark:bg-slate-800 rounded-[28px] sm:rounded-[36px] p-2 shadow-sm mb-6 relative">
                <img
                  src={app.icon}
                  alt={app.title}
                  className="w-full h-full rounded-[20px] sm:rounded-[28px] object-cover"
                />
                <div className="absolute -bottom-2 -right-2 bg-green-500 rounded-full p-2 border-4 border-white dark:border-slate-900 text-white">
                  <Download className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">
                Downloading {app.title}
              </h1>
              <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-slate-600 dark:text-slate-400 mb-8">
                <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
                  {app.version || "Latest Version"}
                </span>
                <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
                  {app.apkSize || app.size || "Varies with device"}
                </span>
                <span className="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 px-3 py-1 rounded-full flex items-center gap-1.5 font-bold">
                  <ShieldCheck className="w-4 h-4" /> Verified Safe
                </span>
              </div>

              <div className="max-w-md mx-auto bg-slate-50 dark:bg-slate-950 p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/60 transition-all duration-500">
                {started ? (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 mx-auto flex items-center justify-center mb-4">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                      Download Started!
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                      If your download doesn't begin automatically within a few
                      seconds, click the manual button below.
                    </p>
                    <button
                      onClick={startDownload}
                      className="bg-green-500 hover:bg-green-600 active:scale-95 text-white font-bold py-3 px-8 rounded-2xl transition-all shadow-sm flex items-center gap-2 justify-center mx-auto w-full"
                    >
                      <Download className="w-5 h-5" /> Click here to manually
                      download
                    </button>
                  </div>
                ) : (
                  <div className="animate-in fade-in">
                    <div className="h-24 mx-auto mb-5 flex flex-col items-center justify-center drop-shadow-sm">
                      <div className="w-12 h-12 border-4 border-slate-200 dark:border-slate-800 border-t-green-500 rounded-full animate-spin"></div>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 flex items-center justify-center">
                      Preparing your file
                      <span className="animate-pulse">...</span>
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      Your secure standalone package will begin downloading
                      automatically in a moment.
                    </p>
                  </div>
                )}
              </div>
            </section>

            <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
              <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2 mb-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                <Smartphone className="text-blue-500 bg-blue-50 dark:bg-blue-500/10 p-1.5 rounded-lg w-8 h-8" />{" "}
                How to install {app.title}?
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center font-black shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-1">
                      Wait for download to complete
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      Once the countdown finishes, your browser will download
                      the <strong>.apk</strong> or <strong>.xapk</strong>{" "}
                      installer file natively to your standard Downloads folder.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center font-black shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-1">
                      Enable "Unknown Sources"
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      If this is your first time explicitly installing an APK
                      outside the main Google Play Store, go to{" "}
                      <strong className="text-slate-800 dark:text-slate-200">
                        Settings &gt; Security
                      </strong>{" "}
                      and enable "Allow installations from Unknown Sources" or
                      "Allow from this source" when prompted.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center font-black shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-1">
                      Tap to Install
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      Open your Android File Manager (or browser downloads
                      list), find the downloaded file, tap it, and click
                      "Install". Wait a few seconds for the prompt to confirm
                      installation is complete.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-2xl p-4 flex gap-3 text-sm text-amber-800 dark:text-amber-200">
                <AlertTriangle className="w-5 h-5 shrink-0 text-amber-500" />
                <p>
                  <strong>Note for XAPK files:</strong> If the file ends in
                  .xapk, you will need an XAPK installer utility as it contains
                  OBB data assets alongside the base apk block.
                </p>
              </div>
            </section>

            {/* App Description Box */}
            <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
              <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2 mb-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                <Info className="text-purple-500 bg-purple-50 dark:bg-purple-500/10 p-1.5 rounded-lg w-8 h-8" />{" "}
                About {app.title} Package
              </h3>
              <div className="prose prose-sm dark:prose-invert max-w-none prose-p:leading-relaxed text-slate-600 dark:text-slate-400 mt-2">
                <div className="line-clamp-6">
                  <ReactMarkdown>
                    {app.description ||
                      "No specific detailed description provided for this package build."}
                  </ReactMarkdown>
                </div>
              </div>
            </section>
          </div>

          {/* Right Sidebar Placements (Ads + Metadata) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Secondary Bottom Ad Placement / Sidebar Sidebar */}
            {bottomAd && (
              <div className="w-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm flex items-center justify-center p-3 sm:p-4 border border-slate-100 dark:border-slate-800 relative">
                <span className="text-[10px] uppercase font-bold text-gray-400 absolute top-2 right-4 tracking-widest z-10 bg-white/80 dark:bg-slate-900/80 px-2 py-0.5 rounded-md backdrop-blur-sm shadow-sm">
                  Advertisement
                </span>
                {bottomAd.type === "html" && bottomAd.htmlContent ? (
                  <div
                    dangerouslySetInnerHTML={{ __html: bottomAd.htmlContent }}
                    className="w-full overflow-hidden flex justify-center py-4 min-h-[250px]"
                  />
                ) : bottomAd.imageUrl ? (
                  <a
                    href={bottomAd.link || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full"
                  >
                    <img
                      src={bottomAd.imageUrl}
                      alt={bottomAd.title}
                      className="w-full object-cover rounded-xl"
                    />
                  </a>
                ) : null}
              </div>
            )}

            {/* App Metadata Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
              <h4 className="font-bold text-slate-900 dark:text-white mb-4">
                Package Identity
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-800/60">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Architecture
                  </span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-200">
                    Universal, Arm64-v8a
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-800/60">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Android Version
                  </span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-200">
                    Android 5.0+
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-800/60">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Developer
                  </span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-200 truncate max-w-[150px]">
                    {app.developer ||
                      state.siteSettings.developerName ||
                      "Verified Publisher"}
                  </span>
                </div>
                {app.category && (
                  <div className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-800/60">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Category
                    </span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-200">
                      {app.category}
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Update Date
                  </span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-200">
                    {(app as any).updatedAt
                      ? new Date((app as any).updatedAt).toLocaleDateString()
                      : (app as any).date
                        ? new Date((app as any).date).toLocaleDateString()
                        : new Date().toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
