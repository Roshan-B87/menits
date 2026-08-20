"use client";

import React, { useState, useRef, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import AuthPage from './AuthPage';
import { demoData } from '../lib/demoData';
import DashboardApp from './DashboardApp';



// Declare types for Web Speech API
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

interface UserInfo {
  user_id: string;
  role: string;
  name: string;
  grade?: string;
  contact_number?: string;
  subjects?: string[];
  department?: string;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const LANGUAGES = [
  { code: 'en-US', name: 'English' },
  { code: 'hi-IN', name: 'Hindi' },
  { code: 'ta-IN', name: 'Tamil' },
  { code: 'te-IN', name: 'Telugu' },
  { code: 'mr-IN', name: 'Marathi' },
  { code: 'bn-IN', name: 'Bengali' },
  { code: 'gu-IN', name: 'Gujarati' },
  { code: 'pa-IN', name: 'Punjabi' },
  { code: 'kn-IN', name: 'Kannada' },
  { code: 'ml-IN', name: 'Malayalam' },
  { code: 'ur-IN', name: 'Urdu' }
];

const ROLES = [
  { 
    id: 'student', 
    label: 'Student', 
    icon: '🎓', 
    defaultId: 'student_1', 
    colorClasses: { border: 'border-blue-600', bg: 'bg-blue-600', bgLight: 'bg-blue-100', text: 'text-blue-600' } 
  },
  { 
    id: 'parent', 
    label: 'Parent', 
    icon: '👨‍👩‍👧', 
    defaultId: 'parent_1', 
    colorClasses: { border: 'border-green-600', bg: 'bg-green-600', bgLight: 'bg-green-100', text: 'text-green-600' } 
  },
  { 
    id: 'teacher', 
    label: 'Teacher', 
    icon: '👨‍🏫', 
    defaultId: 'teacher_1', 
    colorClasses: { border: 'border-purple-600', bg: 'bg-purple-600', bgLight: 'bg-purple-100', text: 'text-purple-600' } 
  },
  { 
    id: 'principal', 
    label: 'Principal', 
    icon: '🏫', 
    defaultId: 'principal_1', 
    colorClasses: { border: 'border-amber-600', bg: 'bg-amber-600', bgLight: 'bg-amber-100', text: 'text-amber-600' } 
  },
];

export default function Chat() {
  // Auth state
  const [user, setUser] = useState<UserInfo | null>(null);
  const [token, setToken] = useState<string | null>(null);
  
  // Login state
  const [selectedRole, setSelectedRole] = useState(ROLES[0]);
  const [userIdInput, setUserIdInput] = useState(ROLES[0].defaultId);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Chat state
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [avatarState, setAvatarState] = useState<'idle' | 'listening' | 'speaking' | 'thinking'>('idle');
  
  // Modal state for Quick Access
  const [activeModal, setActiveModal] = useState<{title: string, data: any} | null>(null);

  // Settings
  const [language, setLanguage] = useState(LANGUAGES[0]);
  
  // Voice state
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<any>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        
        recognition.onresult = (event: any) => {
          let interimTranscript = '';
          let finalTranscript = '';
          
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
              finalTranscript += event.results[i][0].transcript;
            } else {
              interimTranscript += event.results[i][0].transcript;
            }
          }
          
          if (finalTranscript) {
            setInputValue(prev => prev ? prev + ' ' + finalTranscript : finalTranscript);
          }
        };

        recognition.onstart = () => {
          setIsRecording(true);
          setAvatarState('listening');
        };

        recognition.onend = () => {
          setIsRecording(false);
          setAvatarState('idle');
          // Optional: Could trigger auto-send here if desired
        };

        recognition.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsRecording(false);
          setAvatarState('idle');
        };

        recognitionRef.current = recognition;
      }
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const speak = (text: string) => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language.code;
      
      utterance.onstart = () => setAvatarState('speaking');
      utterance.onend = () => setAvatarState('idle');
      utterance.onerror = () => setAvatarState('idle');
      
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setAvatarState('idle');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError('');

    try {
      // Mock successful login for demo purposes when backend isn't running
      setTimeout(() => {
        setToken("mock_jwt_token_for_demo");
        setUser({
          user_id: userIdInput,
          role: selectedRole.id,
          name: selectedRole.label + " User",
        });
        setIsLoggingIn(false);
      }, 800);
    } catch (err: any) {
      setLoginError(err.message || 'An error occurred during login.');
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    setMessages([]);
    stopSpeaking();
  };

  const handleReset = async () => {
    if (!token) return;
    try {
      await fetch('http://localhost:8000/chat/reset', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setMessages([]);
      stopSpeaking();
    } catch (error) {
      console.error("Chat error:", error);
      // Fallback for demo purposes if backend isn't running
      const fallbackText = "I see you're testing the dashboard! Since the mock backend server isn't running right now, I'm providing this fallback response. Your attendance is currently 91.2%!";
      setMessages(prev => [...prev, { id: Date.now().toString(), role: "assistant", content: fallbackText, timestamp: new Date() }]);
      speak(fallbackText);
    }
  };

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in your browser.");
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.lang = language.code;
      recognitionRef.current.start();
    }
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || !token) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue('');
    setIsLoading(true);
    setAvatarState('thinking');

    // ----------------------------------------------------
    // Required Use Cases Mock Data (Demo Purposes)
    // ----------------------------------------------------
    const query = text.toLowerCase();
    let demoResponse = "";
    
    // Access toy data based on role
    const roleData = demoData[user.role as keyof typeof demoData];

    if (query.includes("attendance") || query.includes("absent")) {
      if (user.role === "student") {
        demoResponse = `Your current attendance is ${(roleData as any).attendance.percentage}. You are well above the required 75% threshold!`;
      } else if (user.role === "parent") {
        demoResponse = `Your child ${(roleData as any).children[0].name}'s attendance is currently ${(roleData as any).children[0].attendance}. They have attended all classes this week.`;
      } else if (user.role === "teacher") {
        demoResponse = "I have marked Rahul absent for today. The class attendance register has been updated.";
      } else if (user.role === "principal") {
        demoResponse = `The overall school attendance today is ${(roleData as any).analytics.overallAttendance}. All critical staff members are present.`;
      }
    } else if (query.includes("fee") || query.includes("due")) {
      if (user.role === "student") {
        demoResponse = `Your fees are currently ${(roleData as any).fees.status}. The next due date is ${(roleData as any).fees.nextDue}.`;
      } else if (user.role === "parent") {
        demoResponse = `You have a total due of ${(roleData as any).fees.totalDue}. Please clear it by ${(roleData as any).fees.dueDate}.`;
      } else if (user.role === "principal") {
        demoResponse = `Current revenue collection stands at ${(roleData as any).analytics.revenueCollection}.`;
      }
    } else if (query.includes("schedule") || query.includes("timetable") || query.includes("classes")) {
      if (user.role === "student") {
        demoResponse = `Your schedule today: ${(roleData as any).schedule}`;
      } else if (user.role === "teacher") {
        demoResponse = `You have ${(roleData as any).classes.length} classes today. Your first class is ${(roleData as any).classes[0].name} at ${(roleData as any).classes[0].time}.`;
      }
    }

    if (!demoResponse) {
      demoResponse = "I am a demo AI assistant. You can ask me about attendance, fees, schedules, or analytics based on your role!";
    }

    if (demoResponse) {
      setTimeout(() => {
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: demoResponse,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiResponse]);
        speak(demoResponse);
        setIsLoading(false);
        setAvatarState('idle');
      }, 1200);
      return;
    }
    // ----------------------------------------------------

    try {
      const response = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ message: text }),
      });

      if (response.status === 429) {
        throw new Error("rate_limit");
      }
      
      if (response.status === 401) {
        handleLogout();
        alert("Session expired. Please log in again.");
        return;
      }

      if (!response.ok) {
        throw new Error("network_error");
      }

      const data = await response.json();
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
      speak(data.response);

    } catch (err: any) {
      // Fallback for demo when backend is down
      const fallbackText = "I noticed the backend server is offline right now, but I can still help you! Your current attendance is 91.2%. Let me know if you need anything else.";
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: fallbackText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      speak(fallbackText);
      setAvatarState('idle');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    sendMessage(inputValue);
  };

  const hasEscalationKeywords = (content: string) => {
    const lowerContent = content.toLowerCase();
    const hasTrigger = ["connect you", "talk to", "escalate", "submit"].some(w => lowerContent.includes(w));
    const hasTarget = ["teacher", "management"].some(w => lowerContent.includes(w));
    return hasTrigger && hasTarget;
  };

  if (!user) {
    return (
      <AuthPage 
        onLogin={(id, roleId) => {
          setIsLoggingIn(true);
          const roleObj = ROLES.find(r => r.id === roleId) || ROLES[0];
          setTimeout(() => {
            setToken("mock_jwt_token_for_demo");
            setUser({
              user_id: id,
              role: roleObj.id,
              name: "Demo " + roleObj.label,
            });
            setIsLoggingIn(false);
          }, 800);
        }}
        onSkip={(roleId) => {
          const roleObj = ROLES.find(r => r.id === roleId) || ROLES[0];
          setToken("mock_jwt_token_for_demo");
          setUser({
            user_id: roleObj.defaultId,
            role: roleObj.id,
            name: "Demo " + roleObj.label,
          });
        }}
      />
    );
  }

  // Dynamic Dashboard Content based on Role
  const dashboardConfig = {
    student: {
      nav: [
        { icon: '⌂', label: 'Dashboard' },
        { icon: '◉', label: 'Chat with AI' },
        { icon: '▣', label: 'Attendance' },
        { icon: '▤', label: 'Academics' },
        { icon: '▧', label: 'Assignments' },
        { icon: '□', label: 'Events' }
      ],
      stats: [
        { icon: '▣', title: 'Attendance', value: '91.2%', sub: 'This Month', growth: '↑ 3.4%', color: 'blue' },
        { icon: '▤', title: 'Assignments', value: '12', sub: 'Pending', growth: '↑ 2', color: 'purple' },
        { icon: '💬', title: 'Messages' },
      ],
      quick: [
        { icon: '📚', title: 'My Subjects', desc: 'View course materials' },
        { icon: '₹', title: 'Fee Details', desc: 'Check fee status' },
        { icon: '♧', title: 'Exam Results', desc: 'View report cards' },
        { icon: '✦', title: 'Leave Request', desc: 'Apply for leave' },
        { icon: '◉', title: 'Chat History', desc: 'View previous chats' }
      ]
    },
    parent: {
      nav: [
        { icon: '⌂', label: 'Dashboard' },
        { icon: '◉', label: 'Chat with AI' },
        { icon: '📈', label: 'Child Progress' },
        { icon: '₹', label: 'Fee Payment' },
        { icon: '👨‍🏫', label: 'Teacher Connect' }
      ],
      stats: [
        { icon: '🎓', title: 'Child Attendance', value: '94.5%', sub: 'This Month', growth: '↑ 1.2%', color: 'green' },
        { icon: '₹', title: 'Fees Due', value: '₹0', sub: 'Cleared', growth: 'Paid', color: 'blue' },
        { icon: '💬', title: 'Messages', value: '2', sub: 'From Teachers', growth: 'New', color: 'purple' },
        { icon: '🏫', title: 'PTMs', value: '1', sub: 'Next Week', growth: 'View', color: 'pink' }
      ],
      quick: [
        { icon: '👥', title: 'My Children', desc: 'View child info' },
        { icon: '₹', title: 'Pay Fees', desc: 'Secure payment' },
        { icon: '📈', title: 'Report Cards', desc: 'View performance' },
        { icon: '✦', title: 'Leave Request', desc: 'Apply for absence' },
        { icon: '👨‍🏫', title: 'Contact Teacher', desc: 'Schedule a meeting' }
      ]
    },
    teacher: {
      nav: [
        { icon: '⌂', label: 'Dashboard' },
        { icon: '◉', label: 'Chat with AI' },
        { icon: '✅', label: 'Mark Attendance' },
        { icon: '📝', label: 'Grading' },
        { icon: '👥', label: 'My Classes' },
        { icon: '📢', label: 'Broadcast' }
      ],
      stats: [
        { icon: '👥', title: 'Classes Today', value: '5', sub: 'Scheduled', growth: '3 Remaining', color: 'purple' },
        { icon: '📝', title: 'Ungraded', value: '34', sub: 'Submissions', growth: 'Action Needed', color: 'pink' },
        { icon: '💬', title: 'Messages', value: '8', sub: 'From Parents', growth: '3 Urgent', color: 'blue' },
        { icon: '✅', title: 'Attendance', value: '100%', sub: 'Marked today', growth: 'Done', color: 'green' }
      ],
      quick: [
        { icon: '✅', title: 'Mark Attendance', desc: 'Voice enabled' },
        { icon: '📝', title: 'Grade Exams', desc: 'Enter student marks' },
        { icon: '👥', title: 'My Classes', desc: 'Manage students' },
        { icon: '📢', title: 'Broadcast', desc: 'Message parents' },
        { icon: '✦', title: 'Leave Request', desc: 'Apply for leave' }
      ]
    },
    principal: {
      nav: [
        { icon: '⌂', label: 'Dashboard' },
        { icon: '◉', label: 'Chat with AI' },
        { icon: '📊', label: 'School Analytics' },
        { icon: '👥', label: 'Staff Directory' },
        { icon: '₹', label: 'Finances' },
        { icon: '📢', label: 'Broadcast' }
      ],
      stats: [
        { icon: '📈', title: 'School Attendance', value: '92.4%', sub: 'Today', growth: '↑ 0.5%', color: 'blue' },
        { icon: '👥', title: 'Active Staff', value: '42/45', sub: 'Present', growth: '3 on leave', color: 'green' },
        { icon: '₹', title: 'Revenue Collection', value: '85%', sub: 'This term', growth: 'On Track', color: 'purple' },
        { icon: '💬', title: 'Escalations', value: '2', sub: 'Pending', growth: 'Action Needed', color: 'pink' }
      ],
      quick: [
        { icon: '📊', title: 'View Analytics', desc: 'School performance' },
        { icon: '👥', title: 'Staff Attendance', desc: 'Monitor teachers' },
        { icon: '₹', title: 'Fee Defaulters', desc: 'View pending lists' },
        { icon: '📢', title: 'Broadcast', desc: 'Message entire school' },
        { icon: '⚙', title: 'Settings', desc: 'System configuration' }
      ]
    }
  };

  const currentConfig = dashboardConfig[user.role as keyof typeof dashboardConfig] || dashboardConfig.student;

  return (
    <DashboardApp 
      messages={messages}
      inputValue={inputValue}
      setInputValue={setInputValue}
      handleSend={handleSend}
      isRecording={isRecording}
      toggleRecording={toggleRecording}
      avatarState={avatarState}
      user={user}
      handleLogout={handleLogout}
    />
  );
}