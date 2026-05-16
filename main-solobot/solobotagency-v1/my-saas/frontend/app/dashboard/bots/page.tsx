import { auth } from "@clerk/nextjs/server";
import { getActivePlan, getUserBots } from "@/lib/db/queries";
import { checkBotAccess } from "@/lib/utils/access";
import { bots as libraryBots } from "@/lib/config/bots";
import { BotCard } from "@/components/bots/BotCard";
import { Plus } from "lucide-react";
import Link from "next/link";

export default async function BotsPage() {
  const { userId } = auth();
  
  if (!userId) return null;

  // Fetch data directly on the server
  const plan = await getActivePlan(userId);
  const userBots = await getUserBots(userId);

  // Map library bots
  const mappedLibraryBots = libraryBots
    .filter((bot) => bot.enabled)
    .map((bot) => ({
      id: bot.id,
      name: bot.name,
      description: bot.description,
      source: "library",
      isLocked: !checkBotAccess(plan, bot.id)
    }));

  // Map user bots
  const mappedUserBots = userBots.map((bot: any) => ({
    id: bot.id,
    name: bot.name,
    description: bot.description,
    source: "user",
    isLocked: false
  }));

  const allBots = [...mappedLibraryBots, ...mappedUserBots];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Agency Bots</h1>
          <p className="text-gray-500">Manage your automated workforce and AI agents.</p>
        </div>
        
        <Link 
          href="/dashboard/bots/new"
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-all"
        >
          <Plus size={18} />
          Create New Bot
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {allBots.map((bot) => (
          <BotCard key={bot.id} bot={bot} />
        ))}
      </div>
    </div>
  );
}
