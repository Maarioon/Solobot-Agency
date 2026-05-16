import { auth } from "@clerk/nextjs/server";
import { getActivePlan } from "@/lib/db/queries";
import { PlanCards } from "@/components/subscription/PlanCards";
import { CreditCard, ExternalLink } from "lucide-react";

export default async function BillingPage() {
  const { userId } = auth();

  // ✅ Better handling instead of blank screen
  if (!userId) {
    return (
      <div className="p-8">
        <h1 className="text-xl font-semibold">Not authenticated</h1>
        <p className="text-gray-500">Please log in to view billing.</p>
      </div>
    );
  }

  let plan = null;

  try {
    plan = await getActivePlan(userId);
  } catch (error) {
    console.error("Error fetching plan:", error);
  }

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Billing & Subscriptions
          </h1>
          <p className="text-gray-500">
            Manage your billing details and agency plan.
          </p>
        </div>

        {plan && (
          <form action="/api/stripe/portal" method="POST">
            <button className="flex items-center gap-2 border px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-all">
              <ExternalLink size={18} />
              Stripe Customer Portal
            </button>
          </form>
        )}
      </div>

      {/* CURRENT PLAN CARD */}
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-indigo-100 text-sm font-medium mb-1 uppercase tracking-wider">
              Current Plan
            </p>
            <h2 className="text-4xl font-bold">
              {plan
                ? plan.charAt(0).toUpperCase() + plan.slice(1)
                : "Free Tier"}
            </h2>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
            <CreditCard size={32} />
          </div>
        </div>

        <p className="text-indigo-100 text-sm opacity-80 mt-6 max-w-md">
          Your billing cycle resets on the 1st of every month. Upgrade below to unlock more bots and higher execution limits.
        </p>

        {/* Decorative */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-2xl" />
        <div className="absolute bottom-0 left-1/2 w-64 h-64 bg-white/5 rounded-full -ml-32 -mb-32 blur-2xl" />
      </div>

      {/* PLAN SELECTION */}
      <div className="pt-8">
        <h3 className="text-lg font-bold mb-2">Change Your Plan</h3>
        <p className="text-sm text-gray-500 mb-8">
          Choose the level of AI power your agency needs to grow.
        </p>

        {/* ⚠️ If this breaks, comment it temporarily */}
        <PlanCards currentPlan={plan} />
      </div>

    </div>
  );
}