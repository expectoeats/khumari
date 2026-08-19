"use client";

import { Search } from "lucide-react";

export default function AdminHeader() {
  return (
    <header className="sticky top-0 z-20 h-16 bg-zinc-950 border-b border-zinc-800 px-6 flex items-center justify-between">
      {/* Search bar */}
      <div className="flex-1 max-w-md">
        <button className="w-full flex items-center gap-2 px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-md text-sm text-zinc-400 hover:text-zinc-200 transition group">
          <Search size={16} />
          <span>Search or jump...</span>
          <kbd className="ml-auto text-xs font-mono text-zinc-600 group-hover:text-zinc-500">Ctrl K</kbd>
        </button>
      </div>

      {/* Right side: User profile */}
      <div className="flex items-center gap-4 ml-6">
        <div className="text-right text-sm">
          <div className="text-zinc-100 font-medium">Admin User</div>
          <div className="text-xs text-zinc-500">admin@khumari.com</div>
        </div>
        <div className="h-8 w-8 rounded-md bg-zinc-800 border border-zinc-700 flex items-center justify-center">
          <span className="text-xs font-semibold text-zinc-100">A</span>
        </div>
      </div>
    </header>
  );
}
