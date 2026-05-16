import { auth } from "@clerk/nextjs/server";
import { getActivePlan } from "@/lib/db/queries";
import { checkBotAccess } from "@/lib/utils/access";
import { bots as libraryBots } from "@/lib/config/bots";
import { notFound, redirect } from "next/navigation";
import { 
  Send, 
  Bot as BotIcon, 
  Info, 
  Settings as SettingsIcon,
  ShieldCheck
} from "lucide-react";

import { ChatInterface } from "@/components/bots/ChatInterface";

export default async function BotDetailPage({ params }: { params: { botId: string } }) {
  const { userId } = auth();
  if (!userId) return null;

  const bot = libraryBots.find((b) => b.id === params.botId);
  if (!bot) return notFound();

  const plan = await getActivePlan(userId);
  const isLocked = !checkBotAccess(plan, bot.id);

  if (isLocked) {
    redirect("/dashboard/billing");
  }

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] gap-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center border-b pb-6">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600 ring-4 ring-indigo-50/50">
            <BotIcon size={28} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{bot.name}</h1>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-xs text-emerald-600 font-medium">Ready to assist</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2.5 rounded-xl border hover:bg-gray-50 text-gray-500 transition-colors">
            <Info size={20} />
          </button>
          <button className="p-2.5 rounded-xl border hover:bg-gray-50 text-gray-500 transition-colors">
            <SettingsIcon size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-3xl border shadow-sm flex flex-col overflow-hidden">
        <ChatInterface botId={bot.id} botName={bot.name} />
      </div>
    </div>
  );
}
