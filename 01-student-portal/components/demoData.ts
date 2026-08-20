import { 
  CalendarDays, ClipboardList, MessageSquare, BookOpen, 
  Trophy, BarChart3, CalendarCheck, TrendingUp, Clock3,
  CheckCircle2, MapPin, Clock, Megaphone, Pin, Download, FileText,
  FileClock, Plus, User, Mail, Phone, GraduationCap,
  Bell, Globe, Lock, ShieldCheck
} from "lucide-react";

export const demoData = {
  user: {
    name: "Demo Student",
    email: "demo@student.edu",
    phone: "+91 98765 43210",
    classInfo: "Class 12 — Section A",
    avatar: "https://i.pravatar.cc/150?img=47"
  },
  
  dashboardStats: [
    { title: "Attendance", value: "91.2%", sub: "This Month", trend: "+3.4%", Icon: CalendarDays },
    { title: "Assignments", value: "12", sub: "Pending", trend: "↑ 2", Icon: ClipboardList },
    { title: "Messages", value: "5", sub: "New", trend: "↑ 1", Icon: MessageSquare },
    { title: "Events", value: "3", sub: "Upcoming", trend: "View all", Icon: CalendarDays }
  ],
  
  attendance: {
    overall: "91.2%",
    thisMonth: "+3.4%",
    classesAttended: "112 / 123",
    subjects: [
      { name: "Mathematics", percentage: 94 },
      { name: "Computer Science", percentage: 91 },
      { name: "Physics", percentage: 88 },
      { name: "English", percentage: 93 },
      { name: "AI & ML", percentage: 90 },
      { name: "Chemistry", percentage: 85 }
    ]
  },
  
  academics: {
    totalSubjects: "8",
    averageScore: "88.4%",
    currentGrade: "A",
    performance: [
      { subject: "Mathematics", score: 88, grade: "A" },
      { subject: "Computer Science", score: 94, grade: "A+" },
      { subject: "Physics", score: 81, grade: "B+" },
      { subject: "English", score: 86, grade: "A" },
      { subject: "AI & ML", score: 92, grade: "A+" },
      { subject: "Chemistry", score: 79, grade: "B" }
    ]
  },
  
  assignments: {
    total: "12",
    pending: "8",
    submitted: "4",
    list: [
      { title: "Machine Learning Report", subject: "AI & ML", dueDate: "22 Aug 2026", status: "Pending" },
      { title: "Physics Lab Record", subject: "Physics", dueDate: "25 Aug 2026", status: "Pending" },
      { title: "React Mini Project", subject: "Computer Science", dueDate: "29 Aug 2026", status: "Submitted" },
      { title: "Mathematics Problem Set", subject: "Mathematics", dueDate: "31 Aug 2026", status: "Pending" },
      { title: "Organic Chemistry Essay", subject: "Chemistry", dueDate: "02 Sep 2026", status: "Pending" }
    ]
  },
  
  events: [
    { day: "28", month: "AUG", title: "Annual Sports Day", location: "Main Ground", time: "9:00 AM" },
    { day: "05", month: "SEP", title: "Parent Teacher Meeting", location: "School Auditorium", time: "11:00 AM" },
    { day: "14", month: "SEP", title: "Science Exhibition", location: "Innovation Hall", time: "10:00 AM" },
    { day: "22", month: "SEP", title: "Inter-School Coding Hackathon", location: "Computer Lab", time: "8:00 AM" }
  ],
  
  announcements: [
    { title: "Annual Sports Day", desc: "Sports Day will be held on 28 August. All students are encouraged to participate. Tryouts start tomorrow.", date: "20 Aug 2026", isImportant: true },
    { title: "PTM Schedule", desc: "Parent Teacher Meeting timings will be shared shortly. Please ensure your parents are available.", date: "18 Aug 2026", isImportant: false },
    { title: "Library Notice", desc: "The library will remain open until 6 PM during examination week.", date: "15 Aug 2026", isImportant: false },
    { title: "AI Hackathon Winners", desc: "Congratulations to the AI Club for securing 1st place in the National Robotics Championship!", date: "10 Aug 2026", isImportant: true }
  ],
  
  reports: [
    { title: "Academic Performance Report", period: "Semester 5", date: "12 Aug 2026" },
    { title: "Attendance Report", period: "July–August 2026", date: "10 Aug 2026" },
    { title: "Assignment Summary", period: "Current Term", date: "05 Aug 2026" },
    { title: "Extracurricular Activity Log", period: "2025-2026", date: "01 Aug 2026" }
  ],
  
  requests: [
    { title: "Leave Request", date: "22 Aug 2026", status: "Pending" },
    { title: "Bonafide Certificate", date: "18 Aug 2026", status: "Approved" },
    { title: "ID Card Correction", date: "12 Aug 2026", status: "Approved" },
    { title: "Library Book Extension", date: "05 Aug 2026", status: "Rejected" }
  ]
};
