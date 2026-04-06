import { useState } from "react";
import { AutomationChats } from "./AutomationChats";
import { CallAnalytics } from "./CallAnalytics";
import { CallLogTable } from "./CallLogTable";
import { LiveCallsPanel } from "./LiveCallsPanel";
import { QrLoginRules } from "./QrLoginRules";
import { QrExamplesLogs } from "./QrExamplesLogs";
import { CallDetailDrawer } from "./CallDetailDrawer";
import { Search, Bell, Settings, LogOut, ChevronDown, MessageSquare, Phone, QrCode, Zap, ChevronRight, Activity } from "lucide-react";

export default function ControlCentreDashboard() {
  const [activeMenu, setActiveMenu] = useState("Automation Config");
  const [activeSubMenu, setActiveSubMenu] = useState("Chats");
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [selectedCall, setSelectedCall] = useState(null);
  
  // Handlers
  const handleCallSelect = (call) => setSelectedCall(call);
  const closeCallDetail = () => setSelectedCall(null);

  const MENUS = [
    { label: "Dashboard", icon: Activity },
    { label: "Hotel Onboarding", icon: Settings },
    { label: "Omnichannel", icon: MessageSquare },
    { 
      label: "Automation Config", icon: Zap,
      subItems: ["Overview", "WhatsApp", "SMS", "Email", "Web Chat", "Chats", "Calls"]
    },
    { 
      label: "QR Rules & Logs", icon: QrCode,
      subItems: ["Login", "Examples"]
    }
  ];

  return (
    <div className="flex h-screen w-full bg-background font-sans text-foreground overflow-hidden">
      {/* SIDEBAR */}
      <aside className={`${isSidebarOpen ? "w-60" : "w-20"} bg-card border-r border-border flex flex-col transition-all duration-300 z-10 space-y-4 pt-6`}>
        <div className="px-6 flex items-center justify-center lg:justify-start gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20 shrink-0">H</div>
          {isSidebarOpen && (
            <div className="whitespace-nowrap">
              <h2 className="font-bold text-sm tracking-tight">StayChat Control</h2>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Backend Config</p>
            </div>
          )}
        </div>

        <nav className="flex-1 px-3 overflow-y-auto space-y-1">
          {MENUS.map((menu) => {
            const isActive = activeMenu === menu.label;
            const hasSub = menu.subItems && menu.subItems.length > 0;
            return (
              <div key={menu.label}>
                <div 
                  onClick={() => setActiveMenu(menu.label)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all text-sm font-medium ${
                    isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                  }`}
                >
                  <menu.icon className={`w-4 h-4 ${isActive ? "text-primary" : "opacity-70"}`} />
                  {isSidebarOpen && <span className="flex-1">{menu.label}</span>}
                  {isSidebarOpen && hasSub && <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isActive ? "rotate-90" : ""}`} />}
                </div>

                {/* Submenus */}
                {isSidebarOpen && isActive && hasSub && (
                  <div className="mt-1 mb-2 ml-4 pl-4 border-l-2 border-border/50 flex flex-col gap-1 relative">
                    {menu.subItems.map((sub) => (
                      <div 
                        key={sub}
                        onClick={() => setActiveSubMenu(sub)}
                        className={`text-[13px] py-1.5 px-3 rounded-md cursor-pointer transition-all font-medium ${
                          activeSubMenu === sub ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {sub}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 w-full p-2 rounded-lg bg-card border border-border cursor-pointer hover:border-primary/50 transition-colors">
             <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary shrink-0">GP</div>
             {isSidebarOpen && (
               <div className="flex-1 min-w-0">
                 <p className="text-xs font-semibold truncate">Grand Palace Hotel</p>
                 <p className="text-[10px] text-muted-foreground truncate">Mumbai</p>
               </div>
             )}
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col min-w-0 bg-background/50">
        {/* TOPBAR */}
        <header className="h-16 border-b border-border bg-card/50 backdrop-blur shrink-0 flex items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-semibold flex items-center gap-2">
              <span className="text-muted-foreground">{activeMenu}</span>
              {activeSubMenu && <span className="text-muted-foreground/40">/</span>}
              {activeSubMenu && <span className="text-foreground">{activeSubMenu}</span>}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-9 pr-4 py-2 bg-muted/30 border border-border rounded-full text-xs w-64 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all font-medium placeholder:text-muted-foreground/60" 
              />
            </div>
            <button className="relative w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full ring-2 ring-card"></span>
            </button>
            <button className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Dynamic Content Rendering */}
        <div className="flex-1 overflow-auto p-6 scrollbars-hidden">
          <div className="max-w-7xl mx-auto">
            {activeMenu === "Automation Config" && activeSubMenu === "Chats" && <AutomationChats />}
            
            {activeMenu === "Automation Config" && activeSubMenu === "Calls" && (
              <div className="space-y-8">
                {/* Embedded Tabs or Subsections for Calls */}
                <div className="space-y-2 mb-8">
                  <h2 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2"><Phone className="w-6 h-6 text-primary" /> Call Automation & Logs</h2>
                  <p className="text-muted-foreground text-sm">Monitor live calls, view analytics, and inspect detailed interactions handled by AI.</p>
                </div>
                {/* 1. Live Calls */}
                <section><LiveCallsPanel /></section>
                {/* 2. Analytics */}
                <section><CallAnalytics /></section>
                {/* 3. Log Table */}
                <section><CallLogTable onCallSelect={handleCallSelect} /></section>
              </div>
            )}

            {activeMenu === "QR Rules & Logs" && activeSubMenu === "Login" && <QrLoginRules />}
            
            {activeMenu === "QR Rules & Logs" && activeSubMenu === "Examples" && <QrExamplesLogs />}

            {/* Placeholder for missing active states */}
            {(!["Chats", "Calls", "Login", "Examples"].includes(activeSubMenu)) && (
              <div className="flex flex-col items-center justify-center py-20 text-center opacity-60">
                <Settings className="w-12 h-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium">Under Construction</h3>
                <p className="text-sm text-muted-foreground">The module for {activeSubMenu} is currently being mapped.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Detail Drawer (Global) */}
      <CallDetailDrawer call={selectedCall} open={!!selectedCall} onClose={closeCallDetail} />
    </div>
  );
}
