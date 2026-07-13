import { useUser } from "../../hooks/useUser";
import logo from "../../assets/logo.png";
import { useSidebar } from "../../context/SidebarContext";
import { X } from "lucide-react";
import { useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navigation } from "../../constants/navigation";

export default function Sidebar() {
  const { currentUser } = useUser();
  const { isOpen, toggleSidebar, closeSidebar } = useSidebar();
  const location = useLocation();
  useEffect(() => {
    closeSidebar();
  }, [location.pathname]);
  return (
    <>
      {/* Overlay (only shows on mobile when open) */}
      {/* <div
        onClick={closeSidebar}
        className={`fixed inset-0 z-20 bg-black/50 transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      /> */}
      {/* <aside
        className={`
          fixed top-0 left-0 z-30
          h-screen
          w-64
          bg-slate-900
          text-white
          transform
          transition-transform
          duration-300

          ${isOpen ? "w-64" : "w-16"}

          md:translate-x-0
        `}
      > */}
      <aside
        className={`
        fixed
        top-0
        left-0
        z-40
        h-screen
        bg-slate-900
        text-white
        flex
        flex-col
        transition-all
        duration-300
        ease-in-out

        ${isOpen ? "w-64" : "w-16"}

        md:w-64
      `}
      >
        {/* <header className="flex items-center justify-between  px-4 py-3 md:hidden">
          {isOpen ? (
            <button
              onClick={closeSidebar}
              className="absolute right-3 top-3 rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white md:hidden"
            >
              <X size={20} />
            </button> 
            ) : (
              <button onClick={toggleSidebar} className="text-slate-700">
                <Menu size={24} />
            </button>
            // )}
          
        </header> */}

        {/* Logo */}
        <div
          className={`border-b border-slate-800 py-6 transition-all duration-300 ${
            isOpen ? "px-4" : "px-2"
          }`}
        >
          <div className="flex items-center gap-3 px-2">
            <img src={logo} alt="FlightOps" className="h-10 w-10 shrink-0" />

            <span
              className={`
              whitespace-nowrap
              overflow-hidden
              transition-all
              duration-300
              text-xl
              md:text-2xl
              font-bold
              ${isOpen ? "opacity-100" : "w-0 opacity-0"}

              md:w-auto md:opacity-100
            `}
            >
              FlightOps
            </span>

            {isOpen && (
              <button onClick={closeSidebar} className="ml-auto md:hidden">
                <X size={22} />
              </button>
            )}
          </div>
          <p className="mt-2 hidden text-sm uppercase tracking-[0.15em] text-slate-400 md:block px-2">
            Flight Attendant Managemnet{" "}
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
                onClick={(e) => {
                  if (!isOpen && window.innerWidth < 768) {
                    e.preventDefault();
                    toggleSidebar();
                    return;
                  }

                  closeSidebar();
                }}
                className={({ isActive }) =>
                  `
                flex
                items-center
                gap-3
                rounded-lg
                py-3
                px-3
                transition-all
                duration-300
                md:justify-start

                ${isOpen ? "px-4" : ""}

                ${isActive
                    ? "bg-primary text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }
              `
                }
              >
                <Icon size={20} className="shrink-0" />

                <span
                  className={`
                  whitespace-nowrap
                  overflow-hidden
                  transition-all
                  duration-300

                  ${isOpen ? "opacity-100" : "w-0 opacity-0"}

                  md:w-auto
                  md:opacity-100
                `}
              >
                  {item.name}
                </span>
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-slate-800 p-3 flex ">
          <div
            className={`flex items-center gap-3 ${
              isOpen ? "" : "justify-center"
            }`}
          >
            <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center font-semibold">
              {currentUser.role === "admin" ? "A" : "O"}
            </div>

            <div
              className={`overflow-hidden transition-all duration-300 ${isOpen ? "opacity-100" : "w-0 opacity-0"} md:w-auto md:opacity-100`}
            >
              <p>{currentUser.name}</p>
              <p className="text-sm text-slate-400">{currentUser.role}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}