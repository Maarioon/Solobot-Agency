import { UserProfile } from "@clerk/nextjs";

export default function SettingsPage() {
  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500">Manage your profile, security, and preferences.</p>
      </div>

      {/* PROFILE */}
      <div className="rounded-2xl overflow-hidden">
        <UserProfile
          routing="hash"
          appearance={{
            variables: {
              colorPrimary: "#4f46e5",
              colorBackground: "#0f1117",
              colorInputBackground: "#050d18",
              colorInputText: "#f9fafb",
              colorText: "#f9fafb",
              colorTextSecondary: "#9ca3af",
              colorDanger: "#ef4444",
              colorSuccess: "#10b981",
              colorNeutral: "#374151",
              borderRadius: "0.75rem",
              fontFamily: "inherit",
            },
            elements: {
              card: "shadow-none border border-gray-800 bg-[#0f1117]",
              navbar: "bg-[#050d18] border-r border-gray-800",
              navbarButton: "text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg",
              navbarButtonActive: "text-white bg-indigo-600/20 border-indigo-500",
              pageScrollBox: "bg-[#0f1117]",
              headerTitle: "text-white",
              headerSubtitle: "text-gray-400",
              profileSectionTitle: "text-gray-300 border-b border-gray-800",
              profileSectionContent: "text-gray-300",
              profileSectionPrimaryButton: "text-indigo-400 hover:text-indigo-300",
              formFieldLabel: "text-gray-300",
              formFieldInput: "bg-[#050d18] border-gray-700 text-white placeholder-gray-600 focus:border-indigo-500",
              formButtonPrimary: "bg-indigo-600 hover:bg-indigo-700 text-white",
              formButtonReset: "text-gray-400 hover:text-white",
              badge: "bg-indigo-600/20 text-indigo-400 border border-indigo-500/30",
              dividerLine: "bg-gray-800",
              dividerText: "text-gray-500",
              avatarBox: "border-2 border-gray-700",
              userPreviewMainIdentifier: "text-white",
              userPreviewSecondaryIdentifier: "text-gray-400",
              accordionTriggerButton: "text-gray-300 hover:text-white",
              alertText: "text-gray-300",
              identityPreviewText: "text-gray-300",
              identityPreviewEditButton: "text-indigo-400 hover:text-indigo-300",
            },
          }}
        />
      </div>

    </div>
  );
}
