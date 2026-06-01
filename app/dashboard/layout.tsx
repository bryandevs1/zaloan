"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  HiOutlineHome,
  HiOutlineFolder,
  HiOutlineChartBar,
  HiOutlineCog,
  HiOutlineLogout,
  HiOutlineMenu,
  HiOutlineX,
} from "react-icons/hi";

export default function DashboardLayout({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (token) setIsLoggedIn(true);
    setLoading(false);
  }, []);

  // Listen for login/logout events from DashboardPage
  useEffect(() => {
    const handleStorageChange = () => {
      const token = localStorage.getItem("adminToken");
      setIsLoggedIn(!!token);
    };

    globalThis.addEventListener("storage", handleStorageChange);
    return () => globalThis.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    setIsLoggedIn(false);
  };

  const navigation = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: HiOutlineHome,
      href: "/dashboard",
    },
    {
      id: "applications",
      label: "Applications",
      icon: HiOutlineFolder,
      href: "/dashboard?tab=applications",
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: HiOutlineChartBar,
      href: "/dashboard?tab=stats",
    },
    {
      id: "settings",
      label: "Settings",
      icon: HiOutlineCog,
      href: "/dashboard?tab=settings",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // If not logged in, just render children (DashboardPage handles its own login screen)
  if (!isLoggedIn) {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg"
      >
        {mobileMenuOpen ? (
          <HiOutlineX className="w-5 h-5" />
        ) : (
          <HiOutlineMenu className="w-5 h-5" />
        )}
      </button>

      {/* Sidebar */}
      <aside
        className={`
          ${sidebarCollapsed ? "w-20" : "w-64"} 
          ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"} 
          lg:translate-x-0
          fixed lg:relative
          z-40
          bg-white border-r border-slate-200 
          transition-all duration-300 
          flex flex-col
          h-full
          shadow-lg
        `}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            {!sidebarCollapsed && (
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">ZA</span>
                  </div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    ZaLoan
                  </h1>
                </div>
                <p className="text-xs text-slate-500 mt-1">Admin Dashboard</p>
              </div>
            )}
            {sidebarCollapsed && (
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center mx-auto">
                <span className="text-white font-bold text-sm">ZA</span>
              </div>
            )}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="hidden lg:block p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <svg
                className="w-5 h-5 text-slate-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navigation.map((item) => {
            const currentSearch =
              typeof globalThis !== "undefined" && globalThis.location
                ? globalThis.location.search
                : "";
            const isActive =
              (item.id === "dashboard" &&
                pathname === "/dashboard" &&
                !currentSearch) ||
              (item.id === "applications" &&
                currentSearch.includes("applications")) ||
              (item.id === "analytics" && currentSearch.includes("stats")) ||
              (item.id === "settings" && currentSearch.includes("settings"));

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl transition-all duration-200 flex items-center gap-3 ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700 font-semibold"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!sidebarCollapsed && (
                  <span className="font-medium">{item.label}</span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
          >
            <HiOutlineLogout className="w-5 h-5 flex-shrink-0" />
            {!sidebarCollapsed && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {mobileMenuOpen && (
        <button
          type="button"
          className="fixed inset-0 bg-black/50 z-30 lg:hidden cursor-pointer"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close mobile menu"
        />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
