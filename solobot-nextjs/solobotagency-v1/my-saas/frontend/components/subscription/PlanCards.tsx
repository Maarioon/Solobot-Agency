"use client";

import { useState } from "react";
import { Check, Zap, Rocket, Crown } from "lucide-react";
import { plans, planOrder } from "@/lib/config/plans";
import { cn } from "@/lib/utils";

interface PlanCardsProps {
  currentPlan?: string | null;
}

export function PlanCards({ currentPlan }: PlanCardsProps) {
  const [loading, setLoading] = useState<string | null>(null);

  const handleSubscribe = async (planKey: string) => {
    setLoading(planKey);
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
    try {
      const response = await fetch(`${apiUrl}/api/stripe/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planKey }),
      });
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error("Subscription error:", error);
    } finally {
      setLoading(null);
    }
  };

  const icons = {
    starter: Zap,
    pro: Rocket,
    promax: Crown,
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
      {planOrder.map((key) => {
        const plan = plans[key];
        const Icon = icons[key as keyof typeof icons] || Zap;
        const isCurrent = currentPlan === key;
        const isRecommended = key === "pro";

        return (
          <div 
            key={key} 
            className={cn(
              "relative flex flex-col p-8 bg-white border rounded-3xl transition-all shadow-sm",
              isRecommended ? "border-indigo-600 ring-1 ring-indigo-600" : "border-gray-200",
              isCurrent && "border-emerald-500"
            )}
          >
            {isRecommended && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                Recommended
              </div>
            )}

            <div className="mb-8">
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform hover:scale-110",
                isRecommended ? "bg-indigo-100 text-indigo-600" : "bg-gray-100 text-gray-600"
              )}>
                <Icon size={28} />
              </div>
              <h3 className="text-xl font-bold">{plan.displayName}</h3>
              <div className="flex items-baseline mt-1">
                <span className="text-4xl font-extrabold tracking-tight">${plan.price}</span>
                <span className="ml-1 text-sm font-medium text-gray-500">/month</span>
              </div>
            </div>

            <ul className="space-y-4 mb-8 flex-1">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-gray-600">
                  <Check className="text-emerald-500 shrink-0 mt-0.5" size={16} />
                  {feature}
                </li>
              ))}
              <li className="flex items-start gap-3 text-sm text-gray-600 font-medium">
                <Check className="text-emerald-500 shrink-0 mt-0.5" size={16} />
                Max {plan.maxCustomBots} custom bots
              </li>
            </ul>

            <button
              onClick={() => handleSubscribe(key)}
              disabled={isCurrent || !!loading}
              className={cn(
                "w-full py-4 rounded-2xl text-sm font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed",
                isCurrent 
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : isRecommended
                    ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-200 hover:shadow-indigo-300"
                    : "bg-gray-900 text-white hover:bg-black"
              )}
            >
              {loading === key ? "Working..." : isCurrent ? "Active Plan" : "Upgrade Plan"}
            </button>
          </div>
        );
      })}
    </div>
  );
}
