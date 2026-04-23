'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Image from 'next/image';
import { LogIn, Loader2, AlertCircle, Mail, Lock } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Invalid login credentials');
      setLoading(false);
    }
  };

  return (
    <main className="login-main">
      {/* Ambient Glowing Orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <div className="glass dashboard-login-card animate-fade-in">
        <div className="logo-container">
          <div className="logo-wrapper">
            <Image
              src="/logo-white-or.png"
              alt="Code Clouders Logo"
              width={180}
              height={45}
              priority
            />
          </div>
        </div>

        <div className="login-header">
          <h1 className="login-title">Admin Portal</h1>
          <p className="login-subtitle">Please sign in to continue</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <div className="input-icon-wrapper">
              <Mail size={18} className="input-icon" />
            </div>
            <input
              type="email"
              required
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="dashboard-input with-icon"
            />
          </div>

          <div className="form-group">
            <div className="input-icon-wrapper">
              <Lock size={18} className="input-icon" />
            </div>
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="dashboard-input with-icon"
            />
          </div>

          {error && (
            <div className="login-error animate-slide-up">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary login-btn"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <LogIn size={20} className="btn-icon" />
            )}
            Sign In to Dashboard
          </button>
        </form>
      </div>

      <style jsx>{`
        .login-main {
          min-height: 100vh;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          overflow: hidden;
        }

        .orb {
          position: absolute;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          pointer-events: none;
        }

        .orb-1 {
          top: -10%;
          left: -10%;
          background: rgba(37, 99, 235, 0.2);
          filter: blur(120px);
        }

        .orb-2 {
          bottom: -10%;
          right: -10%;
          background: rgba(249, 115, 22, 0.1);
          filter: blur(100px);
        }

        .dashboard-login-card {
          width: 100%;
          max-width: 440px;
          padding: 2.5rem;
          border-radius: 1.5rem;
          background: rgba(15, 23, 42, 0.6) !important;
          border: 1px solid rgba(255, 255, 255, 0.08) !important;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1) !important;
          position: relative;
          z-index: 10;
        }

        .logo-container {
          display: flex;
          justify-content: center;
          margin-bottom: 2.5rem;
        }

        .logo-wrapper {
          filter: drop-shadow(0 0 15px rgba(59, 130, 246, 0.3));
        }

        .login-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .login-title {
          font-size: 1.75rem;
          font-weight: 800;
          background: linear-gradient(to bottom, #ffffff 0%, #94a3b8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: -0.02em;
          margin-bottom: 0.5rem;
        }

        .login-subtitle {
          color: var(--text-muted);
          font-weight: 500;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .form-group {
          position: relative;
          display: flex;
          flex-direction: column;
        }

        .input-icon-wrapper {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          pointer-events: none;
          transition: color 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .dashboard-input {
          width: 100%;
          background: rgba(15, 23, 42, 0.5) !important;
          border: 1px solid rgba(255, 255, 255, 0.08) !important;
          color: white !important;
          padding: 0.875rem 1rem;
          border-radius: 0.75rem;
          font-size: 0.9375rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .dashboard-input.with-icon {
          padding-left: 2.75rem !important;
        }

        .dashboard-input:hover {
          border-color: rgba(255, 255, 255, 0.15) !important;
          background: rgba(15, 23, 42, 0.7) !important;
        }

        .dashboard-input:focus {
          border-color: var(--primary) !important;
          background: rgba(15, 23, 42, 0.8) !important;
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.05) !important;
        }

        .dashboard-input:focus + .input-icon-wrapper .input-icon,
        .form-group:focus-within .input-icon {
          color: var(--primary);
          filter: drop-shadow(0 0 8px rgba(59, 130, 246, 0.4));
        }

        .login-error {
          background: rgba(248, 113, 113, 0.1);
          border: 1px solid rgba(248, 113, 113, 0.2);
          color: var(--error);
          padding: 0.875rem;
          border-radius: 0.75rem;
          font-size: 0.875rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .login-btn {
          padding: 1rem;
          font-size: 1.0625rem;
          position: relative;
          overflow: hidden;
          width: 100%;
          margin-top: 0.5rem;
        }
        
        .login-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transform: translateX(-100%);
          transition: transform 0.5s ease;
        }
        
        .login-btn:hover::after {
          transform: translateX(100%);
        }

        .btn-icon {
          transition: transform 0.3s ease;
        }
        
        .login-btn:hover .btn-icon {
          transform: translateX(3px);
        }

        .animate-spin {
          animation: spin 1s linear infinite;
        }

        .animate-slide-up {
          animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .animate-fade-in {
          animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}
