import Link from "next/link";
import { Lock, Play, ExternalLink, Bot as BotIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface BotCardProps {
  bot: {
    id: string;
    name: string;
    description: string;
    source: string;
    isLocked: boolean;
  };
}

export function BotCard({ bot }: BotCardProps) {
  return (
    <div className={cn(
      "relative group bg-white border rounded-2xl p-6 transition-all hover:shadow-md",
      bot.isLocked && "opacity-80 grayscale-[0.5]"
    )}>
      <div className="flex justify-between items-start mb-4">
        <div className={cn(
          "p-3 rounded-xl",
          bot.source === "library" ? "bg-indigo-50 text-indigo-600" : "bg-emerald-50 text-emerald-600"
        )}>
          <BotIcon size={24} />
        </div>
        {bot.isLocked && (
          <div className="bg-amber-100 text-amber-700 p-1.5 rounded-full">
            <Lock size={14} />
          </div>
        )}
      </div>

      <h3 className="font-bold text-lg mb-1">{bot.name}</h3>
      <p className="text-sm text-gray-500 mb-6 line-clamp-2">
        {bot.description}
      </p>

      <div className="flex items-center gap-3 mt-auto">
        {bot.isLocked ? (
          <Link
            href="/dashboard/billing"
            className="flex-1 text-center py-2.5 rounded-xl border text-sm font-semibold hover:bg-gray-50 transition-all"
          >
            Upgrade to Unlock
          </Link>
        ) : (
          <Link
            href={`/dashboard/bots/${bot.id}`}
            className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-all shadow-sm"
          >
            <Play size={14} fill="currentColor" />
            Open Bot
          </Link>
        )}
      </div>

      <div className="absolute top-4 right-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-[10px] uppercase tracking-tighter font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded border">
          {bot.source}
        </span>
      </div>
    </div>
  );
}
