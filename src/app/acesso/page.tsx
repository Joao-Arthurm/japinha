"use client";

import Image from 'next/image';
import siteConfigData from '@/data/profile.json';
import { SiteConfig } from '@/types/site';

export default function AcessoPage() {
  const siteConfig = siteConfigData as unknown as SiteConfig;
  const config = siteConfig;
  const product = config.productConfig || { enabled: false, welcomeMessage: '', externalLink: '' };
  const profile = config.profile || { name: '', username: '', bio: '', avatar: '', banner: '' };

  return (
    <div className="access-page">
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="navbar-spacer" />
          <div className="navbar-logo">
            <Image src="/assets/logo-black.svg" alt="privacy" width={140} height={42} priority />
          </div>
          <div className="navbar-actions" />
        </div>
      </nav>

      <main className="access-main">
        <div className="access-card">
          <div className="access-success-icon">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>

          <h1 className="access-title">Acesso Liberado!</h1>

          {product.welcomeMessage && (
            <p className="access-welcome">{product.welcomeMessage}</p>
          )}

          {profile.name && (
            <div className="access-profile-hint">
              <Image
                src={profile.avatar || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="}
                alt={profile.name || "Avatar"}
                className="access-avatar"
                width={40}
                height={40}
                unoptimized
              />
              <span>{profile.name} te dá boas-vindas</span>
            </div>
          )}

          {product.externalLink && (
            <a
              href={product.externalLink}
              target="_blank"
              rel="noopener noreferrer"
              className="access-cta-btn"
            >
              Acessar Conteúdo Exclusivo
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginLeft: '8px'}}>
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>
          )}

          <p className="access-footer-note">
            Guarde este link. Você pode acessar sempre que quiser.
          </p>
        </div>
      </main>

      <style jsx>{`
        .access-page {
          min-height: 100vh;
          background: var(--bg-page, #f9f6f2);
        }

        .access-main {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: calc(100vh - 60px);
          padding: 2rem 1rem;
        }

        .access-card {
          background: #fff;
          border-radius: 20px;
          padding: 3rem 2.5rem;
          max-width: 480px;
          width: 100%;
          text-align: center;
          box-shadow: 0 8px 32px rgba(0,0,0,0.10);
        }

        .access-success-icon {
          width: 88px;
          height: 88px;
          background: #f0fdf4;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
        }

        .access-title {
          font-size: 2rem;
          font-weight: 800;
          color: #1e293b;
          margin-bottom: 0.75rem;
          letter-spacing: -0.03em;
        }

        .access-welcome {
          color: #64748b;
          font-size: 1rem;
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .access-profile-hint {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          margin-bottom: 2rem;
          color: #1e293b;
          font-weight: 600;
          font-size: 0.95rem;
        }

        .access-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid #F6842C;
        }

        .access-cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #F6842C;
          color: #fff;
          font-weight: 700;
          font-size: 1rem;
          padding: 1rem 2rem;
          border-radius: 12px;
          text-decoration: none;
          width: 100%;
          transition: background 0.2s, transform 0.1s;
          margin-bottom: 1.25rem;
        }

        .access-cta-btn:hover {
          background: #e07020;
          transform: translateY(-1px);
        }

        .access-footer-note {
          font-size: 0.8rem;
          color: #94a3b8;
        }
      `}</style>
    </div>
  );
}
