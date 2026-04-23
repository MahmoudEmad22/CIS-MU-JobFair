'use client';

import Link from 'next/link';
import { CheckCircle, Home } from 'lucide-react';
import Image from 'next/image';

export default function SuccessPage() {
  return (
    <main className="success-main">
      {/* Ambient Glowing Orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <div className="glass success-card animate-bounce-in">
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

        <div className="success-icon-wrapper">
          <div className="icon-pulse-ring" />
          <CheckCircle size={80} className="success-icon draw-check" />
        </div>

        <h1 className="success-title">Success!</h1>
        <p className="success-message">
          Your application has been submitted successfully. Our team will review your CV and get back to you soon.
        </p>

        <div className="actions-container">
          <Link href="/" className="btn btn-primary return-btn">
            <Home size={20} className="btn-icon" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>

      <style jsx>{`
        .success-main {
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
          background: rgba(52, 211, 153, 0.15); /* Success green orb */
          filter: blur(120px);
        }

        .orb-2 {
          bottom: -10%;
          right: -10%;
          background: rgba(59, 130, 246, 0.1); /* Blue orb */
          filter: blur(100px);
        }

        .success-card {
          width: 100%;
          max-width: 500px;
          padding: 3rem 2rem;
          border-radius: 1.5rem;
          text-align: center;
          position: relative;
          z-index: 10;
          background: rgba(15, 23, 42, 0.6) !important;
          border: 1px solid rgba(255, 255, 255, 0.08) !important;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1) !important;
        }

        .logo-container {
          display: flex;
          justify-content: center;
          margin-bottom: 2rem;
        }

        .logo-wrapper {
          filter: drop-shadow(0 0 15px rgba(59, 130, 246, 0.3));
        }

        .success-icon-wrapper {
          display: flex;
          justify-content: center;
          position: relative;
          color: var(--success);
          filter: drop-shadow(0 0 20px rgba(52, 211, 153, 0.4));
          margin-bottom: 1.5rem;
        }

        .icon-pulse-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 80px;
          height: 80px;
          border-radius: 50%;
          border: 2px solid rgba(52, 211, 153, 0.5);
          animation: pulse 2s infinite cubic-bezier(0.4, 0, 0.6, 1);
        }

        @keyframes pulse {
          0% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
          100% { transform: translate(-50%, -50%) scale(1.5); opacity: 0; }
        }

        .success-title {
          font-size: 2.5rem;
          font-weight: 800;
          background: linear-gradient(to bottom, #ffffff 0%, #34d399 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 1rem;
          letter-spacing: -0.02em;
        }

        .success-message {
          color: var(--text-muted);
          font-size: 1.125rem;
          line-height: 1.7;
          font-weight: 500;
        }

        .actions-container {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 2.5rem;
        }

        .return-btn {
          width: 100%;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          font-size: 1.0625rem;
          position: relative;
          overflow: hidden;
        }

        .return-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transform: translateX(-100%);
          transition: transform 0.5s ease;
        }
        
        .return-btn:hover::after {
          transform: translateX(100%);
        }

        .btn-icon {
          transition: transform 0.3s ease;
        }
        
        .return-btn:hover .btn-icon {
          transform: translateX(-3px);
        }

        .animate-bounce-in {
          animation: bounceIn 1s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.8) translateY(20px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </main>
  );
}
