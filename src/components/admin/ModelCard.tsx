'use client';

import React from 'react';
import NextImage from 'next/image';

interface ModelCardProps {
  name: string;
  username: string;
  avatar?: string;
  banner?: string;
  isActive?: boolean;
  onClick: () => void;
  onPreviewClick: (e: React.MouseEvent) => void;
}

export default function ModelCard({ 
  name, 
  username, 
  avatar, 
  banner, 
  isActive = true,
  onClick,
  onPreviewClick
}: ModelCardProps) {
  return (
    <div className="model-premium-card reveal" onClick={onClick}>
      <div className="card-badge">{isActive ? 'Ativa' : 'Pausada'}</div>
      
      <div className="card-media-wrapper">
        {banner ? (
          <NextImage 
            src={banner} 
            alt={name} 
            fill 
            className="card-banner-img"
            unoptimized 
          />
        ) : (
          <div className="banner-placeholder">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
            </svg>
          </div>
        )}
        <div className="card-overlay" />
      </div>

      <div className="card-content">
        <div className="card-avatar-wrapper">
          {avatar ? (
            <NextImage 
              src={avatar} 
              alt={name} 
              width={72} 
              height={72} 
              className="card-avatar-img"
              unoptimized 
            />
          ) : (
            <div className="avatar-placeholder" />
          )}
        </div>

        <div className="card-info">
          <h3>{name}</h3>
          <p className="username">@{username}</p>
        </div>

        <div className="card-actions">
          <button className="btn-main-action">
            Gerenciar Perfil
          </button>
          <button 
            className="btn-icon-action" 
            onClick={(e) => {
              e.stopPropagation();
              onPreviewClick(e);
            }}
            title="Ver site ao vivo"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </button>
        </div>
      </div>

      <style jsx>{`
        .model-premium-card {
          background: #121215;
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 24px;
          cursor: pointer;
          transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          overflow: hidden;
          width: 100%;
        }

        .model-premium-card:hover {
          border-color: var(--admin-accent, #FB0B51);
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 30px 60px -15px rgba(0, 0, 0, 0.6), 
                      0 0 40px -10px rgba(251, 11, 81, 0.15);
        }

        .card-badge {
          position: absolute;
          top: 1.25rem;
          right: 1.25rem;
          background: var(--admin-accent, #FB0B51);
          color: #fff;
          font-weight: 850;
          font-size: 0.65rem;
          padding: 0.45rem 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          border-radius: 100px;
          z-index: 10;
          box-shadow: 0 4px 12px rgba(251, 11, 81, 0.3);
        }

        .card-media-wrapper {
          height: 240px;
          width: 100%;
          background: #000;
          overflow: hidden;
          position: relative;
        }

        .card-banner-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.5;
          transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s;
        }

        .banner-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(45deg, #1a1a1e, #0a0a0c);
          color: rgba(255, 255, 255, 0.05);
        }

        .card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, transparent 20%, #121215 98%);
          z-index: 2;
        }

        .model-premium-card:hover .card-banner-img {
          transform: scale(1.1);
          opacity: 0.8;
        }

        .card-content {
          padding: 0 2rem 2.5rem;
          position: relative;
          z-index: 3;
          margin-top: -45px;
        }

        .card-avatar-wrapper {
          width: 84px;
          height: 84px;
          border-radius: 20px;
          border: 4px solid #121215;
          background: #222;
          margin-bottom: 1.5rem;
          overflow: hidden;
          position: relative;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.4);
          transform: rotate(-3deg);
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .model-premium-card:hover .card-avatar-wrapper {
          transform: rotate(0deg) scale(1.05);
          border-radius: 24px;
        }

        .card-avatar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .avatar-placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #333, #111);
        }

        .card-info h3 {
          font-size: 1.8rem;
          font-weight: 850;
          margin: 0 0 0.5rem;
          letter-spacing: -0.05em;
          color: #fff;
        }

        .card-info .username {
          color: rgba(255, 255, 255, 0.4);
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 2rem;
        }

        .card-actions {
          display: flex;
          gap: 1rem;
        }

        .btn-main-action {
          flex: 1;
          background: #fff;
          color: #000;
          border: none;
          padding: 1rem;
          font-weight: 800;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-radius: 14px;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-main-action:hover {
          background: var(--admin-accent, #FB0B51);
          color: #fff;
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(251, 11, 81, 0.2);
        }

        .btn-icon-action {
          width: 50px;
          background: rgba(255, 255, 255, 0.05);
          color: #fff;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-icon-action:hover {
          background: #fff;
          color: #000;
          border-color: #fff;
        }

        @keyframes reveal {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .reveal {
          animation: reveal 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}
