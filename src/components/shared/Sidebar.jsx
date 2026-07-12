import { NavLink } from "react-router-dom";
import { navigation } from "../../constants/navigation";
import { useUser } from "../../hooks/useUser";
import logo from "../../assets/logo.png";

export default function Sidebar() {
  const { currentUser } = useUser();
  return (
    <aside className="fixed left-0 top-0 z-30 flex h-screen w-16 flex-col bg-slate-900 text-white md:w-64">
      {/* Logo */}
      <div className="border-b border-slate-800 px-3 py-6 text-center md:px-6 md:py-8 md:text-left">
        <h1 className="text-xl font-bold tracking-wide md:text-2xl">
          <div className="flex items-center justify-center gap-2 md:justify-start">
            <div><img src={logo} alt="FlightOps Logo" className="h-10 w-10" /></div>
            <span className="hidden md:inline">FlightOps</span>
          </div>
        </h1>

        <p className="mt-2 hidden text-xs uppercase tracking-[0.15em] text-slate-400 md:block">
          Flight Attendant Management
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 px-2 py-6 md:px-4">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center justify-center gap-3 rounded-lg px-3 py-3 transition-all duration-200 md:justify-start md:px-4 ${
                  isActive
                    ? "bg-primary text-white shadow-sm"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={20} />

              <span className="hidden font-medium md:inline">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-800 p-3 md:p-5">
        <div className="flex items-center justify-center gap-3 md:justify-start">
          <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center font-semibold text-white">
            {currentUser.role === "admin" ? "A" : "O"}
          </div>

          <div className="hidden md:block">
            <p className="font-medium text-white">{currentUser.name}</p>

            <p className="text-sm text-slate-400">{currentUser.role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
