"use client";
import React from "react";
import { useRouter, usePathname } from "next/navigation";
import { Users, Clock, Calendar, DollarSign, FileText, Settings, Building2, LogOut } from "lucide-react";

export default function Navigation() {
  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    { 
      name: "Employees", 
      path: "/admin_dash_emp",
      icon: Users,
      iconColor: "text-blue-400",
      activeBg: "bg-blue-500/20",
      hoverBg: "hover:bg-blue-400/10"
    },
    { 
      name: "Attendance", 
      path: "/admin_dash_attend",
      icon: Clock,
      iconColor: "text-green-400",
      activeBg: "bg-green-500/20",
      hoverBg: "hover:bg-green-400/10"
    },
    { 
      name: "Time Off", 
      path: "/admin_dash_timeoff",
      icon: Calendar,
      iconColor: "text-yellow-400",
      activeBg: "bg-yellow-500/20",
      hoverBg: "hover:bg-yellow-400/10"
    },
    { 
      name: "Payroll", 
      path: "/admin_dash_payroll",
      icon: DollarSign,
      iconColor: "text-purple-400",
      activeBg: "bg-purple-500/20",
      hoverBg: "hover:bg-purple-400/10"
    },
    { 
      name: "Reports", 
      path: "/admin_dash_reports",
      icon: FileText,
      iconColor: "text-orange-400",
      activeBg: "bg-orange-500/20",
      hoverBg: "hover:bg-orange-400/10"
    },
    { 
      name: "Settings", 
      path: "/settings",
      icon: Settings,
      iconColor: "text-gray-400",
      activeBg: "bg-gray-500/20",
      hoverBg: "hover:bg-gray-400/10"
    },
  ];

  const isActive = (path) => {
    if (path === "/profile") {
      return pathname === "/profile";
    }
    if (path === "/settings") {
      return pathname === "/settings";
    }
    return pathname?.startsWith(path);
  };

  const handleLogout = () => {
    router.push("/auth");
  };

  return (
    <aside className="w-64 bg-[#714b67] flex flex-col h-screen shadow-lg border-r border-[#5a3a52]">
      
      <div className="p-5 border-b border-[#8b5f7f] bg-gradient-to-r from-[#714b67] to-[#8b5f7f]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <Building2 className="text-white" size={24} />
            </div>
            <div>
              <p className="text-white font-bold text-lg">WorkZen</p>
              <p className="text-white/70 text-xs">Company Name</p>
            </div>
          </div>
        </div>
        
       
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 justify-center py-2 px-4 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-all duration-200 hover:shadow-md border border-white/30 hover:border-white/50 group"
        >
          <LogOut size={18} className="group-hover:scale-110 transition-transform" />
          <span className="font-semibold text-sm">Logout</span>
        </button>
      </div>

      
      <nav className="flex flex-col p-3 gap-1 mt-2">
        {navItems.map((item) => {
          const active = isActive(item.path);
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              onClick={() => router.push(item.path)}
              className={`group flex items-center gap-3 text-left py-3 px-4 rounded-lg transition-all duration-200 mb-1 ${
                active
                  ? `${item.activeBg} text-white font-semibold shadow-md border-l-4 border-white/50`
                  : `text-white/80 ${item.hoverBg} hover:text-white hover:shadow-sm`
              }`}
            >
              <Icon 
                size={20} 
                className={`${active ? "text-white" : item.iconColor} group-hover:scale-110 transition-transform`} 
              />
              <span className="flex-1 font-medium">{item.name}</span>
              {active && (
                <div className="w-2 h-2 rounded-full bg-white/80"></div>
              )}
            </button>
          );
        })}
      </nav>

      
      <div className="mt-auto p-3 border-t border-[#8b5f7f]">
        <button
          onClick={() => router.push("/profile")}
          className={`w-full flex items-center gap-3 text-left py-3 px-4 rounded-lg transition-all duration-200 ${
            pathname === "/profile"
              ? "bg-white/20 text-white font-semibold shadow-md"
              : "text-white/80 hover:bg-white/10 hover:text-white"
          }`}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center">
            <Users size={16} className="text-white" />
          </div>
          <span className="flex-1 font-medium">My Profile</span>
        </button>
      </div>
    </aside>
  );
}

