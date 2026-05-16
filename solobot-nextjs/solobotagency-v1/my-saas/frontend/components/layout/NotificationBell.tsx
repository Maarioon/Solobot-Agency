"use client";

import { useState, useRef, useEffect } from "react";
import { Bell } from "lucide-react";

const notifications = [
  {
    id: 1,
    title: "Support Response Bot triggered",
    desc: "Replied to 3 new customer tickets automatically.",
    time: "2 mins ago",
    unread: true,
  },
  {
    id: 2,
    title: "Lead Scraper Bot completed",
    desc: "Scraped 142 new leads from LinkedIn.",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: 3,
    title: "Weekly Report generated",
    desc: "Your weekly performance report is ready to view.",
    time: "3 hours ago",
    unread: true,
  },
  {
    id: 4,
    title: "New blueprint available",
    desc: "Invoice & Billing Bot v2.0 is now in the marketplace.",
    time: "Yesterday",
    unread: false,
  },
  {
    id: 5,
    title: "Onboarding Flow Bot paused",
    desc: "Bot paused after reaching your monthly run limit.",
    time: "2 days ago",
    unread: false,
  },
];

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(notifications);
  const ref = useRef<HTMLDivElement>(null);

  const unreadCount = items.filter((n) => n.unread).length;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })));
  }

  function dismiss(id: number) {
    setItems((prev) => prev.filter((n) => n.id !== id));
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative text-gray-400 hover:text-gray-600 transition-colors"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-indigo-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-80 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <span className="text-sm font-semibold text-gray-800">Notifications</span>
            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
              >
                Mark all read
              </button>
            )}
          </div>

          <ul className="max-h-80 overflow-y-auto divide-y divide-gray-50">
            {items.length === 0 ? (
              <li className="px-4 py-8 text-center text-sm text-gray-400">
                No notifications
              </li>
            ) : (
              items.map((n) => (
                <li
                  key={n.id}
                  className={`flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition ${n.unread ? "bg-indigo-50/50" : ""}`}
                >
                  <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${n.unread ? "bg-indigo-600" : "bg-gray-300"}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 leading-snug">{n.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5 leading-snug">{n.desc}</p>
                    <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                  </div>
                  <button
                    onClick={() => dismiss(n.id)}
                    className="text-gray-300 hover:text-gray-500 text-xs mt-0.5 flex-shrink-0"
                    title="Dismiss"
                  >
                    ✕
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
