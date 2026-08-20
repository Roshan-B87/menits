import { useState, useEffect } from "react";
import { 
  Bot, ArrowUpRight, X, Mic, Send, CalendarDays, ClipboardList, 
  FileBadge, CreditCard, ChevronRight, Activity, Clock
} from "lucide-react";
import { demoData } from "../../lib/demoData";

export default function Dashboard({ user, isRecording, toggleRecording, avatarState, onNavigate }: any) {
  const [activeModal, setActiveModal] = useState<{title: string, data: any} | null>(null);
  const [isWidgetOpen, setIsWidgetOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { role: 'ai', content: `Hi ${user?.name?.split(' ')[0] || 'Sarah'}! 👋\n\nI’m Mentis, your school assistant.\nHow can I help you today?` }
  ]);

  const renderModalContent = (data: any) => {
    if (typeof data !== 'object' || data === null) return <p className="text-[#344054]">{String(data)}</p>;
    if (Array.isArray(data)) {
      return <div className="space-y-4">{data.map((item, i) => <div key={i} className="p-4 bg-slate-50 rounded-xl border border-[#E7EAF3]">{renderModalContent(item)}</div>)}</div>;
    }
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {Object.entries(data).map(([key, val], i) => (
          <div key={i} className="bg-slate-50 p-4 rounded-xl border border-[#E7EAF3]">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#667085] mb-2">{key.replace(/([A-Z])/g, ' $1').trim()}</h4>
            {typeof val === 'object' ? renderModalContent(val) : <p className="font-semibold text-[#101828]">{String(val)}</p>}
          </div>
        ))}
      </div>
    );
  };

  const handleWidgetClick = () => {
    if (isWidgetOpen) return;
    setIsWidgetOpen(true);
    
    // Simulate speech synthesis greeting if it's the first time
    if (chatMessages.length === 1 && 'speechSynthesis' in window) {
      setIsSpeaking(true);
      window.speechSynthesis.cancel();
      const msg = new SpeechSynthesisUtterance(`Hi ${user?.name?.split(' ')[0] || 'Sarah'}! I’m Mentis, your school assistant. How can I help you today?`);
      
      const voices = window.speechSynthesis.getVoices();
      const femaleVoice = voices.find(v => 
        v.name.includes('Female') || v.name.includes('Samantha') || 
        v.name.includes('Google UK English Female') || v.name.includes('Google US English') ||
        v.name.includes('Microsoft Zira') || v.name.includes('Microsoft Hazel')
      ) || voices.find(v => v.lang === 'en-US' && v.name.includes('English'));
      
      if (femaleVoice) msg.voice = femaleVoice;
      msg.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(msg);
    }
  };

  const handleSendMessage = (e?: any) => {
    e?.preventDefault();
    if (!chatInput.trim()) return;
    
    const newMsg = { role: 'user', content: chatInput };
    setChatMessages(prev => [...prev, newMsg]);
    setChatInput("");
    setIsSpeaking(true);

    setTimeout(() => {
      let aiResponse = "I'm here to help! However, I am just a demo version right now.";
      if (newMsg.content.toLowerCase().includes("attendance")) {
        aiResponse = "Your child currently has 91.2% attendance this month. They have been present for all classes this week.";
      } else if (newMsg.content.toLowerCase().includes("fee")) {
        aiResponse = "You have a pending fee of ₹4,250 due on 15th February.";
      }
      
      setChatMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
      
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const msg = new SpeechSynthesisUtterance(aiResponse);
        const voices = window.speechSynthesis.getVoices();
        const femaleVoice = voices.find(v => v.name.includes('Female') || v.name.includes('Samantha')) || voices.find(v => v.lang === 'en-US');
        if (femaleVoice) msg.voice = femaleVoice;
        msg.onend = () => setIsSpeaking(false);
        window.speechSynthesis.speak(msg);
      } else {
        setTimeout(() => setIsSpeaking(false), 3000);
      }
    }, 1000);
  };

  const handleQuickQuestion = (q: string) => {
    setChatInput(q);
    setTimeout(() => handleSendMessage(), 100);
  };

  return (
    <div className="space-y-8 pb-20 max-w-[1600px] mx-auto">
      
      {/* SECTION 1 - KPI CARDS */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-[20px] p-6 border border-[#E7EAF3] shadow-[0_2px_10px_rgba(0,0,0,0.02)] relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] flex items-center justify-center text-[#4F46E5]"><CalendarDays size={20} /></div>
            <span className="px-2.5 py-1 bg-[#ECFDF3] text-[#027A48] rounded-full text-xs font-semibold">↑ 3.4%</span>
          </div>
          <h3 className="text-[#667085] text-sm font-medium mb-1">Attendance</h3>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold text-[#101828]">91.2%</p>
            <span className="text-xs text-[#667085]">This Month</span>
          </div>
        </div>

        <div className="bg-white rounded-[20px] p-6 border border-[#E7EAF3] shadow-[0_2px_10px_rgba(0,0,0,0.02)] relative overflow-hidden hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#F4F3FF] flex items-center justify-center text-[#6D5DFB]"><ClipboardList size={20} /></div>
            <span className="px-2.5 py-1 bg-[#EEF2FF] text-[#4F46E5] rounded-full text-xs font-semibold">2 New</span>
          </div>
          <h3 className="text-[#667085] text-sm font-medium mb-1">Assignments</h3>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold text-[#101828]">12</p>
            <span className="text-xs text-[#667085]">Pending</span>
          </div>
        </div>

        <div className="bg-white rounded-[20px] p-6 border border-[#E7EAF3] shadow-[0_2px_10px_rgba(0,0,0,0.02)] relative overflow-hidden hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4 relative z-20">
            <div className="w-10 h-10 rounded-xl bg-[#FFF4ED] flex items-center justify-center text-[#E67E22]"><FileBadge size={20} /></div>
            <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); onNavigate?.('exams'); }} className="px-2.5 py-1 bg-[#F8F9FC] text-[#667085] rounded-full text-xs font-semibold hover:bg-slate-100 cursor-pointer">View All</button>
          </div>
          <h3 className="text-[#667085] text-sm font-medium mb-1">Exams</h3>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold text-[#101828]">5</p>
            <span className="text-xs text-[#667085]">Upcoming</span>
          </div>
        </div>

        <div className="bg-white rounded-[20px] p-6 border border-[#E7EAF3] shadow-[0_2px_10px_rgba(0,0,0,0.02)] relative overflow-hidden hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#FEF3F2] flex items-center justify-center text-[#D92D20]"><CreditCard size={20} /></div>
            <span className="px-2.5 py-1 bg-[#FEF3F2] text-[#B42318] rounded-full text-xs font-semibold">Due Soon</span>
          </div>
          <h3 className="text-[#667085] text-sm font-medium mb-1">Fees Due</h3>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold text-[#101828]">₹4,250</p>
          </div>
        </div>
      </section>

      {/* SECTION 2 - FULL WIDTH HERO */}
      <section className="rounded-[24px] border border-[#E7EAF3] bg-gradient-to-br from-white via-white to-[#EEF2FF] p-10 shadow-[0_4px_20px_rgba(79,70,229,0.05)] flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#4F46E5 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#4F46E5] rounded-full mix-blend-multiply filter blur-[100px] opacity-10"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#06B6D4] rounded-full mix-blend-multiply filter blur-[100px] opacity-10"></div>
        
        <div className="z-10 w-full max-w-4xl flex flex-col items-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-[#101828] mb-4">Talk to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F46E5] to-[#6D5DFB]">Mentis</span></h2>
          <p className="text-lg text-[#667085] max-w-2xl">Your intelligent school assistant is ready to help you navigate your academic journey. Ask questions, check your progress, find school information, or run quick actions.</p>
          
          <div className="mt-10 flex justify-center flex-wrap gap-3 max-w-3xl">
            {["Check my Attendance", "When is my next Exam?", "Any Fee Dues?", "Show my Timetable", "Latest Announcements", "My Assignments"].map(x => (
              <button key={x} className="rounded-full border border-[#E7EAF3] bg-white/80 backdrop-blur-sm px-5 py-2.5 text-sm font-medium text-[#344054] shadow-sm hover:border-[#4F46E5] hover:text-[#4F46E5] transition-all">
                {x}
              </button>
            ))}
          </div>
          
          <div className="mt-10 w-full max-w-2xl bg-white rounded-full border border-[#E7EAF3] shadow-[0_8px_24px_rgba(0,0,0,0.04)] p-2 flex items-center relative z-20">
            <button className="w-12 h-12 flex items-center justify-center rounded-full text-[#667085] hover:bg-slate-50 transition-colors">
              <Mic size={20} />
            </button>
            <input type="text" placeholder="Ask anything about academics, attendance, fees, exams..." className="flex-1 bg-transparent px-2 text-[15px] outline-none text-[#101828] placeholder:text-[#98A2B3]" />
            <button className="w-12 h-12 flex items-center justify-center rounded-full bg-[#4F46E5] hover:bg-[#4338CA] text-white shadow-md transition-colors">
              <Send size={18} className="ml-1" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3 - ATTENDANCE & ANNOUNCEMENTS */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-[20px] p-6 border border-[#E7EAF3] shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-[#101828]">Attendance Overview</h2>
            <select className="bg-slate-50 border border-[#E7EAF3] text-sm rounded-lg px-3 py-1.5 outline-none text-[#344054] font-medium">
              <option>This Month</option>
              <option>Last Month</option>
            </select>
          </div>
          
          <div className="flex items-end gap-4 mb-8">
            <h3 className="text-4xl font-bold text-[#4F46E5]">91.2%</h3>
            <p className="text-sm text-[#667085] mb-1">Overall attendance</p>
          </div>
          
          <div className="h-48 w-full flex items-end justify-between px-2 gap-2">
            {/* Mock Chart */}
            {[58, 61, 76, 74, 82, 88, 91.2].map((val, i) => (
              <div key={i} className="relative w-full flex flex-col items-center justify-end h-full group">
                <div className="w-full bg-gradient-to-t from-[#EEF2FF] to-[#4F46E5]/20 rounded-t-sm transition-all duration-500 ease-out" style={{ height: `${val}%` }}>
                  <div className="absolute top-0 left-0 right-0 h-1 bg-[#4F46E5]"></div>
                </div>
                <span className="text-[10px] text-[#98A2B3] font-medium mt-3">Wk {i+1}</span>
                {/* Tooltip */}
                <div className="absolute -top-8 bg-[#101828] text-white text-[11px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">{val}%</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[20px] p-6 border border-[#E7EAF3] shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
          <div className="flex justify-between items-center mb-6 relative z-20">
            <h2 className="text-lg font-semibold text-[#101828]">Announcements</h2>
            <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); onNavigate?.('announcements'); }} className="text-sm text-[#4F46E5] font-medium hover:underline cursor-pointer">View All</button>
          </div>
          
          <div className="space-y-5">
            <div className="pb-5 border-b border-slate-100 last:border-0 last:pb-0">
              <div className="flex justify-between items-start mb-2">
                <span className="px-2 py-0.5 bg-[#FEF3F2] text-[#B42318] rounded text-[10px] font-bold uppercase tracking-wide">Important</span>
                <span className="text-xs text-[#98A2B3]">20 Jan, 2025</span>
              </div>
              <h4 className="text-sm font-semibold text-[#101828] mb-1">Annual Sports Day</h4>
              <p className="text-sm text-[#667085] leading-relaxed">Sports Day will be held on 28th January. Tryouts start tomorrow.</p>
            </div>
            
            <div className="pb-5 border-b border-slate-100 last:border-0 last:pb-0">
              <div className="flex justify-between items-start mb-2">
                <span className="px-2 py-0.5 bg-[#FFF4ED] text-[#B54708] rounded text-[10px] font-bold uppercase tracking-wide">Notice</span>
                <span className="text-xs text-[#98A2B3]">18 Jan, 2025</span>
              </div>
              <h4 className="text-sm font-semibold text-[#101828] mb-1">PTM Schedule</h4>
              <p className="text-sm text-[#667085] leading-relaxed">Parent Teacher Meeting on 5th February. Please ensure availability.</p>
            </div>
            
            <div className="pb-5 border-b border-slate-100 last:border-0 last:pb-0">
              <div className="flex justify-between items-start mb-2">
                <span className="px-2 py-0.5 bg-[#EEF2FF] text-[#4F46E5] rounded text-[10px] font-bold uppercase tracking-wide">Event</span>
                <span className="text-xs text-[#98A2B3]">10 Jan, 2025</span>
              </div>
              <h4 className="text-sm font-semibold text-[#101828] mb-1">Science Exhibition</h4>
              <p className="text-sm text-[#667085] leading-relaxed">Annual Science Exhibition on 14th February in the Main Hall.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 - LOWER CONTENT */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Upcoming Events */}
        <div className="bg-white rounded-[20px] p-6 border border-[#E7EAF3] shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
          <div className="flex justify-between items-center mb-6 relative z-20">
            <h2 className="text-lg font-semibold text-[#101828]">Upcoming Events</h2>
            <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); onNavigate?.('events'); }} className="text-sm text-[#4F46E5] font-medium hover:underline cursor-pointer">Calendar</button>
          </div>
          <div className="space-y-4">
            {[
              { d: "28", m: "JAN", t: "Annual Sports Day", date: "28 January, 2025", time: "09:00 AM" },
              { d: "05", m: "FEB", t: "Parent Teacher Meeting", date: "05 February, 2025", time: "11:00 AM" },
              { d: "14", m: "FEB", t: "Science Exhibition", date: "14 February, 2025", time: "02:00 PM" }
            ].map((ev, i) => (
              <div key={i} className="flex gap-4 items-start p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="w-12 h-14 bg-[#EEF2FF] rounded-lg flex flex-col items-center justify-center shrink-0 border border-[#E0E7FF]">
                  <span className="text-[#4F46E5] font-bold text-lg leading-none">{ev.d}</span>
                  <span className="text-[#4F46E5] text-[10px] font-semibold mt-1">{ev.m}</span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#101828] mb-1">{ev.t}</h4>
                  <p className="text-xs text-[#667085] flex items-center gap-1"><CalendarDays size={12}/> {ev.date}</p>
                  <p className="text-xs text-[#667085] flex items-center gap-1 mt-1"><Clock size={12}/> {ev.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Access */}
        <div className="bg-white rounded-[20px] p-6 border border-[#E7EAF3] shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
          <h2 className="text-lg font-semibold text-[#101828] mb-6">Quick Access (Parent)</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { t: "My Children", d: "View child info", k: "children" },
              { t: "Pay Fees", d: "Check fee status", k: "fees" },
              { t: "Report Cards", d: "Academic reports", k: "ptm" },
              { t: "Teacher Connect", d: "Message teachers", k: "profile" },
              { t: "Library", d: "Digital resources", k: "children" },
              { t: "Apply Leave", d: "Submit request", k: "profile" }
            ].map((q, i) => (
              <button 
                key={i} 
                onClick={() => {
                  const roleKey = user?.role || 'parent';
                  const roleData = (demoData as any)[roleKey] || demoData.parent;
                  setActiveModal({ title: q.t, data: roleData[q.k] || roleData });
                }}
                className="text-left p-3 rounded-xl border border-[#E7EAF3] hover:border-[#4F46E5] hover:shadow-sm transition-all group"
              >
                <h4 className="text-sm font-semibold text-[#344054] group-hover:text-[#4F46E5] mb-1">{q.t}</h4>
                <p className="text-[11px] text-[#667085] leading-snug">{q.d}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Academic Progress */}
        <div className="bg-white rounded-[20px] p-6 border border-[#E7EAF3] shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex flex-col">
          <div className="flex justify-between items-center mb-6 shrink-0 relative z-20">
            <h2 className="text-lg font-semibold text-[#101828]">Academic Progress</h2>
            <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); onNavigate?.('academics'); }} className="text-sm text-[#4F46E5] font-medium hover:underline cursor-pointer">View Details</button>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center">
            {/* SVG Donut Chart */}
            <div className="relative w-40 h-40 mb-6">
              <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                <path className="text-slate-100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                <path className="text-[#4F46E5]" strokeDasharray="85, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-[#101828]">85%</span>
                <span className="text-[10px] font-medium text-[#667085] uppercase tracking-wider mt-1">Overall</span>
              </div>
            </div>
            
            <div className="w-full space-y-2">
              <div className="flex justify-between items-center text-xs"><div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#4F46E5]"></span><span className="text-[#344054]">Excellent</span></div><span className="font-semibold">85%</span></div>
              <div className="flex justify-between items-center text-xs"><div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#9E77ED]"></span><span className="text-[#344054]">Good</span></div><span className="font-semibold">10%</span></div>
              <div className="flex justify-between items-center text-xs"><div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#F79009]"></span><span className="text-[#344054]">Average</span></div><span className="font-semibold">5%</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 - RECENT ACTIVITY */}
      <section className="bg-white rounded-[20px] p-6 border border-[#E7EAF3] shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
        <h2 className="text-lg font-semibold text-[#101828] mb-6">Recent Activity</h2>
        <div className="flex flex-wrap gap-x-8 gap-y-4">
          {[
            { a: "Assignment submitted", t: "2 hours ago" },
            { a: "Attendance updated", t: "Today, 09:00 AM" },
            { a: "Fee receipt generated", t: "Yesterday" },
            { a: "Teacher message received", t: "15 Jan, 2025" }
          ].map((act, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400"><Activity size={14}/></div>
              <div>
                <p className="text-sm font-medium text-[#344054]">{act.a}</p>
                <p className="text-xs text-[#98A2B3]">{act.t}</p>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* =========================================
          FLOATING AI AVATAR & CHAT PANEL 
          ========================================= */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        
        {/* Chat Panel */}
        <div className={`mb-4 bg-white rounded-[24px] shadow-[0_12px_40px_rgba(0,0,0,0.12)] border border-[#E7EAF3] w-[400px] h-[600px] flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right ${isWidgetOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-10 pointer-events-none'}`}>
          
          {/* Header */}
          <div className="h-16 px-5 border-b border-[#E7EAF3] bg-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#EEF2FF] flex items-center justify-center shrink-0 border border-[#E0E7FF] overflow-hidden">
                <img src="/ava.png" alt="AI" className="w-full h-full object-cover scale-[1.3] object-center pt-2" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-[#101828] text-sm">Talk to Mentis</h3>
                  <span className="px-1.5 py-0.5 bg-[#F2F4F7] text-[#344054] text-[9px] font-bold uppercase rounded-md tracking-wider">Beta</span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 bg-[#12B76A] rounded-full"></span>
                  <span className="text-[11px] font-medium text-[#12B76A]">Online</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsWidgetOpen(false)} className="w-8 h-8 rounded-full flex items-center justify-center text-[#667085] hover:bg-slate-100 transition-colors">
              <X size={18}/>
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-[#F7F8FC] custom-scrollbar">
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'ai' && (
                  <div className="w-8 h-8 rounded-full bg-white border border-[#E7EAF3] flex items-center justify-center shrink-0 mr-3 overflow-hidden">
                     <img src="/ava.png" alt="AI" className="w-full h-full object-cover scale-[1.3] pt-1" />
                  </div>
                )}
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-[14px] leading-relaxed whitespace-pre-wrap shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-[#4F46E5] text-white rounded-br-sm' 
                    : 'bg-white text-[#344054] border border-[#E7EAF3] rounded-bl-sm'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            
            {/* Quick Prompts (only show if few messages) */}
            {chatMessages.length <= 2 && (
              <div className="pl-11 pr-4 pt-2 space-y-2">
                <p className="text-xs text-[#98A2B3] font-medium uppercase tracking-wider mb-3">Suggested Questions</p>
                {["How is my child's attendance?", "When is the next exam?", "Show my fee status"].map((q, i) => (
                  <button key={i} onClick={() => handleQuickQuestion(q)} className="block w-full text-left px-4 py-2.5 bg-white border border-[#E7EAF3] rounded-xl text-sm text-[#4F46E5] font-medium hover:border-[#4F46E5] hover:shadow-sm transition-all">
                    {q}
                  </button>
                ))}
              </div>
            )}
            {isSpeaking && (
               <div className="flex justify-start items-end gap-2 pl-11">
                 <div className="bg-white border border-[#E7EAF3] rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm h-[46px] flex items-center gap-1.5">
                   <span className="w-1.5 h-1.5 bg-[#4F46E5] rounded-full animate-bounce"></span>
                   <span className="w-1.5 h-1.5 bg-[#4F46E5] rounded-full animate-bounce" style={{animationDelay: '0.15s'}}></span>
                   <span className="w-1.5 h-1.5 bg-[#4F46E5] rounded-full animate-bounce" style={{animationDelay: '0.3s'}}></span>
                 </div>
               </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-[#E7EAF3] shrink-0">
            <form onSubmit={handleSendMessage} className="flex items-end gap-2">
              <button type="button" className="w-10 h-10 rounded-full flex items-center justify-center text-[#667085] hover:bg-slate-100 transition-colors shrink-0">
                <Mic size={20}/>
              </button>
              <div className="flex-1 min-h-[44px] bg-[#F7F8FC] border border-[#E7EAF3] rounded-2xl flex items-center px-4 focus-within:border-[#4F46E5] focus-within:ring-1 focus-within:ring-[#4F46E5] transition-all">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Type your message..." 
                  className="w-full bg-transparent outline-none text-sm text-[#101828] placeholder:text-[#98A2B3] py-2"
                />
              </div>
              <button type="submit" disabled={!chatInput.trim()} className="w-10 h-10 rounded-full bg-[#4F46E5] text-white flex items-center justify-center hover:bg-[#4338CA] transition-colors shrink-0 disabled:opacity-50 disabled:cursor-not-allowed">
                <Send size={16} className="ml-0.5" />
              </button>
            </form>
            <div className="mt-3 text-center">
              <p className="text-[10px] text-[#98A2B3]">Mentis can make mistakes. Please verify important information.</p>
            </div>
          </div>
        </div>

        {/* Floating Avatar Button */}
        <button 
          onClick={handleWidgetClick}
          className={`relative w-20 h-20 rounded-full shadow-[0_8px_30px_rgba(79,70,229,0.3)] border-[3px] border-white bg-gradient-to-b from-[#EEF2FF] to-white hover:scale-105 transition-transform flex items-center justify-center overflow-visible z-50 group`}
        >
          {/* Animated Glow Ring */}
          <div className="absolute -inset-1 bg-[#4F46E5] rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity animate-pulse"></div>
          
          <div className="w-full h-full rounded-full overflow-hidden relative bg-white">
            <img src="/ava.png" alt="AI Avatar" className="w-full h-full object-cover transform -translate-x-[20%] translate-y-[15%] scale-[1.3]" />
          </div>
          
          {/* Online Dot */}
          {!isWidgetOpen && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-[#12B76A] rounded-full border-2 border-white shadow-sm z-10"></span>
          )}
          
          {/* Label */}
          {!isWidgetOpen && (
            <div className="absolute -left-32 top-1/2 -translate-y-1/2 bg-white px-3 py-1.5 rounded-xl shadow-lg border border-[#E7EAF3] text-xs font-semibold text-[#344054] whitespace-nowrap opacity-0 group-hover:opacity-100 group-hover:-translate-x-2 transition-all pointer-events-none">
              Talk to Mentis
              <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-white border-r border-t border-[#E7EAF3] rotate-45"></div>
            </div>
          )}
        </button>
      </div>

      {/* Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm p-4" onClick={() => setActiveModal(null)}>
          <div className="bg-white rounded-3xl w-full max-w-3xl p-8 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6 border-b pb-5 shrink-0">
              <h2 className="text-2xl font-bold text-slate-800">{activeModal.title}</h2>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition-colors"><X size={20}/></button>
            </div>
            <div className="overflow-y-auto flex-1 pr-2 custom-scrollbar">
              {renderModalContent(activeModal.data)}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}