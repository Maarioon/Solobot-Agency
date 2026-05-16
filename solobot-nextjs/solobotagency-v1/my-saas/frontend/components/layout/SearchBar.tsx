"use client";

import { useState, useRef, useEffect } from "react";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";

const searchItems = [
  { label: "Dashboard",     href: "/dashboard",              category: "Pages" },
  { label: "My Bots",       href: "/dashboard/bots",         category: "Pages" },
  { label: "Automation",    href: "/dashboard/automation",   category: "Pages" },
  { label: "Marketplace",   href: "/dashboard/marketplace",  category: "Pages" },
  { label: "Analytics Hub", href: "/dashboard/analytics",    category: "Pages" },
  { label: "Usage",         href: "/dashboard/usage",        category: "Pages" },
  { label: "Billing",       href: "/dashboard/billing",      category: "Pages" },
  { label: "Settings",      href: "/dashboard/settings",     category: "Pages" },

  { label: "Lead Scraper Bot",       href: "/dashboard/bots", category: "Bots" },
  { label: "Support Response Bot",   href: "/dashboard/bots", category: "Bots" },
  { label: "Email Outreach Bot",     href: "/dashboard/bots", category: "Bots" },
  { label: "Content Generator Bot",  href: "/dashboard/bots", category: "Bots" },
  { label: "Data Sync Bot",          href: "/dashboard/bots", category: "Bots" },

  { label: "Lead Follow-Up Sequence",  href: "/dashboard/automation", category: "Automations" },
  { label: "Support Auto-Reply",       href: "/dashboard/automation", category: "Automations" },
  { label: "Weekly Report Generator",  href: "/dashboard/automation", category: "Automations" },
  { label: "Onboarding Email Flow",    href: "/dashboard/automation", category: "Automations" },
];

const categoryIcons: Record<string, string> = {
  Pages:       "🗂️",
  Bots:        "🤖",
  Automations: "⚡",
};

export default function SearchBar() {
  const [query, setQuery]   = useState("");
  const [open, setOpen]     = useState(false);
  const ref                 = useRef<HTMLDivElement>(null);
  const router              = useRouter();

  const results = query.trim().length === 0
    ? []
    : searchItems.filter((item) =>
        item.label.toLowerCase().includes(query.toLowerCase())
      );

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSelect(href: string) {
    setQuery("");
    setOpen(false);
    router.push(href);
  }

  const grouped = results.reduce<Record<string, typeof searchItems>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="relative" ref={ref}>
      <div className="flex items-center gap-3 bg-gray-100 px-4 py-2 rounded-xl w-96">
        <Search className="text-gray-400 w-4 h-4 flex-shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder="Search bots, pages or automations..."
          className="bg-transparent border-none text-sm w-full outline-none text-gray-700 placeholder-gray-400"
        />
        {query && (
          <button onClick={() => { setQuery(""); setOpen(false); }} className="text-gray-400 hover:text-gray-600 text-xs">
            ✕
          </button>
        )}
      </div>

      {open && results.length > 0 && (
        <div className="absolute top-full left-0 mt-2 w-96 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden">
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category}>
              <div className="px-4 pt-3 pb-1 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                {categoryIcons[category]} {category}
              </div>
              {items.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleSelect(item.href)}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition flex items-center gap-3"
                >
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      )}

      {open && query.trim().length > 0 && results.length === 0 && (
        <div className="absolute top-full left-0 mt-2 w-96 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 px-4 py-6 text-center text-sm text-gray-400">
          No results for &quot;{query}&quot;
        </div>
      )}
    </div>
  );
}
