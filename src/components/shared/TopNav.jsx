import { Bell, ShieldCheck } from "lucide-react";
import { useLocation } from "react-router-dom";

import { useUser } from "../../hooks/useUser";
import { navigation } from "../../constants/navigation";
import Select from "./Select";

export default function TopNav() {
  const location = useLocation();

  const { currentUser, switchRole } = useUser();

  const currentPage =
    navigation.find((item) => item.path === location.pathname) || navigation[0];

  const pageDescriptions = {
    Dashboard: "Overview of airline operations.",
    Attendants: "Manage flight attendants and duty check-ins.",
    Flights: "Assign attendants to scheduled flights.",
    Incidents: "View and report flight incidents.",
  };

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5">
      {/* Left */}
      <div>
        <h1 className="text-lg font-semibold text-slate-900 sm:text-2xl">
          {currentPage.name}
        </h1>

        <p className="mt-1 hidden text-sm text-slate-500 sm:block">
          {pageDescriptions[currentPage.name]}
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2 sm:gap-4 lg:gap-5">
        <button className="relative rounded-lg border border-slate-200 p-2 hover:bg-slate-50 transition">
          <Bell size={20} className="text-slate-600" />

          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-primary"></span>
        </button>

        <div className="hidden w-40 md:block lg:w-56">
          <Select
            label="Current Role"
            value={currentUser.role}
            onChange={(e) => switchRole(e.target.value)}
            options={[
              {
                value: "admin",
                label: "Admin",
              },
              {
                value: "operations",
                label: "Operations",
              },
            ]}
          />
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-1.5 sm:px-3 sm:py-2 lg:px-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white font-semibold">
            {currentUser.role === "admin" ? "A" : "O"}
          </div>

          <div className="hidden lg:block">
            <p className="text-sm font-medium text-slate-900">
              {currentUser.name}
            </p>

            <div className="flex items-center gap-1 text-xs text-slate-500">
              <ShieldCheck size={14} />

              <span className="capitalize">{currentUser.role}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
