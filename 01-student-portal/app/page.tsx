"use client";

import { useState } from "react";
import Chat from "../components/Chat";

export default function Home() {
  const [view, setView] = useState<'landing' | 'chat'>('landing');

  if (view === 'chat') {
    return (
      <main className="min-h-screen w-full">
        <Chat />
      </main>
    );
  }

  return (
    <>
      <div className="hero">
        {/* NAVBAR */}
        <nav className="navbar">
          <div className="nav-container">
            <a href="#" className="brand">
              <div className="brand-icon">X</div>
              <div className="brand-text">
                <span>Mentis AI</span>
                <small>School Assistant</small>
              </div>
            </a>

            <div className="nav-links">
              <a href="#" className="active">Home</a>
              <a href="#features">Features</a>
              <a href="#">Portals</a>
              <a href="#">About Us</a>
            </div>

            <div className="nav-actions">
              <button className="login-btn" onClick={() => setView('chat')}>
                Sign In
              </button>
              <button className="start-btn" onClick={() => setView('chat')}>
                Get Started
              </button>
            </div>
          </div>
        </nav>

        {/* MAIN HERO CONTENT */}
        <div className="flex flex-col items-center justify-center min-h-screen pt-40 px-4 text-center">
          {/* Text is baked into the background image, so we only render the CTA buttons here */}
          
          <div className="flex gap-4 mt-[calc(20rem+8vh)]">
            <button 
              className="start-btn whitespace-nowrap"
              onClick={() => setView('chat')}
            >
              Launch Assistant
            </button>
            <button 
              className="login-btn whitespace-nowrap bg-white/80 backdrop-blur"
              onClick={() => setView('chat')}
            >
              View Demo
            </button>
          </div>
        </div>
      </div>

      {/* FEATURES SECTION */}
      <section id="features" className="features-section">
        <div className="feature-orb feature-orb-one"></div>
        <div className="feature-orb feature-orb-two"></div>
        
        <div className="features-container">
          <div className="section-heading">
            <h2>Meet your new <span>Super Assistant</span></h2>
            <p>Mentis AI adapts to whoever is talking to it, providing instant, personalized access to school data.</p>
          </div>

          <div className="features-grid">
            {/* Student Card */}
            <div className="feature-card">
              <h3>For Students</h3>
              <p>Instantly check your attendance, daily timetable, and upcoming assignments without navigating complex menus.</p>
              <div className="card-arrow">➔</div>
            </div>

            {/* Parent Card */}
            <div className="feature-card">
              <h3>For Parents</h3>
              <p>Stay in the loop. Ask about your child's progress, view report cards, or connect with teachers instantly.</p>
              <div className="card-arrow">➔</div>
            </div>

            {/* Teacher Card */}
            <div className="feature-card">
              <h3>For Teachers</h3>
              <p>Save hours of admin work. Mark attendance by voice, record grades, and communicate with parents effortlessly.</p>
              <div className="card-arrow">➔</div>
            </div>

            {/* Principal Card */}
            <div className="feature-card">
              <h3>For Principals</h3>
              <p>Get bird's-eye analytics of school operations, attendance trends, and staff performance on demand.</p>
              <div className="card-arrow">➔</div>
            </div>

            {/* AI Chat (Wide Card) */}
            <div className="feature-card wide-card chat-card">
              <h3>Human-Like Chat</h3>
              <p>A natural, conversational interface that understands context, remembers history, and routes you to human help when needed.</p>
              
              <div className="mini-chat">
                <div className="mini-message user-message">How much attendance does my child have?</div>
                <div className="mini-message ai-message">Rahul currently has 91.2% attendance. He was present for the last two days.</div>
                <div className="mini-message user-message">Can I talk to his teacher?</div>
                <div className="mini-message ai-message">I can arrange that. Shall I connect you with Mr. Sharma?</div>
              </div>
            </div>

            {/* Voice Input */}
            <div className="feature-card">
              <h3>Voice Enabled</h3>
              <p>Don't want to type? Just speak. Mentis AI listens, understands, and replies with a natural voice.</p>
              <div className="voice-wave">
                <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
              </div>
            </div>

            {/* 11 Languages */}
            <div className="feature-card">
              <h3>11 Languages</h3>
              <p>Inclusive communication for all parents across India.</p>
            </div>
            
            {/* Security */}
            <div className="feature-card">
              <h3>Role-Based Security</h3>
              <p>Strict access controls ensure users only see what they are authorized to see.</p>
              <div className="security-status">
                <span></span> JWT Verified
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="footer">
        <div className="footer-glow"></div>
        
        <div className="footer-container">
          <div className="footer-main">
            
            <div className="footer-brand">
              <a href="#" className="footer-logo">
                <div className="footer-logo-icon">X</div>
                <div>
                  <h3>Mentis AI</h3>
                  <span>School Assistant</span>
                </div>
              </a>
              <p>The smartest way for schools to connect students, parents, teachers, and management in one unified, conversational platform.</p>
              <div className="footer-status">
                <div className="status-dot"></div>
                All Systems Operational
              </div>
            </div>

            <div className="footer-column">
              <h4>Features</h4>
              <a href="#">AI Chatbot</a>
              <a href="#">Voice Recognition</a>
              <a href="#">Multi-Language Support</a>
              <a href="#">Role-Based Access</a>
              <a href="#">Smart Escalation</a>
            </div>

            <div className="footer-column">
              <h4>Portals</h4>
              <a href="#">Student Portal</a>
              <a href="#">Parent Portal</a>
              <a href="#">Teacher Portal</a>
              <a href="#">Management Portal</a>
            </div>

            <div className="footer-column">
              <h4>Company</h4>
              <a href="#">About Us</a>
              <a href="#">Contact</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>

          <div className="footer-cta">
            <div>
              <span className="cta-label">GET STARTED</span>
              <h3>Ready to upgrade your <span>school?</span></h3>
              <p>Experience the future of education management today.</p>
            </div>
            <button className="footer-cta-btn" onClick={() => setView('chat')}>
              Launch Assistant <span>➔</span>
            </button>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2026 Mentis AI Inc. All rights reserved.</p>
            
            <div className="footer-legal">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Cookies</a>
            </div>

            <div className="footer-socials">
              <a href="#" title="Twitter">𝕏</a>
              <a href="#" title="LinkedIn">in</a>
              <a href="#" title="GitHub">gh</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
