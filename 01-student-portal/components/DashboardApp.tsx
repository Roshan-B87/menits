"use client";
import { useState } from "react";
import Sidebar from "./layout/Sidebar";
import Dashboard from "./dashboard/Dashboard";
import ChatAI from "./chat/ChatAI";
import Attendance from "./attendance/Attendance";
import Academics from "./academics/Academics";
import Assignments from "./assignments/Assignments";
import Events from "./events/Events";
import Announcements from "./announcements/Announcements";
import Reports from "./reports/Reports";
import MyRequests from "./requests/MyRequests";
import Settings from "./settings/Settings";
import Profile from "./profile/Profile";
import HelpSupport from "./support/HelpSupport";

export default function DashboardApp({ 
  messages, 
  inputValue, 
  setInputValue, 
  handleSend, 
  isRecording, 
  toggleRecording,
  avatarState,
  user,
  handleLogout
}: any) {
  const [page, setPage] = useState("dashboard");
  const [profileOpen, setProfileOpen] = useState(false);
  
  return (
    <div className="flex min-h-screen bg-[#F7F8FC] text-[#101828] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Sidebar activePage={page} onNavigate={setPage} onLogout={handleLogout} />
      
      <main className="min-w-0 flex-1 flex flex-col h-screen overflow-hidden">
        {/* TOP HEADER */}
        <header className="h-[72px] shrink-0 border-b border-[#E7EAF3] bg-white flex items-center justify-between px-8 sticky top-0 z-30">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">
              Good Morning, {user?.name?.split(' ')[0] || 'Sarah'}! 👋
            </h1>
            <p className="text-sm text-[#667085]">
              Here’s what’s happening with your school today.
            </p>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              </span>
              <input type="text" placeholder="Search anything..." className="w-64 bg-slate-50 border border-[#E7EAF3] rounded-full pl-9 pr-12 py-2 text-sm outline-none focus:border-[#4F46E5] focus:ring-1 focus:ring-[#4F46E5] transition-all" />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <kbd className="hidden sm:inline-block border bg-white rounded px-1.5 text-[10px] font-mono text-slate-400 font-semibold shadow-sm">⌘</kbd>
                <kbd className="hidden sm:inline-block border bg-white rounded px-1.5 text-[10px] font-mono text-slate-400 font-semibold shadow-sm">K</kbd>
              </div>
            </div>
            
            <div className="hidden lg:flex items-center gap-2">
              <span className="px-3 py-1.5 bg-[#EFF6FF] text-[#4F46E5] rounded-full text-xs font-semibold">I'm a {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Parent'}</span>
              <span className="px-3 py-1.5 bg-slate-50 border border-[#E7EAF3] rounded-full text-xs font-medium text-slate-600">English</span>
            </div>
            
            <button className="relative text-slate-400 hover:text-slate-600 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
              <span className="absolute top-0 right-0 w-2 h-2 bg-[#F04438] rounded-full border-2 border-white"></span>
            </button>
            
            <div className="relative">
              <div className="flex items-center gap-3 cursor-pointer pl-2 border-l border-slate-200" onClick={() => setProfileOpen(!profileOpen)}>
                <div className="w-9 h-9 rounded-full overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 text-slate-500">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-semibold text-slate-800 leading-tight">{user?.name || 'Sarah Jenkins'}</p>
                  <p className="text-xs text-[#667085] capitalize">{user?.role || 'Parent'}</p>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><path d="m6 9 6 6 6-6"/></svg>
              </div>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 py-1 z-50 animate-in fade-in slide-in-from-top-2">
                  <button onClick={handleLogout} className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 font-medium transition-colors">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
          {page === 'dashboard' && <Dashboard user={user} isRecording={isRecording} toggleRecording={toggleRecording} avatarState={avatarState} onNavigate={setPage} />}
          {page === 'chat' && <ChatAI messages={messages} inputValue={inputValue} setInputValue={setInputValue} handleSend={handleSend} isRecording={isRecording} />}
          {page === 'attendance' && <Attendance />}
          {page === 'academics' && <Academics />}
          {page === 'assignments' && <Assignments />}
          {page === 'events' && <Events />}
          {page === 'announcements' && <Announcements />}
          {page === 'reports' && <Reports />}
          {page === 'requests' && <MyRequests />}
          {page === 'settings' && <Settings />}
          {page === 'profile' && <Profile />}
          {page === 'support' && <HelpSupport />}
        </div>
      </main>
    </div>
  );
}
