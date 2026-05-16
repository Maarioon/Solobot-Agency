"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const navGroups = [
  {
    label: "COMMAND",
    items: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "My Bots", href: "/dashboard/mybots", active: true },
      { label: "Automation", href: "/dashboard/automation" },
    ],
  },
  {
    label: "EXPLORE",
    items: [
      { label: "Marketplace", href: "/dashboard/marketplace" },
      { label: "Analytics Hub", href: "/dashboard/analytics" },
    ],
  },
  {
    label: "SYSTEM",
    items: [
      { label: "Usage", href: "/dashboard/usage" },
      { label: "Billing", href: "/dashboard/billing" },
      { label: "Settings", href: "/dashboard/settings" },
    ],
  },
];

const bots = [
  { name: "LEAD SCRAPER BOT", status: "Active", runs: "1,247", rate: "99.2%", last: "2 mins ago", active: true },
  { name: "EMAIL OUTREACH BOT", status: "Active", runs: "892", rate: "98.5%", last: "5 mins ago", active: true },
  { name: "CONTENT GENERATOR BOT", status: "Active", runs: "634", rate: "97.8%", last: "10 mins ago", active: true },
  { name: "DATA SYNC BOT", status: "Idle", runs: "445", rate: "96.4%", last: "2 hours ago", active: false },
];

const botTypes = [
  "Lead Scraper Bot",
  "Email Outreach Bot",
  "Content Generator Bot",
  "Data Sync Bot",
];

export default function MyBotPage() {
  const router = useRouter();

  const [showModal, setShowModal] = useState(false);
  const [botName, setBotName] = useState("");
  const [botType, setBotType] = useState(botTypes[0]);

  const handleCreate = () => {
    setShowModal(false);
    setBotName("");
    setBotType(botTypes[0]);
  };

  return (
    <div className="flex bg-[#05070a] text-white min-h-screen">

      {/* SIDEBAR */}
      <aside className="w-52 bg-[#0b1018] border-r border-gray-800 fixed h-screen flex flex-col">
        <div className="flex flex-col items-center pt-5 pb-4 border-b border-gray-800">
          <Image
            src="/images/logo.png"
            alt="logo"
            width={40}
            height={40}
            className="rounded-lg mb-2"
          />
          <span className="text-sm font-black">
            SOLO<span className="text-emerald-400">BOT</span>
          </span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-4">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="text-[9px] text-gray-600 uppercase mb-2">
                {group.label}
              </p>

              {group.items.map((item) => (
                <button
                  key={item.label}
                  onClick={() => router.push(item.href)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs transition
                  ${
                    item.active
                      ? "bg-gray-800 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      {/* MAIN */}
      <div className="ml-52 flex-1 p-8">

        {/* HEADER */}
        <div className="flex justify-between mb-8">
          <h1 className="text-2xl font-bold">My Bots</h1>
          <button
            onClick={() => setShowModal(true)}
            className="bg-purple-600 px-4 py-2 rounded-full text-sm font-bold hover:bg-purple-700"
          >
            + Create Bot
          </button>
        </div>

        {/* BOT GRID */}
        <div className="grid md:grid-cols-2 gap-5">
          {bots.map((bot) => (
            <div
              key={bot.name}
              className="bg-[#0b1018] border border-gray-800 rounded-2xl p-5"
            >
              <h3 className="text-sm font-bold mb-3">{bot.name}</h3>

              <div className="flex items-center gap-2 mb-3">
                <span
                  className={`w-2 h-2 rounded-full ${
                    bot.active ? "bg-emerald-500" : "bg-yellow-500"
                  }`}
                />
                <span
                  className={`text-xs ${
                    bot.active ? "text-emerald-400" : "text-yellow-400"
                  }`}
                >
                  {bot.status}
                </span>
              </div>

              <div className="border-t border-gray-700/50 my-4"></div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-[10px] text-gray-500 mb-1">RUNS</p>
                  <p className="font-bold">{bot.runs}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 mb-1">RATE</p>
                  <p className="font-bold text-emerald-400">{bot.rate}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 mb-1">LAST</p>
                  <p className="font-bold">{bot.last}</p>
                </div>
              </div>

              <div className="border-t border-gray-700/50 my-4"></div>

              <button
                onClick={() => router.push("/dashboard/bots/1")}
                className="w-full border border-blue-800 text-blue-400 py-2 rounded-lg text-xs hover:border-blue-500"
              >
                Configure & View Logs
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center">
          <div className="bg-[#0d1117] border border-gray-800 p-6 rounded-xl w-full max-w-md">

            <h2 className="text-lg font-bold mb-6">Create Bot</h2>

            <input
              value={botName}
              onChange={(e) => setBotName(e.target.value)}
              placeholder="Bot name..."
              className="w-full mb-4 bg-[#161b22] p-3 rounded-lg border border-gray-700"
            />

            <select
              value={botType}
              onChange={(e) => setBotType(e.target.value)}
              className="w-full mb-6 bg-[#161b22] p-3 rounded-lg border border-gray-700"
            >
              {botTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>

            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 text-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleCreate}
                className="flex-1 bg-purple-600 py-2 rounded-lg"
              >
                Create
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}