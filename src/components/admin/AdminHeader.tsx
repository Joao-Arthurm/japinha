'use client';

import React from 'react';

interface AdminHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export default function AdminHeader({ title, subtitle, actions }: AdminHeaderProps) {
  return (
    <header className="admin-header-premium reveal">
      <div className="admin-title-group">
        <h1>{title}</h1>
        {subtitle && <p className="admin-subtitle">{subtitle}</p>}
      </div>
      
      {actions && (
        <div className="admin-header-actions">
          {actions}
        </div>
      )}

      <style jsx>{`
        .admin-header-premium {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 4rem;
          padding-top: 1rem;
        }

        .admin-title-group h1 {
          font-size: 3.2rem;
          font-weight: 850;
          letter-spacing: -0.06em;
          margin: 0;
          line-height: 0.95;
          color: #fff;
          filter: drop-shadow(0 0 30px rgba(255, 255, 255, 0.05));
        }

        .admin-subtitle {
          color: rgba(255, 255, 255, 0.4);
          font-size: 1.1rem;
          margin-top: 1.5rem;
          font-weight: 500;
          max-width: 600px;
          line-height: 1.5;
        }

        .admin-header-actions {
          display: flex;
          gap: 1.25rem;
          align-items: center;
        }

        @keyframes reveal {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .reveal {
          animation: reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @media (max-width: 1024px) {
          .admin-header-premium {
            flex-direction: column;
            align-items: flex-start;
            gap: 2rem;
          }
          
          .admin-title-group h1 {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </header>
  );
}
