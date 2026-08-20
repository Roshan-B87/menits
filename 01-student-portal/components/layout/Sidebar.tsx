import { 
  LayoutDashboard, Bot, CalendarCheck, BookOpen, ClipboardList, 
  CalendarDays, Settings, LogOut, HelpCircle, Megaphone, 
  BarChart3, FileText, User, FileBadge, CreditCard, MessagesSquare
} from "lucide-react";

export default function Sidebar({ activePage, onNavigate, onLogout }: any) {
  const topItems = [
    { label: "Dashboard", key: "dashboard", Icon: LayoutDashboard },
    { label: "Chat with AI", key: "chat", Icon: Bot },
    { label: "Attendance", key: "attendance", Icon: CalendarCheck },
    { label: "Academics", key: "academics", Icon: BookOpen },
    { label: "Assignments", key: "assignments", Icon: ClipboardList },
    { label: "Exams", key: "exams", Icon: FileBadge },
    { label: "Fees & Payments", key: "fees", Icon: CreditCard },
    { label: "Events", key: "events", Icon: CalendarDays },
    { label: "Announcements", key: "announcements", Icon: Megaphone },
    { label: "Reports", key: "reports", Icon: BarChart3 },
    { label: "My Requests", key: "requests", Icon: FileText },
    { label: "Messages", key: "messages", Icon: MessagesSquare },
  ];

  const bottomItems = [
    { label: "Settings", key: "settings", Icon: Settings },
    { label: "Profile", key: "profile", Icon: User },
    { label: "Help & Support", key: "support", Icon: HelpCircle },
    { label: "Logout", key: "logout", Icon: LogOut },
  ];

  return (
    <aside className="hidden w-[250px] shrink-0 border-r border-[#E7EAF3] bg-white p-4 lg:flex lg:flex-col h-screen sticky top-0 overflow-y-auto custom-scrollbar">
      <div className="mb-8 flex items-center gap-3 px-2 py-2 shrink-0">
        <img src="/mentis.png" alt="Mentis Logo" className="h-10 w-auto" />
      </div>
      
      <nav className="space-y-1 flex-1">
        {topItems.map(({ label, key, Icon }) => (
          <button 
            key={key} 
            onClick={() => onNavigate(key)} 
            className={`flex w-full items-center gap-3.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
              activePage === key 
                ? 'bg-[#EEF2FF] text-[#4F46E5]' 
                : 'text-[#667085] hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            <Icon size={18} className={activePage === key ? 'text-[#4F46E5]' : 'text-slate-400'} />
            {label}
          </button>
        ))}
      </nav>

      <div className="mt-8 pt-4 border-t border-slate-100 shrink-0 space-y-1">
        {bottomItems.map(({ label, key, Icon }) => (
          <button 
            key={key} 
            onClick={() => key === 'logout' ? onLogout?.() : onNavigate(key)} 
            className={`flex w-full items-center gap-3.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-all text-[#667085] hover:bg-slate-50 hover:text-slate-800`}
          >
            <Icon size={18} className="text-slate-400" />
            {label}
          </button>
        ))}
      </div>
    </aside>
  );
}