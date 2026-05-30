import { useEffect, useState } from "react";
export default function Header() {
  return (
    <header className="flex items-center gap-3 mb-8">
      {/* Logo */}
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
        <svg
          className="w-5 h-5 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      <div>
        <h1 className="text-xl font-bold text-slate-100 tracking-tight">
          Smart Search Reader
        </h1>
        <p className="text-xs text-slate-500">Search · Highlight · Navigate</p>
      </div>

      {/* Offline badge */}
      <OfflineBadge />
    </header>
  );
}

function OfflineBadge() {
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== "undefined" ? !navigator.onLine : false,
  );

  useEffect(() => {
    const goOffline = () => setIsOffline(true);
    const goOnline = () => setIsOffline(false);

    window.addEventListener("offline", goOffline);
    window.addEventListener("online", goOnline);
    return () => {
      window.removeEventListener("offline", goOffline);
      window.removeEventListener("online", goOnline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <span className="ml-auto inline-flex items-center gap-1.5 text-xs bg-amber-500/15 text-amber-400 border border-amber-500/25 rounded-full px-3 py-1">
      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
      Offline
    </span>
  );
}
