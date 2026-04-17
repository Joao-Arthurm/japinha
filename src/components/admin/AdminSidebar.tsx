'use client';

import React from 'react';

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
}

interface AdminSidebarProps {
  logoText: string;
  items: SidebarItem[];
  onItemClick: (id: string) => void;
  onLogout: () => void;
  footerItems?: SidebarItem[];
}

export default function AdminSidebar({
  logoText,
  items,
  onItemClick,
  onLogout,
  footerItems = []
}: AdminSidebarProps) {
  return (
    <aside className="admin-sidebar">
      <div className="sidebar-glass-effect" />
      
      <div className="sidebar-logo">
        <span className="logo-text">{logoText}</span>
        <span className="logo-dot">.</span>
        <span className="logo-sub">FACTORY</span>
      </div>

      <nav className="sidebar-nav">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => onItemClick(item.id)}
            className={`nav-item ${item.active ? 'active' : ''}`}
          >
            <div className="nav-icon-wrapper">
              {item.icon}
            </div>
            <span className="nav-label">{item.label}</span>
            {item.active && <div className="active-glow" />}
          </div>
        ))}
      </nav>

      <div className="nav-footer">
        {footerItems.map((item) => (
          <div
            key={item.id}
            onClick={() => onItemClick(item.id)}
            className={`nav-item ${item.active ? 'active' : ''}`}
          >
            <div className="nav-icon-wrapper">
              {item.icon}
            </div>
            <span className="nav-label">{item.label}</span>
          </div>
        ))}
        
        <button onClick={onLogout} className="logout-btn">
          <div className="nav-icon-wrapper">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </div>
          <span className="nav-label">Sair do Terminal</span>
        </button>
      </div>

      <style jsx>{`
        .admin-sidebar {
          width: 280px;
          background: rgba(10, 10, 12, 0.8);
          border-right: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          flex-direction: column;
          padding: 2rem 1.25rem;
          position: fixed;
          height: 100vh;
          z-index: 100;
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }

        .sidebar-glass-effect {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(180deg, rgba(251, 11, 81, 0.03) 0%, transparent 100%);
          pointer-events: none;
          z-index: -1;
        }

        .sidebar-logo {
          display: flex;
          align-items: center;
          padding: 0.5rem 0.75rem 3rem;
          font-weight: 850;
          font-size: 1.4rem;
          letter-spacing: -0.05em;
          color: #fff;
        }

        .logo-dot { color: var(--admin-accent, #FB0B51); }
        .logo-sub {
          font-weight: 400;
          font-size: 0.7rem;
          opacity: 0.4;
          margin-left: 0.6rem;
          letter-spacing: 0.25em;
        }

        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          flex: 1;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.85rem 1rem;
          color: rgba(255, 255, 255, 0.5);
          font-weight: 600;
          font-size: 0.92rem;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border-radius: 12px;
          position: relative;
          overflow: hidden;
        }

        .nav-item:hover {
          color: #fff;
          background: rgba(255, 255, 255, 0.04);
          transform: translateX(4px);
        }

        .nav-item.active {
          color: #fff;
          background: rgba(251, 11, 81, 0.08);
          box-shadow: inset 0 0 0 1px rgba(251, 11, 81, 0.2);
        }

        .nav-icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          opacity: 0.8;
          transition: inherit;
        }

        .nav-item.active .nav-icon-wrapper {
          color: var(--admin-accent, #FB0B51);
          opacity: 1;
        }

        .active-glow {
          position: absolute;
          left: 0;
          top: 25%;
          bottom: 25%;
          width: 3px;
          background: var(--admin-accent, #FB0B51);
          border-radius: 0 4px 4px 0;
          box-shadow: 0 0 15px var(--admin-accent, #FB0B51);
        }

        .nav-footer {
          padding-top: 1.5rem;
          margin-top: auto;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .logout-btn {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.85rem 1rem;
          color: rgba(255, 255, 255, 0.4);
          font-weight: 600;
          font-size: 0.92rem;
          cursor: pointer;
          transition: all 0.3s;
          border-radius: 12px;
          background: none;
          border: none;
          width: 100%;
          text-align: left;
        }

        .logout-btn:hover {
          color: #ff4444;
          background: rgba(255, 68, 68, 0.05);
        }
      `}</style>
    </aside>
  );
}
