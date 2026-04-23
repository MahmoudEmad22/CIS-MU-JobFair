'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import ApplicationForm from '@/components/ApplicationForm';

export default function Home() {
  const [initLoading, setInitLoading] = useState(true);

  useEffect(() => {
    // Artificial delay to prevent FOUC and show the requested loading indicator
    const timer = setTimeout(() => {
      setInitLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  if (initLoading) {
    return (
      <main className="form-loading-state">
        <div className="loading-content animate-pulse">
          <div className="spinner"></div>
          <p>Loading Portal...</p>
        </div>
        <style jsx>{`
          .form-loading-state {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .loading-content {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 1.5rem;
            color: var(--text-muted);
            font-size: 1.125rem;
            font-weight: 500;
          }
          .spinner {
            width: 4rem;
            height: 4rem;
            border-radius: 50%;
            border: 4px solid rgba(255,255,255,0.1);
            border-top-color: var(--primary);
            animation: spin 1s infinite linear;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
          .animate-pulse {
            animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
          }
        `}</style>
      </main>
    );
  }

  return (
    <main className="portal-main">
      {/* Ambient Glowing Orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <div className="portal-wrapper">
        <div className="form-container glass animate-fade-in">
          <header className="form-header">
            <div className="logo-wrapper">
              <Image
                src="/logo-white-or.png"
                alt="Code Clouders Logo"
                width={220}
                height={55}
                className="logo"
                priority
              />
            </div>
            <h1 className="form-title">Student Application Portal</h1>
            <p className="form-subtitle">Join Code Clouders and kickstart your tech career</p>
          </header>

          <ApplicationForm />

          <footer className="form-footer">
            <p>© {new Date().getFullYear()} Code Clouders. All rights reserved.</p>
          </footer>
        </div>
      </div>

      <style jsx>{`
        .portal-main {
          min-height: 100vh;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem 1.5rem;
          overflow: hidden;
        }

        .orb {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          pointer-events: none;
        }

        .orb-1 {
          top: -15%;
          left: -15%;
          background: rgba(37, 99, 235, 0.15);
          filter: blur(140px);
        }

        .orb-2 {
          bottom: -15%;
          right: -15%;
          background: rgba(249, 115, 22, 0.1);
          filter: blur(120px);
        }

        .portal-wrapper {
          width: 100%;
          max-width: 800px;
          position: relative;
          z-index: 10;
        }

        .form-container {
          width: 100%;
          background: rgba(15, 23, 42, 0.6) !important;
          border: 1px solid rgba(255, 255, 255, 0.08) !important;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1) !important;
          border-radius: 1.5rem;
          padding: 3rem 2rem;
        }

        @media (min-width: 768px) {
          .form-container {
            padding: 4rem 3.5rem;
          }
        }

        .form-header {
          text-align: center;
          margin-bottom: 3.5rem;
        }

        .logo-wrapper {
          display: flex;
          justify-content: center;
          margin-bottom: 1.5rem;
          filter: drop-shadow(0 0 15px rgba(59, 130, 246, 0.3));
        }

        .logo {
          height: auto;
          max-width: 100%;
        }

        .form-title {
          font-size: 2rem;
          font-weight: 800;
          background: linear-gradient(to bottom, #ffffff 0%, #94a3b8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 0.75rem;
          letter-spacing: -0.02em;
        }

        .form-subtitle {
          color: var(--text-muted);
          font-size: 1.0625rem;
          font-weight: 500;
        }

        .form-footer {
          margin-top: 3.5rem;
          text-align: center;
          font-size: 0.8125rem;
          color: var(--text-muted);
          letter-spacing: 0.025em;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 2rem;
        }

        .animate-fade-in {
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (min-width: 768px) {
          .form-title {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </main>
  );
}
