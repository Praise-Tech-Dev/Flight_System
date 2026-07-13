import { Outlet } from "react-router-dom";
import Sidebar from "../components/shared/Sidebar";
import TopNav from "../components/shared/TopNav"
// import { Menu } from "lucide-react";
// import { useSidebar } from "../context/SidebarContext";

export default function AppLayout() {
  return (
    <div className="flex h-screen bg-[#F5F6F8]">
      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Right Side */}
      <div className="ml-16 flex min-w-0 flex-1 flex-col overflow-hidden md:ml-64">
      {/* <div className="flex min-w-0 flex-1 flex-col overflow-hidden md:ml-64"> */}
        
        <TopNav />
        {/* Only this area scrolls */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}