"use client";

import { useRouter } from "next/navigation";

export default function BotDetailsPage() {
  const router = useRouter();

  return (
    <div className="bg-[#05070a] text-white min-h-screen">

      {/* 🔥 TOP BAR */}
      <div className="flex items-center justify-between px-8 py-4 border-b border-gray-800 bg-[#070b12]">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/dashboard/bots")}
            className="text-gray-400 hover:text-white"
          >
            ←
          </button>

          <h1 className="text-lg font-bold tracking-wide">
            LEAD SCRAPER BOT
          </h1>

          <span className="text-emerald-400 text-xs flex items-center gap-1">
            ● Active
          </span>
        </div>
      </div>

      {/* MAIN */}
      <div className="p-8 grid grid-cols-2 gap-8">

        {/* LEFT PANEL */}
        <div className="space-y-6">

          {/* BOT STATUS */}
          <div className="bg-[#0b1018] p-6 rounded-2xl border border-gray-800 flex justify-between items-center">
            <div>
              <h2 className="text-sm font-bold mb-1">BOT STATUS</h2>
              <p className="text-gray-400 text-xs">
                Bot is running and executing tasks
              </p>
            </div>

            <div className="w-10 h-5 bg-emerald-500 rounded-full"></div>
          </div>

          {/* CONFIG */}
          <div className="bg-[#0b1018] p-6 rounded-2xl border border-gray-800">

            <h2 className="text-sm font-bold mb-4">CONFIGURATION</h2>

            {/* TARGET URL */}
            <div className="mb-5">
              <p className="text-xs text-gray-500 mb-2">TARGET URL</p>
              <div className="bg-[#05070a] p-4 rounded-xl border border-gray-800 text-sm">
                https://example.com/api/leads
              </div>
            </div>

            {/* SELECTOR MAP */}
            <div>
              <p className="text-xs text-gray-500 mb-2">SELECTOR MAP</p>
              <div className="bg-[#05070a] p-4 rounded-xl border border-gray-800 text-xs font-mono whitespace-pre-wrap">
{`{
  "name": ".lead-name",
  "email": ".contact-email",
  "company": ".company-title"
}`}
              </div>
            </div>

          </div>

        </div>

        {/* RIGHT PANEL */}
        <div className="bg-[#05070a] border border-gray-800 rounded-2xl overflow-hidden">

          {/* TERMINAL HEADER */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-gray-800 bg-black">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>

              <span className="text-xs text-gray-400 ml-3">
                Developer Terminal
              </span>
            </div>

            <button className="text-xs text-gray-500 hover:text-white">
              CLEAR
            </button>
          </div>

          {/* TERMINAL BODY */}
          <div className="p-4 h-[520px] overflow-y-auto text-xs font-mono space-y-2">

            <p className="text-gray-400">[13:42:01] Initializing Browser...</p>
            <p className="text-gray-400">[13:42:02] Loading headless Chrome instance</p>
            <p className="text-gray-400">[13:42:03] Navigating to domain...</p>

            <p className="text-emerald-400">[13:42:04] Page loaded successfully</p>

            <p className="text-gray-400">[13:42:05] Executing CSS selector map</p>
            <p className="text-gray-400">[13:42:06] Extracting lead data...</p>

            <p className="text-gray-400">[13:42:07] 15 leads found</p>
            <p className="text-gray-400">[13:42:08] Validating email formats...</p>

            <p className="text-emerald-400">[13:42:09] All emails valid</p>
            <p className="text-emerald-400">[13:42:10] Syncing to DB...</p>
            <p className="text-emerald-400">[13:42:11] Database sync complete</p>

            <p className="text-emerald-400">[13:42:12] Process completed successfully</p>

          </div>

        </div>

      </div>
    </div>
  );
}