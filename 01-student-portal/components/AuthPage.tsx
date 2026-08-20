"use client";

import { useState } from "react";

export default function AuthPage({ onLogin, onSkip }: { onLogin: (user_id: string, role: string) => void, onSkip: (role: string) => void }) {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState('student');
  const [userId, setUserId] = useState("student_1");

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(userId, selectedRole);
  };

  const roleOptions = [
    { id: 'student', label: 'Student', icon: '🎓' },
    { id: 'parent', label: 'Parent', icon: '👨‍👩‍👧' },
    { id: 'teacher', label: 'Teacher', icon: '👨‍🏫' },
    { id: 'principal', label: 'Principal', icon: '🏫' }
  ];

  return (
    <div className="auth-body">
      <main className="auth-container">
        {/* =====================================
             LEFT SIDE
        ====================================== */}
        <section className="left-section">
          <div className="orbit"></div>

          {/* Logo */}
          <div className="logo flex items-center">
            <img src="/mentis.png" alt="Mentis Logo" style={{ height: '48px', width: 'auto' }} />
          </div>

          {/* Main content */}
          <div className="left-content">

            <h1>
              Your Intelligent<br />
              School Assistant<br />
              <span className="gradient-text">for a Smarter Future</span>
            </h1>

            <p className="description">
              Access AI-powered tools to manage academic tasks,
              track progress, communicate with your school,
              and achieve more every day.
            </p>

            <div className="features">
              <div className="feature">
                <div className="feature-icon">💬</div>
                <div>
                  <h4>Smart Conversations</h4>
                  <p>Get instant answers and academic help.</p>
                </div>
              </div>
              <div className="feature">
                <div className="feature-icon">📊</div>
                <div>
                  <h4>Track & Improve</h4>
                  <p>Monitor your performance and growth.</p>
                </div>
              </div>
              <div className="feature">
                <div className="feature-icon">🛡️</div>
                <div>
                  <h4>Secure & Reliable</h4>
                  <p>Your data is protected with top-level security.</p>
                </div>
              </div>
            </div>
          </div>

          {/* AI Avatar */}
          <div className="avatar-wrapper">
            <img src="/ava.png" alt="Mentis Assistant" />
          </div>

          {/* Quote */}
          <div className="quote-card">
            <div className="quote-icon">“</div>
            <p>Empowering students, supporting educators, and shaping the future with AI.</p>
          </div>
        </section>

        {/* =====================================
             RIGHT SIDE
        ====================================== */}
        <section className="right-section">
          <div className="auth-box">
            <div className="welcome">
              <h2>Welcome Back! 👋</h2>
              <p>Sign in to continue to Mentis</p>
            </div>

            {/* Tabs */}
            <div className="tabs">
              <button
                className={`tab ${activeTab === 'login' ? 'active' : ''}`}
                onClick={() => setActiveTab('login')}
              >
                ♙ &nbsp; Login
              </button>
              <button
                className={`tab ${activeTab === 'signup' ? 'active' : ''}`}
                onClick={() => setActiveTab('signup')}
              >
                ♙ &nbsp; Sign Up
              </button>
            </div>

            {/* Role Selection Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '20px' }}>
              {roleOptions.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => { setSelectedRole(role.id); setUserId(`${role.id}_1`); }}
                  style={{
                    padding: '8px 4px',
                    borderRadius: '8px',
                    border: selectedRole === role.id ? '1px solid #3163ff' : '1px solid #dfe4ef',
                    background: selectedRole === role.id ? '#edf2ff' : 'white',
                    color: selectedRole === role.id ? '#3163ff' : '#687493',
                    fontSize: '11px',
                    fontWeight: selectedRole === role.id ? '600' : '500',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <span style={{ fontSize: '16px' }}>{role.icon}</span>
                  {role.label}
                </button>
              ))}
            </div>

            {/* Login form */}
            {activeTab === 'login' ? (
              <form id="loginForm" onSubmit={handleLoginSubmit}>
                <div className="form-group">
                  <label>User ID</label>
                  <div className="input-wrapper">
                    <span>✉</span>
                    <input
                      type="text"
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      placeholder="Enter your user ID"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Password</label>
                  <div className="input-wrapper">
                    <span>🔒</span>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      required
                    />
                    <span className="password-toggle" onClick={() => setShowPassword(!showPassword)} style={{ cursor: 'pointer', position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)' }}>
                      ◉
                    </span>
                  </div>
                </div>

                <div className="form-options" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '15px' }}>
                  <label className="remember" style={{ display: 'flex', gap: '6px', color: '#687493' }}>
                    <input type="checkbox" /> Remember me
                  </label>
                  <a href="#" className="forgot" style={{ color: '#3163ff', textDecoration: 'none' }}>Forgot Password?</a>
                </div>

                <button className="login-btn" type="submit" style={{ width: '100%', height: '40px', background: 'linear-gradient(90deg, #3163ff, #7c3aed)', color: 'white', border: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', boxShadow: '0 8px 20px rgba(49, 99, 255, 0.25)' }}>
                  Login <span>→</span>
                </button>
                
                <button type="button" onClick={() => onSkip(selectedRole)} className="login-btn" style={{ width: '100%', height: '40px', background: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: '600', marginTop: '10px', cursor: 'pointer' }}>
                  Skip for now
                </button>
              </form>
            ) : (
              <div className="text-center py-10">
                <p>Sign up functionality coming soon!</p>
              </div>
            )}

            {/* Social login */}
            <div className="divider">or continue with</div>

            <div className="social-grid">
              <button className="social-btn">
                <strong style={{color: '#4285F4'}}>G</strong> Google
              </button>
              <button className="social-btn">
                <strong>▦</strong> Microsoft
              </button>
              <button className="social-btn full">
                <strong></strong> Apple
              </button>
            </div>

            <p className="signup-text">
              Don't have an account?{' '}
              <a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('signup'); }}>
                Sign Up
              </a>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
