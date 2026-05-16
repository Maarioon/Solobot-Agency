"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Bot, 
  ArrowLeft, 
  Sparkles, 
  Info,
  ChevronRight,
  ShieldCheck
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function NewBotPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const description = formData.get("description");

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
    try {
      const res = await fetch(`${apiUrl}/api/bots`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to create bot");
      }

      router.push("/dashboard/bots");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <Link 
        href="/dashboard/bots" 
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors group"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        Back to Bot Library
      </Link>

      <div className="flex items-center gap-4">
        <div className="p-4 bg-indigo-600 rounded-3xl text-white shadow-xl shadow-indigo-100">
          <Sparkles size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Create Custom Bot</h1>
          <p className="text-gray-500">Define a new specialized agent for your agency workforce.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border shadow-sm space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-bold text-gray-700">Bot Name</label>
              <input
                id="name"
                name="name"
                required
                placeholder="e.g. Content Strategy Bot"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="description" className="text-sm font-bold text-gray-700">Description</label>
              <textarea
                id="description"
                name="description"
                required
                rows={4}
                placeholder="Describe what this bot does and its main objectives..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-600 outline-none transition-all resize-none"
              />
            </div>

            {error && (
              <div className="p-4 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100 flex items-center gap-2">
                <Info size={16} />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? "Initializing..." : "Deploy Agent"}
              <ChevronRight size={18} />
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 flex items-center justify-center gap-1">
            <ShieldCheck size={12} />
            Project usage limits apply based on your current tier.
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-indigo-50 p-6 rounded-3xl space-y-4">
            <h3 className="font-bold text-indigo-900 flex items-center gap-2">
              <Info size={18} />
              Quick Tips
            </h3>
            <ul className="space-y-3 text-sm text-indigo-700">
              <li className="flex gap-2">
                <span className="font-bold">1.</span>
                Be specific with names to identify bots easily in the sidebar.
              </li>
              <li className="flex gap-2">
                <span className="font-bold">2.</span>
                Descriptions help you remember the context of the agent.
              </li>
              <li className="flex gap-2">
                <span className="font-bold">3.</span>
                You can edit these details later in Settings.
              </li>
            </ul>
          </div>

          <div className="p-6 border rounded-3xl border-dashed text-center space-y-2">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
              <Bot size={20} />
            </div>
            <p className="text-xs font-medium text-gray-500 italic">"I am ready to be born. Give me a purpose."</p>
          </div>
        </div>
      </div>
    </div>
  );
}
