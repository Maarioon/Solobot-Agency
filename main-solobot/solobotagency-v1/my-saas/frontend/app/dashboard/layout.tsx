import Sidebar from "@/components/layout/Sidebar";
import NotificationBell from "@/components/layout/NotificationBell";
import SearchBar from "@/components/layout/SearchBar";
import { UserButton } from "@clerk/nextjs";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex bg-gray-50 min-h-screen">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 ml-52 flex flex-col">

        {/* Header */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-8 sticky top-0 z-30">

          {/* Search */}
          <SearchBar />

          {/* Right Side */}
          <div className="flex items-center gap-6">
            <NotificationBell />

            <div className="h-8 w-[1px] bg-gray-200" />

            <UserButton afterSignOutUrl="/" />
          </div>
        </header>

        {/* Page Content */}
        <div className="px-8 pt-8 pb-8">
          {children}
        </div>

      </main>
    </div>
  );
}