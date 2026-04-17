'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { SiteConfig, Plan } from '../types/site';
import { PixResponse } from '../lib/payments';
import { getTranslation, getBrowserLanguage, Language } from '@/locales/dictionary';
import ChatPopup from './ChatPopup';

interface CustomWindow extends Window {
  fbq?: (...args: unknown[]) => void;
  ttq?: { track: (event: string, props?: Record<string, unknown>) => void; load: (...args: unknown[]) => void; page: () => void };
  clarity?: (...args: unknown[]) => void;
  __PRVCY_PROVIDER__?: string;
}
declare const window: CustomWindow & typeof globalThis;

/* ─── SVG Icons OnlyFans Oficiais ─── */
const SVGDefs = () => (
  <svg xmlns="http://www.w3.org/2000/svg" style={{ display: 'none' }}>
    <symbol xmlns="http://www.w3.org/2000/svg" id="icon-verified" viewBox="0 0 24 24"><path fill="currentColor" d="M23,12a1,1,0,0,0-.28-.7l-1.15-1.19a1,1,0,0,0-.72-.3,1,1,0,0,0-1,1,1,1,0,0,0,.28.69l.48.5-.69.72a4,4,0,0,0-1.14,2.78,3.43,3.43,0,0,0,0,.56l.14,1-1,.17a4,4,0,0,0-2.85,2.07l-.47.88-.91-.44a3.94,3.94,0,0,0-1.75-.4,4.15,4.15,0,0,0-1.76.4l-.9.44-.47-.88A4,4,0,0,0,6,17.23l-1-.17.14-1a3.39,3.39,0,0,0,0-.55,4,4,0,0,0-1.13-2.78L3.39,12l.69-.72A4,4,0,0,0,5.22,8.5a3.43,3.43,0,0,0,0-.56L5,6.94l1-.17A4,4,0,0,0,8.87,4.7l.47-.88.91.44a3.94,3.94,0,0,0,1.75.4,4.15,4.15,0,0,0,1.76-.4l.9-.44.46.86a1,1,0,0,0,1.93-.39,1,1,0,0,0-.18-.57L16,2a1,1,0,0,0-.88-.53,1,1,0,0,0-.44.1l-1.76.87a2.14,2.14,0,0,1-.89.2,2.06,2.06,0,0,1-.88-.2L9.35,1.59A1,1,0,0,0,8,2L7.11,3.76a2,2,0,0,1-1.43,1l-1.94.34a1,1,0,0,0-.83,1,.66.66,0,0,0,0,.14l.28,2a2.64,2.64,0,0,1,0,.28,2,2,0,0,1-.57,1.39L1.28,11.31a1,1,0,0,0,0,1.38l1.38,1.43a2,2,0,0,1,.56,1.38,2.64,2.64,0,0,1,0,.28l-.28,2a.66.66,0,0,0,0,.14,1,1,0,0,0,.83,1l1.94.34a2,2,0,0,1,1.43,1L8,22a1,1,0,0,0,1.32.43l1.76-.87a2.14,2.14,0,0,1,.89-.2,2.06,2.06,0,0,1,.88.2l1.77.87a1,1,0,0,0,.44.1A1,1,0,0,0,16,22l.92-1.74a2,2,0,0,1,1.43-1l1.94-.34a1,1,0,0,0,.83-1,.66.66,0,0,0,0-.14l-.28-2a2.64,2.64,0,0,1,0-.28,2,2,0,0,1,.57-1.39l1.37-1.42A1,1,0,0,0,23,12ZM9.71,10.29A1,1,0,0,0,9,10a1,1,0,0,0-1,1,1,1,0,0,0,.29.71L12,15.41l9.71-9.7A1,1,0,0,0,22,5a1,1,0,0,0-1-1,1,1,0,0,0-.71.29L12,12.59Z"/></symbol>
    <symbol id="icon-home" viewBox="0 0 32 32"><path d="M29,13.82a1,1,0,0,0-.37-.77l-12-9.82a1,1,0,0,0-1.26,0l-12,9.82a1,1,0,0,0-.37.77,1,1,0,0,0,1,1,.94.94,0,0,0,.63-.23L6,13.47V24.2A2.81,2.81,0,0,0,8.8,27h2.9a2.81,2.81,0,0,0,2.8-2.8V22.8a.8.8,0,0,1,.8-.8h1.4a.8.8,0,0,1,.8.8v1.4A2.81,2.81,0,0,0,20.3,27h2.9A2.81,2.81,0,0,0,26,24.2V13.47l1.37,1.12a.94.94,0,0,0,.63.23A1,1,0,0,0,29,13.82ZM24,24.2a.8.8,0,0,1-.8.8H20.3a.8.8,0,0,1-.8-.8V22.8A2.81,2.81,0,0,0,16.7,20H15.3a2.81,2.81,0,0,0-2.8,2.8v1.4a.8.8,0,0,1-.8.8H8.8a.8.8,0,0,1-.8-.8V11.84l8-6.55,8,6.55Z"></path></symbol>
    <symbol id="icon-menu-more" viewBox="0 0 32 32"><path d="M16,4A12,12,0,1,0,28,16,12,12,0,0,0,16,4Zm0,22A10,10,0,1,1,26,16,10,10,0,0,1,16,26ZM11.5,14.5A1.5,1.5,0,1,0,13,16,1.5,1.5,0,0,0,11.5,14.5Zm4.5,0A1.5,1.5,0,1,0,17.5,16,1.5,1.5,0,0,0,16,14.5Zm4.5,0A1.5,1.5,0,1,0,22,16,1.5,1.5,0,0,0,20.5,14.5Z"></path></symbol>
    <symbol xmlns="http://www.w3.org/2000/svg" id="icon-image" viewBox="0 0 24 24"><path fill="currentColor" d="M18,3H6A3,3,0,0,0,3,6V18a3,3,0,0,0,3,3H18a3,3,0,0,0,3-3V6A3,3,0,0,0,18,3Zm1,15a1,1,0,0,1-1,1H6a1,1,0,0,1-1-1V6A1,1,0,0,1,6,5H18a1,1,0,0,1,1,1ZM9,10.5A1.5,1.5,0,1,0,7.5,9,1.5,1.5,0,0,0,9,10.5ZM14,13l-3,3L9,14,6.85,16.15a.47.47,0,0,0-.14.35.5.5,0,0,0,.5.5h9.58a.5.5,0,0,0,.5-.5.47.47,0,0,0-.14-.35Z"/></symbol>
    <symbol xmlns="http://www.w3.org/2000/svg" id="icon-video" viewBox="0 0 24 24"><path fill="currentColor" d="M21.79 6a1.21 1.21 0 0 0-.86.35L19 8.25V7a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-1.25l1.93 1.93a1.22 1.22 0 0 0 2.07-.86V7.18A1.21 1.21 0 0 0 21.79 6zM17 17a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1zm4-2.08l-1.34-1.34a2.25 2.25 0 0 1 0-3.16L21 9.08z"/></symbol>
    <symbol xmlns="http://www.w3.org/2000/svg" id="icon-like" viewBox="0 0 24 24"><path fill="currentColor" d="M12,22a1,1,0,0,1-.71-.29C5.87,16.29,2,13.06,2,9A5.89,5.89,0,0,1,7.75,3,5.66,5.66,0,0,1,12,5.2,5.66,5.66,0,0,1,16.25,3,5.89,5.89,0,0,1,22,9c0,4-3.75,7.17-9.29,12.71A1,1,0,0,1,12,22ZM7.75,5A3.88,3.88,0,0,0,4,9c0,3.12,3.81,6.44,8,10.59,4.09-4.06,8-7.47,8-10.59a3.88,3.88,0,0,0-3.75-4A3.8,3.8,0,0,0,13,7.56a1,1,0,0,1-1.9,0A3.8,3.8,0,0,0,7.75,5Z"/></symbol>
    <symbol xmlns="http://www.w3.org/2000/svg" id="icon-share" viewBox="0 0 24 24"><path fill="currentColor" d="M20 14a1 1 0 00-1 1v3a1 1 0 01-1 1H6a1 1 0 01-1-1V6a1 1 0 011-1h4a1 1 0 000-2H6a3 3 0 00-3 3v12a3 3 0 003 3h12a3 3 0 003-3v-3a1 1 0 00-1-1zm-1.41-8H17a9 9 0 00-9 9 1 1 0 002 0 7 7 0 017-7h1.59l-2.3 2.29A1 1 0 0016 11a1 1 0 001 1 1 1 0 00.71-.29L22.41 7l-4.7-4.71A1 1 0 0017 2a1 1 0 00-1 1 1 1 0 00.29.71z"/></symbol>
    <symbol xmlns="http://www.w3.org/2000/svg" id="icon-view-grid" viewBox="0 0 24 24"><path fill="currentColor" d="M17 4H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm1 3v4h-5V6h4a1 1 0 0 1 1 1zM7 6h4v5H6V7a1 1 0 0 1 1-1zM6 17v-4h5v5H7a1 1 0 0 1-1-1zm11 1h-4v-5h5v4a1 1 0 0 1-1 1z"/></symbol>
    <symbol xmlns="http://www.w3.org/2000/svg" id="icon-search" viewBox="0 0 24 24"><path fill="currentColor" d="M21,20a1,1,0,0,0-.29-.71l-3.4-3.39A7.92,7.92,0,0,0,19,11a8,8,0,1,0-8,8,7.92,7.92,0,0,0,4.9-1.69l3.39,3.4A1,1,0,0,0,20,21,1,1,0,0,0,21,20ZM5,11a6,6,0,1,1,6,6A6,6,0,0,1,5,11Z"/></symbol>
    <symbol xmlns="http://www.w3.org/2000/svg" id="icon-sort" viewBox="0 0 24 24"><path fill="currentColor" d="M4 19h4a1 1 0 0 0 1-1 1 1 0 0 0-1-1H4a1 1 0 0 0-1 1 1 1 0 0 0 1 1zM3 6a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1 1 1 0 0 0-1-1H4a1 1 0 0 0-1 1zm1 7h10a1 1 0 0 0 1-1 1 1 0 0 0-1-1H4a1 1 0 0 0-1 1 1 1 0 0 0 1 1z"/></symbol>
    <symbol xmlns="http://www.w3.org/2000/svg" id="icon-pin-on" viewBox="0 0 24 24"><path fill="currentColor" d="M21,10.66a1,1,0,0,0-.29-.7L14,3.29A1,1,0,0,0,13.33,3C12,3,12.68,4.57,10.47,6.78l-.35.35A8.58,8.58,0,0,1,4,9.67H4a1,1,0,0,0-1,1,1,1,0,0,0,.29.69l2.94,2.94a1.5,1.5,0,0,1,0,2.12L3.29,19.37A.95.95,0,0,0,4,21a1,1,0,0,0,.7-.29l2.94-2.94a1.5,1.5,0,0,1,2.12,0l2.94,2.94a1,1,0,0,0,.7.29,1,1,0,0,0,1-1A8.58,8.58,0,0,1,17,13.88l.35-.35C19.44,11.3,21,12,21,10.66Z"/></symbol>
    <symbol xmlns="http://www.w3.org/2000/svg" id="icon-comment" viewBox="0 0 24 24"><path fill="currentColor" d="M12 23a1 1 0 0 1-1-1v-2.06A9 9 0 1 1 21 11c0 7.37-7.91 12-9 12zm0-19a7 7 0 0 0 0 14 1 1 0 0 1 1 1v1.28c3-1.93 6-5.22 6-9.28a7 7 0 0 0-7-7"/></symbol>
    <symbol xmlns="http://www.w3.org/2000/svg" id="icon-more" viewBox="0 0 24 24"><path fill="currentColor" d="M6 10a2 2 0 1 0 2 2 2 2 0 0 0-2-2zm12 0a2 2 0 1 0 2 2 2 2 0 0 0-2-2zm-6 0a2 2 0 1 0 2 2 2 2 0 0 0-2-2z"/></symbol>
    <symbol xmlns="http://www.w3.org/2000/svg" id="icon-bookmark" viewBox="0 0 24 24"><path fill="currentColor" d="M19,22a1,1,0,0,1-.5-.13l-6-3.43a1,1,0,0,0-1,0l-6,3.43A1,1,0,0,1,5,22a1,1,0,0,1-1-1V6A3,3,0,0,1,7,3H17a3,3,0,0,1,3,3V21A1,1,0,0,1,19,22ZM7,5A1,1,0,0,0,6,6V19.28l4.51-2.58a3,3,0,0,1,3,0L18,19.28V6a1,1,0,0,0-1-1Z"/></symbol>
    <symbol xmlns="http://www.w3.org/2000/svg" id="icon-locked" viewBox="0 0 24 24"><path fill="currentColor" d="M17.5,8H17V6A5,5,0,0,0,7,6V8H6.5A2.5,2.5,0,0,0,4,10.5V18a4,4,0,0,0,4,4h8a4,4,0,0,0,4-4V10.5A2.5,2.5,0,0,0,17.5,8ZM9,6a3,3,0,0,1,6,0V8H9Zm9,12a2,2,0,0,1-2,2H8a2,2,0,0,1-2-2V10.5a.5.5,0,0,1,.5-.5h11a.5.5,0,0,1,.5.5Zm-6-5a1,1,0,0,0-1,1v2a1,1,0,0,0,2,0V14A1,1,0,0,0,12,13Z"/></symbol>
    <symbol xmlns="http://www.w3.org/2000/svg" id="icon-media" viewBox="0 0 24 24"><path fill="currentColor" d="M18,3H6A3,3,0,0,0,3,6V18a3,3,0,0,0,3,3H18a3,3,0,0,0,3-3V6A3,3,0,0,0,18,3Zm1,15a1,1,0,0,1-1,1H6a1,1,0,0,1-1-1V6A1,1,0,0,1,6,5H18a1,1,0,0,1,1,1ZM9,10.5A1.5,1.5,0,1,0,7.5,9,1.5,1.5,0,0,0,9,10.5ZM14,13l-3,3L9,14,6.85,16.15a.47.47,0,0,0-.14.35.5.5,0,0,0,.5.5h9.58a.5.5,0,0,0,.5-.5.47.47,0,0,0-.14-.35Z"/></symbol>
  </svg>
);

const IcImage = () => <svg className="m-icon-sm g-icon" data-icon-name="icon-image" aria-hidden="true" width="16" height="16" fill="currentColor"><use href="#icon-image" xlinkHref="#icon-image"></use></svg>;
const IcVideo = () => <svg className="m-icon-sm g-icon" data-icon-name="icon-video" aria-hidden="true" width="16" height="16" fill="currentColor"><use href="#icon-video" xlinkHref="#icon-video"></use></svg>;
const IcHeart = () => <svg className="m-icon-sm g-icon" data-icon-name="icon-like" aria-hidden="true" width="16" height="16" fill="currentColor"><use href="#icon-like" xlinkHref="#icon-like"></use></svg>;
const IcLikeBtn = () => <svg className="g-icon" data-icon-name="icon-like" aria-hidden="true" width="22" height="22" fill="currentColor"><use href="#icon-like" xlinkHref="#icon-like"></use></svg>;
const IcVerified = ({ color }: { color?: string }) => <svg className="m-verified g-icon" data-icon-name="icon-verified" aria-hidden="true" width="16" height="16" fill={color || "currentColor"} style={{ display: 'inline-block', verticalAlign: 'middle', marginLeft: '4px' }}><use href="#icon-verified" xlinkHref="#icon-verified"></use></svg>;
const IcShare = () => <svg data-icon-name="icon-share" aria-hidden="true" width="22" height="22" className="g-icon" fill="currentColor"><use href="#icon-share" xlinkHref="#icon-share"></use></svg>;
const IcGrid = () => <svg data-icon-name="icon-view-grid" aria-hidden="true" width="20" height="20" className="g-icon" fill="currentColor"><use href="#icon-view-grid" xlinkHref="#icon-view-grid"></use></svg>;
const IcSearch = () => <svg className="m-default-size g-icon" data-icon-name="icon-search" width="20" height="20" aria-hidden="true" fill="currentColor"><use href="#icon-search" xlinkHref="#icon-search"></use></svg>;
const IcSort = () => <svg data-icon-name="icon-sort" aria-hidden="true" width="20" height="20" className="g-icon" fill="currentColor"><use href="#icon-sort" xlinkHref="#icon-sort"></use></svg>;
const IcPin = () => <svg data-icon-name="icon-pin-on" aria-hidden="true" width="14" height="14" className="g-icon" fill="#8a96a3"><use href="#icon-pin-on" xlinkHref="#icon-pin-on"></use></svg>;
const IcDots = () => <svg data-icon-name="icon-more" aria-hidden="true" width="20" height="20" className="g-icon" fill="currentColor"><use href="#icon-more" xlinkHref="#icon-more"></use></svg>;
const IcLockBig = () => <svg className="g-icon" data-icon-name="icon-locked" aria-hidden="true" width="48" height="48" fill="#8a96a3"><use href="#icon-locked" xlinkHref="#icon-locked"></use></svg>;
const IcComment = () => <svg data-icon-name="icon-comment" aria-hidden="true" width="22" height="22" className="g-icon" fill="currentColor"><use href="#icon-comment" xlinkHref="#icon-comment"></use></svg>;
const IcBookmark = () => <svg data-icon-name="icon-bookmark" aria-hidden="true" width="22" height="22" className="g-icon" fill="currentColor"><use href="#icon-bookmark" xlinkHref="#icon-bookmark"></use></svg>;

const IcArrowLeft = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="#fff">
    <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
  </svg>
);
const IcHomeMobile = () => <svg data-v-46518303="" className="m-nav-icon g-icon" data-icon-name="icon-home" aria-hidden="true"><use href="#icon-home" xlinkHref="#icon-home"></use></svg>;
const IcMenuMoreMobile = () => <svg data-v-46518303="" className="m-nav-icon g-icon" data-icon-name="icon-menu-more" aria-hidden="true"><use href="#icon-menu-more" xlinkHref="#icon-menu-more"></use></svg>;

interface OnlyFansViewProps {
  data: SiteConfig;
}

export default function OnlyFansView({ data }: OnlyFansViewProps) {
  const [activeTab, setActiveTab] = useState<'posts' | 'media'>('posts');

  const [isPixModalOpen, setIsPixModalOpen] = useState(false);
  const [pixData, setPixData] = useState<PixResponse | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [showQr, setShowQr] = useState(false);
  const [copied, setCopied] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'pix' | 'age-verif' | 'euro-form' | 'euro-success'>('pix');
  const [bioExpanded, setBioExpanded] = useState(false);

  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const { profile: p, plans, analyticsConfig, chatConfig } = data;

  const [lang, setLang] = useState<Language>((p.language as Language) || 'pt');
  useEffect(() => {
    const detected = getBrowserLanguage(p.language || 'pt');
    setLang(detected);
  }, [p.language]);

  const t = getTranslation(lang);
  const mediaCount = p.mediaCount ?? 21;
  const videoCount = p.videoCount ?? 1;
  const likeCount = p.likeCount ?? 793;
  const fmtPrice = (v: number) => {
    const symbol = lang === 'pt' ? 'R$' : lang === 'en' ? '$' : '€';
    if (p.template === 'onlyfans' || (data.apiConfig && data.apiConfig.provider === 'waymb')) {
      const euroSymbol = '€';
      return `${euroSymbol}${Number(v || 0).toFixed(2)}`;
    }
    return `${symbol}${Number(v || 0).toFixed(2)}`;
  };
  const fmt = (v: number | string) => {
    const symbol = lang === 'pt' ? 'R$' : lang === 'en' ? '$' : '€';
    if (data.apiConfig && data.apiConfig.provider === 'waymb') return `€ ${Number(v || 0).toFixed(2).replace('.', ',')}`;
    return `${symbol} ${Number(v || 0).toFixed(2).replace('.', ',')}`;
  };

  const [euroMethod, setEuroMethod] = useState<'mbway'|'multibanco'>('mbway');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    // Facebook Pixel
    if (analyticsConfig?.facebookPixelId) {
      const raw = analyticsConfig.facebookPixelId.trim();
      if (!window.fbq) {
        const s = document.createElement('script');
        if (raw.startsWith('<script')) {
          const match = raw.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
          s.textContent = match ? match[1] : '';
        } else {
          s.textContent = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${raw}');fbq('track','PageView');`;
        }
        document.head.appendChild(s);
      }
    }

    // TikTok Pixel
    if (analyticsConfig?.tiktokPixelId) {
      const raw = analyticsConfig.tiktokPixelId.trim();
      if (!window.ttq) {
        const s = document.createElement('script');
        if (raw.startsWith('<script')) {
          const match = raw.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
          s.textContent = match ? match[1] : '';
        } else {
          s.textContent = `!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=i;ttq._t=ttq._t||{};ttq._t[e]=+new Date;ttq._o=ttq._o||{};ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript";o.async=!0;o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load('${raw}');ttq.page();}(window,document,'ttq');`;
        }
        document.head.appendChild(s);
      }
    }

    // Microsoft Clarity
    if (analyticsConfig?.microsoftClarityId) {
      const raw = analyticsConfig.microsoftClarityId.trim();
      if (!window.clarity) {
        const s = document.createElement('script');
        if (raw.startsWith('<script')) {
          const match = raw.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
          s.textContent = match ? match[1] : '';
        } else {
          s.textContent = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${raw}");`;
        }
        document.head.appendChild(s);
      }
    }
  }, [analyticsConfig?.facebookPixelId, analyticsConfig?.tiktokPixelId, analyticsConfig?.microsoftClarityId]);

  const stopPolling = () => { if (pollingRef.current) { clearInterval(pollingRef.current); pollingRef.current = null; } };
  const startPolling = (transactionId: string, provider: string, amount?: number) => {
    stopPolling();
    pollingRef.current = setInterval(async () => {
      try {
        const amountParam = amount ? `&amount=${amount}` : '';
        const res = await fetch(`/api/checkout/status?transactionId=${transactionId}&provider=${provider}${amountParam}`);
        const d = await res.json();
        if (d.paid) { stopPolling(); setCheckoutStep('age-verif'); }
      } catch { /* ignore */ }
    }, 5000);
  };

  const handleCheckoutClick = (plan: Plan) => {
    setSelectedPlan(plan);
    setPixData({ success: false, qrCode: '', pixCode: 'Gerando...', transactionId: '', status: 'pending' });
    setIsPixModalOpen(true);
    
    if (data.apiConfig?.provider === 'waymb') {
      setCheckoutStep('euro-form');
    } else {
      setCheckoutStep('pix'); 
      processPix(plan, 'Visitante', 'vip@privacy.com');
    }
  };

  const closePixModal = () => { setIsPixModalOpen(false); setPixData(null); };

  const processPix = async (plan: Plan, name: string, email: string) => {
    if (data.apiConfig?.provider !== 'waymb') {
      setCheckoutStep('pix');
    }
    setShowQr(false); setCopied(false);
    setPixData({ success: false, qrCode: '', pixCode: 'Processando pagamento...', transactionId: '', status: 'pending' });
    try {
      const resp = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: p.username, amount: plan.price, description: `Assinatura ${p.name}`, productName: p.name, planName: plan.title, paymentMethod: euroMethod, customer: { name, email, document: '12345678909', phone: phone || '11999999999' } }) });
      const d = await resp.json();
      if (d.success) { 
        setPixData(d); 
        if (data.apiConfig?.provider === 'waymb') {
          setCheckoutStep('euro-success');
        }
        startPolling(d.transactionId, window.__PRVCY_PROVIDER__ || 'nitro', plan.price); 
      }
      else { alert('Erro: ' + (d.error || 'Falha')); setIsPixModalOpen(false); }
    } catch { alert('Erro ao conectar.'); setIsPixModalOpen(false); }
  };

  const fontFamily = `"Roboto", -apple-system, BlinkMacSystemFont, "Helvetica Neue", "Segoe UI", Arial, sans-serif`;

  const SubscriptionBox = () => (
    <div style={{ marginBottom: 15, paddingBottom: 15, borderBottom: '1px solid #f3f3f3' }}>
      <div style={{ fontSize: 16, fontWeight: 400, color: '#8A96A3', textTransform: 'uppercase', padding: '12px 16px', fontFamily }}>
        {t.subscriptions.toUpperCase()}
      </div>
      {plans[0] && (
        <button
          onClick={() => handleCheckoutClick(plans[0])}
          style={{
            width: '100%', height: 48, borderRadius: 24, background: '#00AFF0',
            border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'space-between', padding: '0 20px', fontFamily,
            transition: 'opacity 0.2s', outline: 'none'
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          <span style={{ color: '#FEFEFE', fontSize: 14, fontWeight: 700, letterSpacing: '0.5px' }}>{t.subscribe}</span>
          <span style={{ color: '#FEFEFE', fontSize: 14, fontWeight: 700, letterSpacing: '0.5px' }}>{plans[0].price === 0 ? t.forFree : fmtPrice(plans[0].price)}</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="of-app-container onlyfans-mode" style={{ background: '#fff', minHeight: '100vh', fontFamily, color: '#242529', display: 'flex', justifyContent: 'center' }}>
      <SVGDefs />
      
      <style dangerouslySetInnerHTML={{ __html: `
        .onlyfans-mode .chat-avatar-wrap,
        .onlyfans-mode .story-avatar,
        .onlyfans-mode .chat-header-avatar,
        .onlyfans-mode .chat-msg-avatar {
          border-color: #ffffff !important;
          border-width: 2px !important;
        }
        .onlyfans-mode .m-verified,
        .onlyfans-mode .chat-header-name svg,
        .onlyfans-mode .VerifiedBadge svg {
          color: #000000 !important;
          fill: #000000 !important;
        }
        .onlyfans-mode .chat-send-btn {
          background: #00aff0 !important;
        }
        /* Garantir que o círculo em volta do avatar principal também seja branco */
        .onlyfans-mode .of-main-col div[style*="border-radius: 50%"] {
          border-color: #ffffff !important;
        }
      `}} />
      
      {/* ─── SIDEBAR ESQUERDA (DESKTOP) ─── */}
      <aside className="of-sidebar-left" style={{ width: 260, flexShrink: 0, height: '100vh', position: 'sticky', top: 0, padding: '16px 24px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, cursor: 'pointer' }}>
           <svg viewBox="0 0 24 24" width="24" height="24" fill="#a3a3a3"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer', color: '#242529' }}>
            <IcHomeMobile /> <span style={{ fontSize: 19, fontWeight: 600 }}>Home</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer', color: '#8a96a3' }}>
            <IcDots /> <span style={{ fontSize: 19, fontWeight: 500 }}>{t.moreNav}</span>
          </div>
        </div>
      </aside>

      {/* ─── COLUNA PRINCIPAL ─── */}
      <main className="of-main-col" style={{ width: 600, flexShrink: 0, borderLeft: '1px solid #e9e9e9', borderRight: '1px solid #e9e9e9', minHeight: '100vh', position: 'relative', paddingBottom: 60 }}>
        
        {/* Banner Area (inclui header overlay) */}
        <div style={{ position: 'relative', width: '100%', height: 260, background: '#1c1c1c' }}>
          {p.banner && <img src={p.banner} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
          
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 90, background: 'linear-gradient(rgba(0,0,0,0.6) 0%, transparent 100%)' }} />
          
          {/* Header overlay */}
          <div style={{ position: 'absolute', top: 14, left: 16, display: 'flex', alignItems: 'flex-start', gap: 20 }}>
            <div style={{ cursor: 'pointer', marginTop: 2, padding: 4 }}><IcArrowLeft /></div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', color: '#fff', fontSize: 19, fontWeight: 700, textShadow: '0 1px 3px rgba(0,0,0,0.4)', lineHeight: 1.1 }}>
                {p.name} <IcVerified color="#fff" />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, color: '#fff', fontSize: 13, marginTop: 4, textShadow: '0 1px 3px rgba(0,0,0,0.4)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><IcImage /> {mediaCount}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><IcVideo /> {videoCount}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><IcHeart /> {likeCount >= 1000 ? (likeCount / 1000).toFixed(1) + 'K' : likeCount}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div style={{ padding: '0 16px', position: 'relative' }}>
          {/* Avatar e Share */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: -50, marginBottom: 12 }}>
            <div style={{ width: 100, height: 100, borderRadius: '50%', border: '4px solid #fff', overflow: 'hidden', position: 'relative', background: '#ccc' }}>
              <img src={p.avatar || 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs='} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <button style={{ width: 44, height: 44, borderRadius: '50%', background: '#fff', border: '1px solid #e9e9e9', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#00aff0', outline: 'none' }}>
              <IcShare />
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', color: '#242529', fontSize: 19, fontWeight: 700, lineHeight: 1.1 }}>
            {p.name} <IcVerified color="#000000" />
          </div>
          <div style={{ fontSize: 14, color: '#8a96a3', marginTop: 4, marginBottom: 14, display: 'flex', alignItems: 'center' }}>
            @{p.username}
            <span style={{ margin: '0 6px' }}>•</span>
            <span style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 8, height: 8, background: '#00D15B', borderRadius: '50%' }} /> Online <span style={{ margin: '0 4px' }}>•</span> {t.seenAgo}
            </span>
          </div>

          <div style={{ position: 'relative', marginBottom: 6 }}>
            <div style={{ fontSize: 16, color: '#242529', lineHeight: 1.5, whiteSpace: 'pre-wrap', ...(bioExpanded ? {} : { maxHeight: '4.5em', overflow: 'hidden' }) }}>
              {p.bio || "Lifestyle | Luxury | Travel | Black girl magic \nFor more exclusive content follow:"}
            </div>
            {!bioExpanded && (
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '2.5em', background: 'linear-gradient(transparent, #fff)', pointerEvents: 'none' }} />
            )}
          </div>
          <div style={{ marginBottom: 14 }}>
            <span onClick={() => setBioExpanded(!bioExpanded)} style={{ color: '#00aff0', cursor: 'pointer', fontSize: 15 }}>
              {bioExpanded ? t.readLess : t.readMore}
            </span>
          </div>

          {/* Subscription Box */}
          <SubscriptionBox />
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderTop: '1px solid #f3f3f3', borderBottom: '1px solid #f3f3f3', marginTop: 10 }}>
          <button style={{ flex: 1, padding: '14px 0', border: 'none', background: 'none', color: '#242529', fontSize: 14, fontWeight: 700, borderBottom: '2px solid #242529', cursor: 'pointer', fontFamily }}>
            {mediaCount} {t.posts.toUpperCase()}
          </button>
          <button style={{ flex: 1, padding: '14px 0', border: 'none', background: 'none', color: '#8a96a3', fontSize: 14, fontWeight: 700, borderBottom: '2px solid transparent', cursor: 'pointer', fontFamily }}>
            {mediaCount + videoCount} {t.media.toUpperCase()}
          </button>
        </div>


        {/* Locked Content Area */}
        <div style={{ padding: '0 0 20px' }}>
          {/* Lock Icon Area */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 240, color: '#d5d5d5' }}>
            <IcLockBig />
          </div>

          {/* Stats Row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderTop: '1px solid #f3f3f3' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#8a96a3', fontSize: 14 }}>
              <IcImage /> <span>{mediaCount}</span>
              <span style={{ margin: '0 2px' }}>·</span>
              <IcVideo /> <span>{videoCount}</span>
              <span style={{ margin: '0 2px' }}>·</span>
              <IcHeart /> <span>{likeCount}</span>
            </div>
            <div style={{ color: '#8a96a3' }}>
              <svg className="g-icon" aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <use href="#icon-locked" xlinkHref="#icon-locked"></use>
              </svg>
            </div>
          </div>

          {/* Subscribe CTA Button */}
          <div style={{ padding: '0 16px' }}>
            <button
              onClick={() => plans[0] && handleCheckoutClick(plans[0])}
              style={{
                width: '100%', height: 48, borderRadius: 24, background: '#00AFF0',
                border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontFamily,
                transition: 'opacity 0.2s', outline: 'none'
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              <span style={{ color: '#FEFEFE', fontSize: 14, fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                {t.subscribeToPosts}
              </span>
            </button>
          </div>
        </div>

      </main>

      {/* ─── SIDEBAR DIREITA (DESKTOP) ─── */}
      <aside className="of-sidebar-right" style={{ width: 340, flexShrink: 0, padding: '24px 32px' }}>
         <SubscriptionBox />
         <div style={{ fontSize: 13, color: '#8a96a3', display: 'flex', gap: 12, justifyContent: 'center', marginTop: 10 }}>
           <span style={{ cursor: 'pointer' }}>Privacy</span> · <span style={{ cursor: 'pointer' }}>Cookie Notice</span> · <span style={{ cursor: 'pointer' }}>Terms of Service</span>
         </div>
      </aside>

      {/* ─── TABS INFERIORES (MOBILE) ─── */}
      <div className="of-mobile-nav" style={{ display: 'none', position: 'fixed', bottom: 0, left: 0, right: 0, background: '#fff', borderTop: '1px solid #e9e9e9', padding: '12px 20px', justifyContent: 'space-between', alignItems: 'center', zIndex: 100 }}>
        <div style={{ color: '#8a96a3', display: 'flex', alignItems: 'center' }}><IcHomeMobile /></div>
        <div style={{ color: '#8a96a3', display: 'flex', alignItems: 'center' }}><IcMenuMoreMobile /></div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 1024px) { .of-sidebar-right { display: none !important; } }
        @media (max-width: 768px) {
          .of-sidebar-left { display: none !important; }
          .of-main-col { width: 100% !important; border: none !important; }
          .of-mobile-nav { display: flex !important; }
        }
        .of-app-container * { box-sizing: border-box; }
        body { background-color: #fff !important; }
        .m-nav-icon { width: 33px; height: 33px; fill: currentColor; display: block; }
        .g-icon { overflow: visible; }
      `}} />

      {isPixModalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.62)', backdropFilter: 'blur(6px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }} onClick={closePixModal}>
          <div style={{ background: '#fff', borderRadius: 20, padding: '36px 28px', width: '100%', maxWidth: 430, position: 'relative', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.3)', textAlign: 'center' }} onClick={e => e.stopPropagation()}>
            <button onClick={closePixModal} style={{ position: 'absolute', top: 16, right: 16, width: 32, height: 32, borderRadius: '50%', border: 'none', background: '#f8fafc', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>

            {checkoutStep === 'euro-form' ? (
              <div style={{textAlign: 'left'}}>
                <h3 style={{fontSize: 19, fontWeight: 700, color: '#0f172a', marginBottom: 16}}>Pagamento Seguro (EURO)</h3>
                <div style={{display: 'flex', gap: 10, marginBottom: 20}}>
                  <button onClick={() => setEuroMethod('mbway')} style={{flex: 1, padding: 12, border: euroMethod === 'mbway' ? '2px solid #00AFF0' : '1px solid #e9e9e9', background: euroMethod === 'mbway' ? '#f0fbff' : '#fff', borderRadius: 8, fontWeight: 700, color: '#242529'}}>MBWAY</button>
                  <button onClick={() => setEuroMethod('multibanco')} style={{flex: 1, padding: 12, border: euroMethod === 'multibanco' ? '2px solid #00AFF0' : '1px solid #e9e9e9', background: euroMethod === 'multibanco' ? '#f0fbff' : '#fff', borderRadius: 8, fontWeight: 700, color: '#242529'}}>MULTIBANCO</button>
                </div>
                {euroMethod === 'mbway' && (
                  <div style={{marginBottom: 20}}>
                    <label style={{display: 'block', fontSize: 13, fontWeight: 700, color: '#8a96a3', marginBottom: 8}}>Número de Telemóvel (Português)</label>
                    <input type="tel" placeholder="+351..." value={phone} onChange={e => setPhone(e.target.value.replace(/[^0-9+]/g, ''))} style={{width: '100%', padding: 14, borderRadius: 8, border: '1px solid #e9e9e9', fontSize: 16, outline: 'none'}} />
                  </div>
                )}
                <button onClick={() => processPix(selectedPlan!, 'Visitante', 'euro@privacy.com')} style={{ width: '100%', height: 50, background: '#00AFF0', color: '#fff', border: 'none', borderRadius: 12, fontWeight: 700, cursor: 'pointer', fontSize: 16 }}>
                  {pixData?.pixCode === 'Processando pagamento...' ? 'Processando...' : `CONTINUAR • ${selectedPlan ? fmt(selectedPlan.price) : ''}`}
                </button>
              </div>
            ) : checkoutStep === 'euro-success' ? (
              <div style={{ marginTop: 25, textAlign: 'center' }}>
                <h3 style={{fontSize: 22, fontWeight: 700, color: '#0f172a', marginBottom: 12}}>{euroMethod === 'mbway' ? 'Notificação Enviada!' : 'Referência Gerada'}</h3>
                {euroMethod === 'mbway' ? (
                   <p style={{color: '#64748b', fontSize: 15, lineHeight: 1.5}}>
                     {t.mbwayVerify.replace('{phone}', phone).replace('{amount}', selectedPlan ? fmt(selectedPlan.price) : '')}
                   </p>
                ) : (
                    <div style={{background: '#f8fafc', padding: 20, borderRadius: 12, border: '1px solid #e2e8f0'}}>
                      <div style={{marginBottom: 12}}><span style={{fontSize: 13, color: '#64748b', display: 'block'}}>{t.entity}</span><strong style={{fontSize: 18, color: '#0f172a', letterSpacing: 2}}>{pixData?.referenceData?.entity || '...'}</strong></div>
                      <div style={{marginBottom: 12}}><span style={{fontSize: 13, color: '#64748b', display: 'block'}}>{t.reference}</span><strong style={{fontSize: 18, color: '#0f172a', letterSpacing: 2}}>{pixData?.referenceData?.reference || '...'}</strong></div>
                      <div><span style={{fontSize: 13, color: '#64748b', display: 'block'}}>{t.value}</span><strong style={{fontSize: 18, color: '#0f172a'}}>{selectedPlan ? fmt(selectedPlan.price) : ''}</strong></div>
                    </div>
                )}
              </div>
            ) : checkoutStep === 'pix' ? (
              <PixCodeBlock pixCode={pixData?.pixCode || ''} qrCode={pixData?.qrCode} copied={copied} showQr={showQr} title={t.instPayment} amount={selectedPlan ? fmt(selectedPlan.price) : ''} onCopy={() => { navigator.clipboard.writeText(pixData?.pixCode || ''); setCopied(true); setTimeout(() => setCopied(false), 2000); }} onToggleQr={() => setShowQr(!showQr)} t={t} />
            ) : checkoutStep === 'age-verif' ? (
               <div style={{ textAlign: 'center' }}><h3>{t.accConfirm}</h3><p>{t.welcMsg}</p></div>
            ) : null}
          </div>
        </div>
      )}
      {chatConfig?.enabled && (
        <ChatPopup
          chatConfig={chatConfig}
          profile={{ name: p.name, avatar: p.avatar }}
          plans={plans}
          onPlanClick={handleCheckoutClick}
          template="onlyfans"
          lang={lang}
        />
      )}
    </div>
  );
}

function PixCodeBlock({ pixCode, qrCode, copied, showQr, title, amount, onCopy, onToggleQr, t }: {
  pixCode: string; qrCode?: string; copied: boolean; showQr: boolean;
  title: string; amount: string;
  onCopy: () => void; onToggleQr: () => void; t: any;
}) {
  const isLoading = pixCode === 'Gerando...';
  return (
    <div>
      <h3 style={{ fontSize: 19, fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>{title}</h3>
      <div style={{ fontSize: 30, fontWeight: 800, color: '#0f172a', margin: '20px 0' }}>{amount}</div>
      <div style={{ background: '#f1f5f9', padding: 14, borderRadius: 10, wordBreak: 'break-all', maxHeight: 70, overflowY: 'auto' }}>
        {isLoading ? t.bankComm : pixCode}
      </div>
      <button disabled={isLoading} onClick={onCopy} style={{ width: '100%', height: 50, background: copied ? '#10b981' : '#00AFF0', color: '#fff', border: 'none', borderRadius: 12, marginTop: 20, fontWeight: 700, cursor: 'pointer' }}>
        {copied ? t.copied : t.copyPixCode}
      </button>
    </div>
  );
}
