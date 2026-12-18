import React from 'react';

export default function MainSkeleton() {
  return (
    <div id="main-root-skeleton" className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col pt-0 animate-fade-in font-sans">
      {/* Premium TopBar Header Placeholder */}
      <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 px-4 sm:px-6 py-3.5 flex items-center justify-between w-full max-w-[1920px] mx-auto">
        <div className="flex items-center gap-3">
          {/* Circular logo/icon outline */}
          <div className="w-10 h-10 rounded-xl shimmer-mask" />
          <div className="flex flex-col gap-1.5">
            <div className="h-4 w-28 rounded-md shimmer-mask" />
            <div className="h-2.5 w-16 rounded shimmer-mask" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full shimmer-mask" />
          <div className="w-20 sm:w-28 h-9 rounded-full shimmer-mask" />
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-[1920px] mx-auto px-4 sm:px-6 py-6 space-y-8 pb-20">
        
        {/* Banner Promotion placeholder */}
        <div className="w-full h-11 rounded-xl shimmer-mask border border-dashed border-slate-200 dark:border-slate-800" />

        {/* Section 1: Hero Slider Carousel */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full shimmer-mask" />
              <div className="h-6 w-52 rounded-md shimmer-mask" />
            </div>
            <div className="h-4 w-12 rounded shimmer-mask" />
          </div>
          
          {/* Card Carousel Slider Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="h-[155px] sm:h-[180px] rounded-3xl shimmer-mask p-5 flex flex-col justify-end space-y-3">
              <div className="h-4 w-40 rounded bg-white/20 dark:bg-slate-900/20" />
              <div className="h-2.5 w-2/3 rounded bg-white/10 dark:bg-slate-900/10" />
            </div>
            <div className="hidden md:flex h-[155px] sm:h-[180px] rounded-3xl shimmer-mask p-5 flex flex-col justify-end space-y-3">
              <div className="h-4 w-44 rounded bg-white/20 dark:bg-slate-900/20" />
              <div className="h-2.5 w-1/2 rounded bg-white/10 dark:bg-slate-900/10" />
            </div>
            <div className="hidden lg:flex h-[155px] sm:h-[180px] rounded-3xl shimmer-mask p-5 flex flex-col justify-end space-y-3">
              <div className="h-4 w-32 rounded bg-white/20 dark:bg-slate-900/20" />
              <div className="h-2.5 w-3/4 rounded bg-white/10 dark:bg-slate-900/10" />
            </div>
          </div>
        </section>

        {/* Section 2: Collection Pills Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full shimmer-mask" />
            <div className="h-6 w-36 rounded-md shimmer-mask" />
          </div>
          
          {/* Responsive Bento Box Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-28 sm:h-32 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-4 flex flex-col justify-between">
                <div className="w-9 h-9 rounded-lg shimmer-mask" />
                <div className="space-y-1.5 font-sans">
                  <div className="h-3 w-20 rounded shimmer-mask" />
                  <div className="h-2.5 w-10 rounded shimmer-mask" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: App List (Vertical Double Columns like App Stores) */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full shimmer-mask" />
            <div className="h-6 w-44 rounded-md shimmer-mask animate-pulse" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex items-center justify-between p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-805/60">
                <div className="flex items-center gap-3">
                  <div className="w-13 h-13 rounded-xl shimmer-mask" />
                  <div className="space-y-2">
                    <div className="h-3.5 w-36 sm:w-48 rounded shimmer-mask" />
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-16 rounded shimmer-mask" />
                      <div className="h-2 w-8 rounded shimmer-mask" />
                    </div>
                  </div>
                </div>
                <div className="w-14 h-7 rounded-full shimmer-mask" />
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* Persistent Bottom Bar Placeholder for Touch Interaction */}
      <footer className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[1920px] bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800/80 flex md:hidden items-center justify-around py-3.5 z-50">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex flex-col items-center gap-1.5">
            <div className="w-5.5 h-5.5 rounded-full shimmer-mask" />
            <div className="h-2 w-10 rounded shimmer-mask" />
          </div>
        ))}
      </footer>
    </div>
  );
}
