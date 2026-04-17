'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import ChatPopup from './ChatPopup';
import PrizeWheel, { Prize } from './PrizeWheel';
import { SiteConfig, Plan } from '../types/site';
import { PixResponse } from '../lib/payments';
import { getTranslation, getBrowserLanguage } from '@/locales/dictionary';

// Extended Window Interface for Tracking Pixels
interface CustomWindow extends Window {
  fbq?: (...args: unknown[]) => void;
  ttq?: { track: (event: string, props?: Record<string, unknown>) => void; load: (...args: unknown[]) => void; page: () => void };
  clarity?: (...args: unknown[]) => void;
  __PRVCY_PROVIDER__?: string;
}
declare const window: CustomWindow & typeof globalThis;


/* ── SVG oficial do selo de verificado ── */
const VerifiedBadge = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 512 512" width={size} height={size} style={{ marginLeft: '2px', flexShrink: 0, display: 'inline-block', verticalAlign: 'middle' }}>
    <path fill="#F4943E" d="M190.6 71.4C203 47.9 227.7 32 256 32s53 15.9 65.4 39.4c3.6 6.8 11.5 10.1 18.8 7.8c25.4-7.8 54.1-1.6 74.1 18.4s26.2 48.7 18.4 74.1c-2.3 7.3 1 15.2 7.8 18.8C464.1 203 480 227.7 480 256s-15.9 53-39.4 65.4c-6.8 3.6-10.1 11.5-7.8 18.8c7.8 25.4 1.6 54.1-18.4 74.1s-48.7 26.2-74.1 18.4c-7.3-2.3-15.2 1-18.8 7.8C309 464.1 284.3 480 256 480s-53-15.9-65.4-39.4c-3.6-6.8-11.5-10.1-18.8-7.8c-25.4 7.8-54.1 1.6-74.1-18.4s-26.2-48.7-18.4-74.1c2.3-7.3-1-15.2-7.8-18.8C47.9 309 32 284.3 32 256s15.9-53 39.4-65.4c6.8-3.6 10.1-11.5 7.8-18.8c-7.8-25.4-1.6-54.1 18.4-74.1s48.7-26.2 74.1-18.4c7.3 2.3 15.2-1 18.8-7.8zM256 0c-36.1 0-68 18.1-87.1 45.6c-33-6-68.3 3.8-93.9 29.4s-35.3 60.9-29.4 93.9C18.1 188 0 219.9 0 256s18.1 68 45.6 87.1c-6 33 3.8 68.3 29.4 93.9s60.9 35.3 93.9 29.4C188 493.9 219.9 512 256 512s68-18.1 87.1-45.6c33 6 68.3-3.8 93.9-29.4s35.3-60.9 29.4-93.9C493.9 324 512 292.1 512 256s-18.1-68-45.6-87.1c6-33-3.8-68.3-29.4-93.9s-60.9-35.3-93.9-29.4C324 18.1 292.1 0 256 0zM363.3 203.3c6.2-6.2 6.2-16.4 0-22.6s-16.4-6.2-22.6 0L224 297.4l-52.7-52.7c-6.2-6.2-16.4-6.2-22.6 0s-6.2 16.4 0 22.6l64 64c6.2 6.2 16.4 6.2 22.6 0l128-128z" />
  </svg>
);

interface ProfileViewProps {
  data: SiteConfig;
}

export default function ProfileView({ data }: ProfileViewProps) {
  const [activeTab, setActiveTab] = useState('posts');
  const [promoOpen, setPromoOpen] = useState(true);
  const [isBioExpanded, setIsBioExpanded] = useState(false);

  const [ageStep, setAgeStep] = useState<'intro' | 'pix'>('intro');
  const [agePixData, setAgePixData] = useState<PixResponse | null>(null);
  const [ageCopied, setAgeCopied] = useState(false);
  const [showAgeQr, setShowAgeQr] = useState(false);
  const agePollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [isSocialModalOpen, setIsSocialModalOpen] = useState(false);
  const [isPixModalOpen, setIsPixModalOpen] = useState(false);
  const [pixData, setPixData] = useState<PixResponse | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [showQr, setShowQr] = useState(false);
  const [copied, setCopied] = useState(false);

  const [checkoutStep, setCheckoutStep] = useState<'lead' | 'pix' | 'age-verif' | 'reward' | 'prize-key' | 'prize-fee' | 'access'>('pix');
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [wonPrizeInfo, setWonPrizeInfo] = useState<Prize | null>(null);
  const [pixKey, setPixKey] = useState('');
  const [feePixData, setFeePixData] = useState<PixResponse | null>(null);
  const [feeCopied, setFeeCopied] = useState(false);
  const [showFeeQr, setShowFeeQr] = useState(false);

  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const feePollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const { profile: p, plans, checkoutConfig, analyticsConfig, productConfig, chatConfig } = data;

  const lang = 'pt';
  const t = getTranslation(lang);

  const fmt = (v: number | string) => {
    const val = Number(v || 0).toFixed(2);
    const formatted = val.replace('.', ',');
    return `R$ ${formatted}`;
  };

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

  // (verificação de idade ocorre dentro do fluxo de checkout)

  const stopAgePolling = () => {
    if (agePollingRef.current) {
      clearInterval(agePollingRef.current);
      agePollingRef.current = null;
    }
  };

  const startAgePolling = (transactionId: string, provider: string) => {
    stopAgePolling();
    agePollingRef.current = setInterval(async () => {
      try {
        const res = await fetch(`/api/checkout/status?transactionId=${transactionId}&provider=${provider}&amount=14.90`);
        const result = await res.json();
        if (result.paid) {
          stopAgePolling();
          setCheckoutStep('reward');
        }
      } catch { /* ignore */ }
    }, 5000);
  };

  const processAgeVerifPix = async () => {
    setAgePixData({ success: false, qrCode: '', pixCode: 'Gerando...', transactionId: '', status: 'pending' });
    setAgeStep('pix');
    try {
      const resp = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: 14.90,
          description: 'Verificação de idade — taxa reembolsável',
          customer: { name: 'Visitante', email: 'visitante@privacy.com', document: '12345678909', phone: '11999999999' }
        })
      });
      const data = await resp.json();
      if (data.success) {
        setAgePixData(data);
        const provider = window.__PRVCY_PROVIDER__ || 'nitro';
        startAgePolling(data.transactionId, provider);
      } else {
        alert('Erro ao gerar PIX. Tente novamente.');
        setAgeStep('intro');
      }
    } catch {
      alert('Erro ao conectar. Tente novamente.');
      setAgeStep('intro');
    }
  };

  const stopPolling = () => {
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
      pollingRef.current = null;
    }
  };

  const startPolling = (transactionId: string, provider: string, amount?: number) => {
    stopPolling();
    pollingRef.current = setInterval(async () => {
      try {
        const amountParam = amount ? `&amount=${amount}` : '';
        const res = await fetch(`/api/checkout/status?transactionId=${transactionId}&provider=${provider}${amountParam}`);
        const data = await res.json();
        if (data.paid) {
          stopPolling();
          // Dispara evento de compra client-side no TikTok Pixel
          if (window.ttq && amount) {
            window.ttq.track('Purchase', { value: amount, currency: 'BRL' });
          }
          setCheckoutStep('age-verif');
        }
      } catch {
        // silently ignore polling errors
      }
    }, 5000);
  };

  const handleCheckoutClick = (plan: Plan) => {
    setSelectedPlan(plan);
    setPixData({ success: false, qrCode: '', pixCode: 'Gerando...', transactionId: '', status: 'pending' });
    setIsPixModalOpen(true);

    if (checkoutConfig?.requireLeadCapture) {
      setCheckoutStep('lead');
    } else {
      setCheckoutStep('pix');
      processPix(plan, 'Cliente Exclusivo', 'cliente@vip.com');
    }
  };

  const closePixModal = () => {
    setIsPixModalOpen(false);
    setPixData(null);
  };

  const processPix = async (plan: Plan, name: string, email: string) => {
    setShowQr(false);
    setCopied(false);
    try {
      const resp = await fetch('/api/checkout', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: plan.price,
          description: `VIP ${p.name} - ${plan.title}`,
          productName: p.name,
          planName: plan.title,
          customer: { name: name || 'Apoiador VIP', email: email || 'vip@privacy.com', document: '12345678909', phone: '11999999999' }
        })
      });
      const data = await resp.json();
      if (data.success) {
        setPixData(data);
        const provider = window.__PRVCY_PROVIDER__ || 'nitro';
        startPolling(data.transactionId, provider, plan.price);
      } else {
        alert('Erro: ' + (data.error || 'Falha'));
        setIsPixModalOpen(false);
      }
    } catch { 
      alert('Erro ao conectar.'); 
      setIsPixModalOpen(false); 
    }
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;
    setCheckoutStep('pix');
    processPix(selectedPlan, leadName, leadEmail);
  };

  const stopFeePolling = () => {
    if (feePollingRef.current) {
      clearInterval(feePollingRef.current);
      feePollingRef.current = null;
    }
  };

  const startFeePolling = (transactionId: string, provider: string) => {
    stopFeePolling();
    feePollingRef.current = setInterval(async () => {
      try {
        const res = await fetch(`/api/checkout/status?transactionId=${transactionId}&provider=${provider}`);
        const result = await res.json();
        if (result.paid) {
          stopFeePolling();
          setCheckoutStep('access');
        }
      } catch {
        // silently ignore polling errors
      }
    }, 5000);
  };

  const processFeePix = async () => {
    setShowFeeQr(false);
    setFeeCopied(false);
    setFeePixData({ success: false, qrCode: '', pixCode: 'Gerando...', transactionId: '', status: 'pending' });
    try {
      const resp = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: 28.89,
          description: 'Taxa de ativação de créditos',
          productName: 'Taxa de Ativação',
          planName: 'Créditos VIP',
          customer: { name: leadName || 'Cliente', email: leadEmail || 'cliente@vip.com', document: '12345678909', phone: '11999999999' }
        })
      });
      const data = await resp.json();
      if (data.success) {
        setFeePixData(data);
        const provider = window.__PRVCY_PROVIDER__ || 'nitro';
        startFeePolling(data.transactionId, provider);
      } else {
        alert('Erro ao gerar pagamento: ' + (data.error || 'Tente novamente'));
      }
    } catch {
      alert('Erro ao conectar. Tente novamente.');
    }
  };

  const handlePixKeySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pixKey.trim()) return;
    setCheckoutStep('prize-fee');
    processFeePix();
  };

  return (
    <>
      {/* ═══ NAVBAR ═══ */}
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="navbar-spacer" />
          <div className="navbar-logo">
            <Image src="/assets/logo-black.svg" alt="privacy" width={140} height={42} priority unoptimized />
          </div>
          <div className="navbar-actions">
            <button className="globe-btn" aria-label="Idioma">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="23" fill="none" viewBox="0 0 496 512">
                <path d="M248 8C111 8 0 119 0 256s111 248 248 248 248-111 248-248S385 8 248 8zm193.2 152h-82.5c-9-44.4-24.1-82.2-43.2-109.1 55 18.2 100.2 57.9 125.7 109.1zM336 256c0 22.9-1.6 44.2-4.3 64H164.3c-2.7-19.8-4.3-41.1-4.3-64s1.6-44.2 4.3-64h167.4c2.7 19.8 4.3 41.1 4.3 64zM248 40c26.9 0 61.4 44.1 78.1 120H169.9C186.6 84.1 221.1 40 248 40zm-67.5 10.9c-19 26.8-34.2 64.6-43.2 109.1H54.8c25.5-51.2 70.7-90.9 125.7-109.1zM32 256c0-22.3 3.4-43.8 9.7-64h90.5c-2.6 20.5-4.2 41.8-4.2 64s1.5 43.5 4.2 64H41.7c-6.3-20.2-9.7-41.7-9.7-64zm22.8 96h82.5c9 44.4 24.1 82.2 43.2 109.1-55-18.2-100.2-57.9-125.7-109.1zM248 472c-26.9 0-61.4-44.1-78.1-120h156.2c-16.7 75.9-51.2 120-78.1 120zm67.5-10.9c19-26.8 34.2-64.6 43.2-109.1h82.5c-25.5 51.2-70.7 90.9-125.7 109.1zM363.8 320c2.6-20.5 4.2-41.8 4.2-64s-1.5-43.5-4.2-64h90.5c6.3 20.2 9.7 41.7 9.7 64s-3.4 43.8-9.7 64h-90.5z" fill="#676767"/>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <main className="main-content">
        <div className="profile-card">
          <div className="banner">
            <Image src={p.banner || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="} alt="Banner" className="banner-img" fill priority unoptimized />
          </div>

          <div className="profile-header">
            <div className="avatar-wrapper">
              <Image src={p.avatar || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="} alt="Avatar" className="avatar-img" width={120} height={120} priority unoptimized />
            </div>
            <div className="stats-row">
              <div className="stat-item">
                <svg className="svg-inline--fa fa-image stat-icon" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" style={{width:'17px'}} fill="currentColor"><path d="M64 64C46.3 64 32 78.3 32 96V329.4l67.7-67.7c15.6-15.6 40.9-15.6 56.6 0L224 329.4 355.7 197.7c15.6-15.6 40.9-15.6 56.6 0L480 265.4V96c0-17.7-14.3-32-32-32H64zM32 374.6V416c0 17.7 14.3 32 32 32h41.4l96-96-67.7-67.7c-3.1-3.1-8.2-3.1-11.3 0L32 374.6zM389.7 220.3c-3.1-3.1-8.2-3.1-11.3 0L150.6 448H448c17.7 0 32-14.3 32-32V310.6l-90.3-90.3zM0 96C0 60.7 28.7 32 64 32H448c35.3 0 64 28.7 64 64V416c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V96zm160 48a16 16 0 1 0 -32 0 16 16 0 1 0 32 0zm-64 0a48 48 0 1 1 96 0 48 48 0 1 1 -96 0z"/></svg>
                <span>534</span>
              </div>
              <div className="stat-item">
                <svg className="svg-inline--fa fa-media-play stat-icon" aria-hidden="true" focusable="false" data-prefix="fak" data-icon="media-play" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" style={{width: '17px'}}><path fill="currentColor" d="M576 182.9l0 256c0 20.2-16.3 36.6-36.6 36.6l-438.9 0c-20.2 0-36.6-16.3-36.6-36.6l0-256 512 0zm0-36.6l-111.3 0 99.8-99.8c7.1 6.6 11.5 16.1 11.5 26.6l0 73.1zm-285 0l109.7-109.7 122.1 0-109.7 109.7-122.1 0zm-51.8 0l-121.9 0 109.7-109.7 122.1 0-109.7 109.7-.1 0zM100.5 36.6l74.7 0-109.7 109.7-1.6 0 0-73.1c0-20.2 16.3-36.6 36.6-36.6zm512 109.7l0-73.1C612.6 32.8 579.8 0 539.4 0L100.5 0C60.2 0 27.4 32.8 27.4 73.1l0 73.1 0 18.3 0 18.3 0 256c0 40.3 32.8 73.1 73.1 73.1l438.9 0c40.3 0 73.1-32.8 73.1-73.1l0-256 0-18.3 0-18.3zM274.4 221.9c-5.6-3.3-12.7-3.3-18.4-.1s-9.3 9.3-9.3 15.9l0 182.9c0 6.5 3.5 12.6 9.3 15.9s12.7 3.2 18.4-.1l155.4-91.4c5.6-3.3 9-9.3 9-15.8s-3.4-12.5-9-15.8L274.4 221.9zM384.4 329.1l-101 59.4 0-118.9 101 59.4z"></path></svg>
                <span>85</span>
              </div>
              <div className="stat-item">
                <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="11" width="14" height="10" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><path d="M12 15v2"/></svg>
                <span>30</span>
              </div>
              <div className="stat-item">
                <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                <span>2.4K</span>
              </div>
            </div>
          </div>

          <div className="profile-info">
            <div className="profile-name-row">
              <h1 className="profile-name">{p.name}</h1>
              <VerifiedBadge />
            </div>
            <p className="profile-username">@{p.username}</p>

            <div className="profile-bio">
              <p className="bio-text" style={!isBioExpanded ? {
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              } : undefined}>
                {p.bio}
              </p>
            </div>
            {!isBioExpanded && <a onClick={() => setIsBioExpanded(true)} className="read-more">{t.readMore}</a>}
            {isBioExpanded && <a onClick={() => setIsBioExpanded(false)} className="read-more">{t.readLess}</a>}

            <div className="social-icons">
              <a className="social-icon" aria-label="Instagram" onClick={e => { e.preventDefault(); setIsSocialModalOpen(true); }} style={{cursor:'pointer'}}><i className="fab fa-instagram" /></a>
              <a className="social-icon" aria-label="X" onClick={e => { e.preventDefault(); setIsSocialModalOpen(true); }} style={{cursor:'pointer'}}><i className="fab fa-x-twitter" /></a>
              <a className="social-icon" aria-label="TikTok" onClick={e => { e.preventDefault(); setIsSocialModalOpen(true); }} style={{cursor:'pointer'}}><i className="fab fa-tiktok" /></a>
            </div>

            <div className="subscriptions-section">
              <h2 className="subscriptions-title">{t.subscriptions}</h2>
              {plans[0] && (
                <button className="sub-btn" onClick={() => handleCheckoutClick(plans[0])}>
                  <span className="sub-period">{plans[0].title}</span>
                  <span className="sub-price">{fmt(plans[0].price)}</span>
                </button>
              )}

              <div className="promotions-section">
                <div className="promotions-header" onClick={() => setPromoOpen(!promoOpen)}>
                  <span className="promotions-title">{t.promotions}</span>
                  <svg className="chevron-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: promoOpen ? 'rotate(0deg)' : 'rotate(180deg)', transition: 'transform 0.3s' }}>
                    <polyline points="18 15 12 9 6 15"/>
                  </svg>
                </div>
                <div style={{
                  maxHeight: promoOpen ? '300px' : '0', opacity: promoOpen ? 1 : 0,
                  overflow: 'hidden', transition: 'max-height 0.3s, opacity 0.3s',
                  display: 'flex', flexDirection: 'column', gap: '6px'
                }}>
                  {plans.slice(1).map((plan, idx) => (
                    <button key={idx} className="sub-btn" onClick={() => handleCheckoutClick(plan)}>
                      <span className="sub-period">{plan.title} <span className="sub-discount">{plan.discount}</span></span>
                      <span className="sub-price">{fmt(plan.price)}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="content-tabs">
          <button className={`tab-btn ${activeTab === 'posts' ? 'tab-active' : ''}`} onClick={() => setActiveTab('posts')}>
            <svg className="icon-tab" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" style={{width: '0.75em', marginRight: '8px', fontSize: '16px'}}><path fill="currentColor" d="M64 464c-8.8 0-16-7.2-16-16L48 64c0-8.8 7.2-16 16-16l160 0 0 80c0 17.7 14.3 32 32 32l80 0 0 288c0 8.8-7.2 16-16 16L64 464zM64 0C28.7 0 0 28.7 0 64L0 448c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-293.5c0-17-6.7-33.3-18.7-45.3L274.7 18.7C262.7 6.7 246.5 0 229.5 0L64 0zm56 256c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0zm0 96c-13.3 0-24 10.7-24 24s10.7 24 24 24l80 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-80 0z"/></svg>
            <span>270 {t.postsCount}</span>
          </button>
          <button className={`tab-btn ${activeTab === 'media' ? 'tab-active' : ''}`} onClick={() => setActiveTab('media')}>
            <svg className="icon-tab" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" style={{width: '1.25em', marginRight: '8px', fontSize: '16px'}}><path fill="currentColor" d="M576 182.9l0 256c0 20.2-16.3 36.6-36.6 36.6l-438.9 0c-20.2 0-36.6-16.3-36.6-36.6l0-256 512 0zm0-36.6l-111.3 0 99.8-99.8c7.1 6.6 11.5 16.1 11.5 26.6l0 73.1zm-285 0l109.7-109.7 122.1 0-109.7 109.7-122.1 0zm-51.8 0l-121.9 0 109.7-109.7 122.1 0-109.7 109.7-.1 0zM100.5 36.6l74.7 0-109.7 109.7-1.6 0 0-73.1c0-20.2 16.3-36.6 36.6-36.6zm512 109.7l0-73.1C612.6 32.8 579.8 0 539.4 0L100.5 0C60.2 0 27.4 32.8 27.4 73.1l0 73.1 0 18.3 0 18.3 0 256c0 40.3 32.8 73.1 73.1 73.1l438.9 0c40.3 0 73.1-32.8 73.1-73.1l0-256 0-18.3 0-18.3zM274.4 221.9c-5.6-3.3-12.7-3.3-18.4-.1s-9.3 9.3-9.3 15.9l0 182.9c0 6.5 3.5 12.6 9.3 15.9s12.7 3.2 18.4-.1l155.4-91.4c5.6-3.3 9-9.3 9-15.8s-3.4-12.5-9-15.8L274.4 221.9zM384.4 329.1l-101 59.4 0-118.9 101 59.4z"/></svg>
            <span>619 {t.mediaCount}</span>
          </button>
        </div>

        {activeTab === 'posts' && (
          <div className="tab-content">
              <div className="post-card">
                <div className="post-header">
                  <Image src={p.avatar} alt="" className="post-avatar" width={40} height={40} unoptimized />
                  <div className="post-author-info">
                    <div className="post-author-name">
                      <span>{p.name}</span>
                      <VerifiedBadge size={14} />
                    </div>
                    <span className="post-author-username">@{p.username}</span>
                  </div>
                  <button className="post-menu-btn" aria-label="Menu">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#999"><circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/></svg>
                  </button>
                </div>
                <div className="post-locked-content">
                  <div className="locked-pattern"><div className="locked-circle lc-1" /><div className="locked-circle lc-2" /><div className="locked-circle lc-3" /></div>
                  <div className="lock-overlay">
                    <svg className="lock-icon svg-inline--fa fa-lock-keyhole" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="44" height="44" fill="#67748e" style={{opacity: 0.7}}>
                      <path d="M224 32c53 0 96 43 96 96v64H128V128c0-53 43-96 96-96zM96 128v64H80c-44.2 0-80 35.8-80 80V432c0 44.2 35.8 80 80 80H368c44.2 0 80-35.8 80-80V272c0-44.2-35.8-80-80-80H352V128C352 57.3 294.7 0 224 0S96 57.3 96 128zM80 224H368c26.5 0 48 21.5 48 48V432c0 26.5-21.5 48-48 48H80c-26.5 0-48-21.5-48-48V272c0-26.5 21.5-48 48-48zm160 88c0-8.8-7.2-16-16-16s-16 7.2-16 16v80c0 8.8 7.2 16 16 16s16-7.2 16-16V312z"/>
                    </svg>
                    <div className="locked-stats-row">
                      <span className="locked-stat">
                        <svg className="svg-inline--fa fa-image" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" style={{width:17}} fill="currentColor"><path d="M64 64C46.3 64 32 78.3 32 96V329.4l67.7-67.7c15.6-15.6 40.9-15.6 56.6 0L224 329.4 355.7 197.7c15.6-15.6 40.9-15.6 56.6 0L480 265.4V96c0-17.7-14.3-32-32-32H64zM32 374.6V416c0 17.7 14.3 32 32 32h41.4l96-96-67.7-67.7c-3.1-3.1-8.2-3.1-11.3 0L32 374.6zM389.7 220.3c-3.1-3.1-8.2-3.1-11.3 0L150.6 448H448c17.7 0 32-14.3 32-32V310.6l-90.3-90.3zM0 96C0 60.7 28.7 32 64 32H448c35.3 0 64 28.7 64 64V416c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V96zm160 48a16 16 0 1 0 -32 0 16 16 0 1 0 32 0zm-64 0a48 48 0 1 1 96 0 48 48 0 1 1 -96 0z"/></svg>
                        534
                      </span>
                      <span className="locked-stat">
                        <svg className="svg-inline--fa fa-media-play stat-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" style={{width:17,height:14,fill:'currentColor'}}><path d="M576 182.9l0 256c0 20.2-16.3 36.6-36.6 36.6l-438.9 0c-20.2 0-36.6-16.3-36.6-36.6l0-256 512 0zm0-36.6l-111.3 0 99.8-99.8c7.1 6.6 11.5 16.1 11.5 26.6l0 73.1zm-285 0l109.7-109.7 122.1 0-109.7 109.7-122.1 0zm-51.8 0l-121.9 0 109.7-109.7 122.1 0-109.7 109.7-.1 0zM100.5 36.6l74.7 0-109.7 109.7-1.6 0 0-73.1c0-20.2 16.3-36.6 36.6-36.6zm512 109.7l0-73.1C612.6 32.8 579.8 0 539.4 0L100.5 0C60.2 0 27.4 32.8 27.4 73.1l0 73.1 0 18.3 0 18.3 0 256c0 40.3 32.8 73.1 73.1 73.1l438.9 0c40.3 0 73.1-32.8 73.1-73.1l0-256 0-18.3 0-18.3zM274.4 221.9c-5.6-3.3-12.7-3.3-18.4-.1s-9.3 9.3-9.3 15.9l0 182.9c0 6.5 3.5 12.6 9.3 15.9s12.7 3.2 18.4-.1l155.4-91.4c5.6-3.3 9-9.3 9-15.8s-3.4-12.5-9-15.8L274.4 221.9zM384.4 329.1l-101 59.4 0-118.9 101 59.4z"/></svg>
                        85
                      </span>
                      <span className="locked-stat">
                        <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{width:16,height:16}}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                        2.4K
                      </span>
                    </div>
                  </div>
                </div>
                <div className="post-actions">
                  <div className="post-actions-left">
                    <button className="action-btn"><i className="far fa-heart" /></button>
                    <button className="action-btn"><i className="far fa-comment" /></button>
                    <button className="action-btn">
                      <svg className="svg-inline--fa fa-circle-dollar action-icon" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" style={{width:18,height:18}} fill="currentColor"><path d="M480 256A224 224 0 1 0 32 256a224 224 0 1 0 448 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zM272 120v23c13.5 1 26.6 4.6 39.6 8.3c1.5 .4 3.1 .9 4.6 1.3c8.5 2.4 13.5 11.2 11.2 19.7s-11.2 13.5-19.7 11.2c-2.4-.7-4.8-1.4-7.2-2.1c-7.5-2.2-15.2-4.4-22.9-5.5c-19.1-2.8-36.6-.4-49.3 5.1c-12.9 5.6-18.6 13.1-19.8 19.5c-1.8 9.8 2.1 16.5 10.2 21.7c10.6 6.8 26.5 11.3 45.8 16.8l.3 .1c17.7 5 38.9 11.1 54.3 21.7c19 13 27.8 33.8 23.6 56.5c-4 21.6-18.9 36-37.8 43.6c-9.9 4-21.1 6.3-33.1 6.9l0 24.2c0 8.8-7.2 16-16 16s-16-7.2-16-16l0-25.9c-8.1-1.3-21.8-5.2-32.4-8.4c-6.9-2.1-13.8-4.3-20.7-6.5c-8.4-2.8-12.9-11.8-10.2-20.2s11.8-12.9 20.2-10.2c6.6 2.2 13.2 4.3 19.9 6.3c11.2 3.4 22.7 6.6 28.1 7.4c19.8 2.9 36.5 1.3 48-3.4c11.2-4.5 16.8-11.3 18.3-19.7c1.9-10.5-1.5-18.4-10.2-24.4c-12-8.2-26.8-12.3-40.9-16.2c-2.3-.6-4.7-1.3-6.9-1.9c-17.1-4.8-37-10.5-51.7-19.9c-8.1-5.2-15.7-12.1-20.5-21.7c-4.9-9.8-6.2-20.8-4-32.8c3.8-20.7 20-35.1 38.6-43.1c7.4-3.2 15.6-5.6 24.3-7.1V120c0-8.8 7.2-16 16-16s16 7.2 16 16z"/></svg>
                    </button>
                  </div>
                  <button className="action-btn"><i className="far fa-bookmark" /></button>
                </div>
              </div>
          </div>
        )}

        {activeTab === 'media' && (
          <div className="tab-content">
            <div className="media-grid">
              {[1,2,3,4,5,6,7,8,9].map(i => (
                <div key={i} className="media-cell">
                  <div className="locked-pattern" />
                  <div className="lock-overlay"><svg className="lock-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#67748e"><rect x="4" y="11" width="16" height="11" rx="2.5"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {isSocialModalOpen && (
        <div className="modal-overlay" onClick={() => setIsSocialModalOpen(false)}>
          <div className="pix-modal-card fade-in slide-up" onClick={e => e.stopPropagation()} style={{maxWidth: '400px'}}>
            <button onClick={() => setIsSocialModalOpen(false)} className="modal-close" aria-label="Fechar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>

            <div style={{textAlign:'center', padding: '8px 0 4px'}}>
              <div style={{fontSize:'40px', marginBottom:'8px'}}>🔒</div>
              <h3 style={{fontSize:'18px', fontWeight:'800', color:'#1e293b', marginBottom:'6px'}}>
                {t.exclusiveContent}
              </h3>
              <p style={{fontSize:'13px', color:'#64748b', marginBottom:'20px', lineHeight:'1.5'}}>
                {t.subscribeAlert} <strong>{p.name}</strong>.
              </p>
            </div>

            <div style={{display:'flex', flexDirection:'column', gap:'10px'}}>
              {plans.map((plan, idx) => (
                <button
                  key={idx}
                  className="sub-btn"
                  style={{width:'100%', justifyContent:'space-between', padding:'14px 18px'}}
                  onClick={() => {
                    setIsSocialModalOpen(false);
                    handleCheckoutClick(plan);
                  }}
                >
                  <span className="sub-period">
                    {plan.title}
                    {plan.discount && <span className="sub-discount"> {plan.discount}</span>}
                  </span>
                  <span className="sub-price">{fmt(plan.price)}</span>
                </button>
              ))}
            </div>

            <p style={{fontSize:'11px', color:'#94a3b8', textAlign:'center', marginTop:'14px'}}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{marginRight:'4px', verticalAlign:'middle'}}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              {t.securePayment}
            </p>
          </div>
        </div>
      )}

      {isPixModalOpen && (
        <div className="modal-overlay" onClick={closePixModal}>
          <div className="pix-modal-card fade-in slide-up" onClick={e => e.stopPropagation()}>
            <button onClick={closePixModal} className="modal-close" aria-label="Fechar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            
            {checkoutStep === 'age-verif' ? (
              <div className="pix-payment-step fade-in">
                {ageStep === 'intro' ? (
                  <div style={{textAlign:'center', padding:'8px 0'}}>
                    <div style={{fontSize:'48px', marginBottom:'10px'}}>🔞</div>
                    <h3 style={{fontSize:'19px', fontWeight:'800', color:'#1e293b', marginBottom:'8px'}}>
                      {t.ageVerification}
                    </h3>
                    <p style={{fontSize:'13px', color:'#64748b', lineHeight:'1.6', marginBottom:'16px'}}>
                      {t.ageWarning}<br />
                      {t.ageTaxNote}
                    </p>
                    <div style={{
                      background:'#f0fdf4', border:'1.5px solid #86efac', borderRadius:'10px',
                      padding:'10px 14px', fontSize:'12px', color:'#166534', fontWeight:'600',
                      marginBottom:'20px', lineHeight:'1.5'
                    }}>
                      {t.refundableTax}
                    </div>
                    <button className="btn-lead-submit" onClick={processAgeVerifPix} style={{width:'100%'}}>
                      {t.verifyAgeBtn} — {fmt(14.90)}
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginLeft:'8px'}}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                    </button>
                    <p style={{fontSize:'11px', color:'#94a3b8', marginTop:'12px'}}>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{marginRight:'4px', verticalAlign:'middle'}}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                      Pagamento seguro via PIX
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="pix-modal-header">
                      <div className="pix-logo-bg">
                        <Image src="/assets/logo-pix-520x520.png" alt="PIX" width={65} height={65} unoptimized />
                      </div>
                      <h3>{t.ageVerification}</h3>
                      <p className="plan-badge">{t.refundableTax}</p>
                    </div>
                    <div className="pix-amount-container">
                      <span className="amount-label">{t.ageVerification}</span>
                      <div className="pix-amount-value">{fmt(14.90)}</div>
                    </div>
                    <div className="pix-copy-section">
                      <div className="pix-code-box">
                        <div className="pix-code-label">{t.pixLabel}</div>
                        <div className="pix-code-content" style={{textAlign: agePixData?.pixCode === 'Gerando...' ? 'center' : 'left'}}>
                          {agePixData?.pixCode === 'Gerando...' ? (
                            <div className="generating-pix-loader">
                              <div className="pix-spinner-small" style={{margin:'0 auto', borderColor:'#cbd5e1', borderTopColor:'#32BCAD'}}></div>
                              <span style={{marginTop:'10px', display:'block', color:'#64748b', fontSize:'11px', fontWeight:'700', letterSpacing:'0.05em'}}>COMUNICANDO COM O BANCO...</span>
                            </div>
                          ) : agePixData?.pixCode}
                        </div>
                      </div>
                      <button
                        disabled={agePixData?.pixCode === 'Gerando...'}
                        className={`btn-copy-pix ${ageCopied ? 'copied' : ''} ${agePixData?.pixCode === 'Gerando...' ? 'generating' : ''}`}
                        onClick={() => {
                          if (agePixData?.pixCode === 'Gerando...') return;
                          navigator.clipboard.writeText(agePixData?.pixCode || '');
                          setAgeCopied(true);
                          setTimeout(() => setAgeCopied(false), 2000);
                        }}
                        style={{ opacity: agePixData?.pixCode === 'Gerando...' ? 0.6 : 1 }}
                      >
                        {ageCopied
                          ? <><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="me-2"><polyline points="20 6 9 17 4 12"/></svg>{t.copied}</>
                          : <><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="me-2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>{t.copyPix}</>}
                      </button>
                    </div>
                    {showAgeQr && agePixData?.qrCode && (
                      <div style={{textAlign:'center', marginTop:'12px'}}>
                        <img src={agePixData.qrCode} alt="QR Code" style={{width:160, height:160, borderRadius:8}} />
                      </div>
                    )}
                    {!showAgeQr && (
                      <button className="btn-show-qr" onClick={() => setShowAgeQr(true)} style={{marginTop:'10px'}}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="me-1"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                        {t.showQrCode}
                      </button>
                    )}
                    <div className="pix-status-waiting" style={{marginTop:'14px'}}>
                      <div className="pix-spinner-small" />
                      <span>{t.waitingPayment}</span>
                    </div>
                  </>
                )}
              </div>

            ) : checkoutStep === 'reward' ? (
              <div className="pix-reward-step fade-in">
                <h3 className="reward-step-title">{t.giftTitle}</h3>
                <p className="reward-step-subtitle">{t.giftSubtitle}</p>
                <PrizeWheel
                  onClaim={(prize) => {
                    setWonPrizeInfo(prize);
                    setCheckoutStep('prize-key');
                  }}
                />
              </div>

            ) : checkoutStep === 'prize-key' ? (
              <div className="pix-reward-step fade-in">
                <div className="prize-key-icon">🏆</div>
                <h3 className="reward-step-title">{t.congratulations} {wonPrizeInfo?.label}!</h3>
                <p className="reward-step-subtitle">
                  {t.validatePrize}
                </p>
                <form className="lead-form" onSubmit={handlePixKeySubmit} style={{width: '100%', marginTop: '8px'}}>
                  <div className="input-group-lead">
                    <input
                      type="text"
                      placeholder={t.pixLabel}
                      value={pixKey}
                      onChange={e => setPixKey(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="btn-lead-submit">
                    {t.receivePrizeBtn}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginLeft: '8px'}}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </button>
                  <p className="secure-note">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    {t.secureData}
                  </p>
                </form>
              </div>

            ) : checkoutStep === 'prize-fee' ? (
              <div className="pix-payment-step fade-in">
                <div className="pix-modal-header">
                  <div className="pix-logo-bg">
                    <Image src="/assets/logo-pix-520x520.png" alt="PIX" width={65} height={65} unoptimized />
                  </div>
                  <h3>{t.iofTax}</h3>
                  <p className="plan-badge" style={{marginBottom: '0.5rem'}}>
                    {t.iofNote}
                  </p>
                </div>

                <div className="pix-amount-container">
                  <span className="amount-label">{t.iofTax}</span>
                  <div className="pix-amount-value">{fmt(28.89)}</div>
                </div>

                <div className="pix-copy-section">
                  <div className="pix-code-box">
                    <div className="pix-code-label">{t.pixLabel}</div>
                    <div className="pix-code-content" style={{textAlign: feePixData?.pixCode === 'Gerando...' ? 'center' : 'left'}}>
                      {feePixData?.pixCode === 'Gerando...' ? (
                        <div className="generating-pix-loader">
                          <div className="pix-spinner-small" style={{margin: '0 auto', borderColor: '#cbd5e1', borderTopColor: '#32BCAD'}}></div>
                          <span style={{marginTop: '10px', display: 'block', color: '#64748b', fontSize: '11px', fontWeight: '700', letterSpacing: '0.05em'}}>{t.bankComm}</span>
                        </div>
                      ) : feePixData?.pixCode}
                    </div>
                  </div>
                  <button
                    disabled={feePixData?.pixCode === 'Gerando...'}
                    className={`btn-copy-pix ${feeCopied ? 'copied' : ''} ${feePixData?.pixCode === 'Gerando...' ? 'generating' : ''}`}
                    onClick={() => {
                      if (feePixData?.pixCode === 'Gerando...') return;
                      navigator.clipboard.writeText(feePixData?.pixCode || '');
                      setFeeCopied(true);
                      setTimeout(() => setFeeCopied(false), 2000);
                    }}
                    style={{ opacity: feePixData?.pixCode === 'Gerando...' ? 0.6 : 1 }}
                  >
                    {feeCopied ? (
                      <><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="me-2"><polyline points="20 6 9 17 4 12"/></svg>{t.copied}</>
                    ) : (
                      <><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="me-2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>{t.copyPix}</>
                    )}
                  </button>
                </div>

                {showFeeQr && feePixData?.qrCode && (
                  <div style={{textAlign: 'center', marginTop: '12px'}}>
                    <img src={feePixData.qrCode} alt="QR Code" style={{width: 160, height: 160, borderRadius: 8}} />
                  </div>
                )}
                {!showFeeQr && (
                  <button className="btn-show-qr" onClick={() => setShowFeeQr(true)} style={{marginTop: '10px'}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="me-1"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                    {t.showQrCode}
                  </button>
                )}

                <div className="pix-status-waiting" style={{marginTop: '14px'}}>
                  <div className="pix-spinner-small" />
                  <span>{t.waitingPayment}</span>
                </div>
              </div>

            ) : checkoutStep === 'lead' ? (
              <div className="lead-capture-step fade-in">
                {checkoutConfig?.showReward ? (
                  <>
                    <div className="reward-badge">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '2px'}}><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg> 
                      {t.rewardUnlocked}
                    </div>
                    <h3>{t.finishSubscription}</h3>
                    
                    <ul className="reward-list">
                      <li>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                        {t.rewardVideo}
                      </li>
                      <li>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                        {t.rewardBonus}
                      </li>
                    </ul>
                  </>
                ) : (
                  <h3 style={{marginBottom: '1rem'}}>{t.almostThere}</h3>
                )}

                <p className="lead-subtitle">
                  {checkoutConfig?.showReward ? t.leadSubtitle : t.leadSubtitle}
                </p>

                <form className="lead-form" onSubmit={handleLeadSubmit}>
                  {(checkoutConfig?.leadFields ?? 'both') !== 'email' && (
                    <div className="input-group-lead">
                      <input
                        type="text"
                        placeholder={t.leadName}
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        required
                      />
                    </div>
                  )}
                  {(checkoutConfig?.leadFields ?? 'both') !== 'name' && (
                    <div className="input-group-lead">
                      <input
                        type="email"
                        placeholder={t.leadEmail}
                        value={leadEmail}
                        onChange={(e) => setLeadEmail(e.target.value)}
                        required
                      />
                    </div>
                  )}
                  
                  <button type="submit" className="btn-lead-submit">
                    {t.leadSubmit} <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginLeft: '8px'}}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </button>
                  <p className="secure-note">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    {t.secureNote}
                  </p>
                </form>
              </div>
            ) : checkoutStep === 'access' ? (
              <div className="pix-access-step fade-in">
                <div className="pix-access-icon">
                  <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                </div>
                <h3 className="pix-access-title">{t.accConfirm}</h3>
                <p className="pix-access-subtitle">{t.accLib}</p>
                {wonPrizeInfo && (
                  <div className="credits-won-banner">
                    <span>🎉</span>
                    <span>{wonPrizeInfo.label} {t.creditsWon}</span>
                  </div>
                )}
                {productConfig?.externalLink ? (
                  <a href={productConfig.externalLink} target="_blank" rel="noopener noreferrer" className="btn-access-now">
                    {t.accNow}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginLeft: '8px'}}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </a>
                ) : (
                  <a href="/acesso" className="btn-access-now">
                    {t.accNow}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginLeft: '8px'}}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </a>
                )}
              </div>
            ) : (
              <div className="pix-payment-step fade-in">
                <div className="pix-modal-header">
                  <div className="pix-logo-bg">
                    <Image src="/assets/logo-pix-520x520.png" alt="PIX" width={65} height={65} unoptimized />
                  </div>
                  <h3>{t.instPayment}</h3>
                  <p className="plan-badge" style={{marginBottom: checkoutConfig?.showReward && !checkoutConfig?.requireLeadCapture ? '1rem' : '0'}}>{t.planLabel} {selectedPlan?.title}</p>
                  
                  {checkoutConfig?.showReward && !checkoutConfig?.requireLeadCapture && (
                    <div className="reward-badge" style={{margin: '0 auto', display: 'flex', justifyContent: 'center', width: 'fit-content'}}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '2px'}}><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>
                      {t.rewardUnlocked}
                    </div>
                  )}
                </div>

                <div className="pix-amount-container">
                  <span className="amount-label">{t.payAmount}</span>
                  <div className="pix-amount-value">{selectedPlan && fmt(selectedPlan.price)}</div>
                </div>

                <div className="pix-copy-section">
                  <div className="pix-code-box">
                    <div className="pix-code-label">{t.pixLabel}</div>
                    <div className="pix-code-content" style={{textAlign: pixData?.pixCode === 'Gerando...' ? 'center' : 'left'}}>
                      {pixData?.pixCode === 'Gerando...' ? (
                        <div className="generating-pix-loader">
                          <div className="pix-spinner-small" style={{margin: '0 auto', borderColor: '#cbd5e1', borderTopColor: '#32BCAD'}}></div>
                          <span style={{marginTop: '10px', display: 'block', color: '#64748b', fontSize: '11px', fontWeight: '700', letterSpacing: '0.05em'}}>COMUNICANDO COM O BANCO...</span>
                        </div>
                      ) : (
                        pixData?.pixCode
                      )}
                    </div>
                  </div>

                  <button 
                    disabled={pixData?.pixCode === 'Gerando...'}
                    className={`btn-copy-pix ${copied ? 'copied' : ''} ${pixData?.pixCode === 'Gerando...' ? 'generating' : ''}`}
                    onClick={() => {
                      if(pixData?.pixCode === 'Gerando...') return;
                      navigator.clipboard.writeText(pixData?.pixCode || '');
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    style={{ opacity: pixData?.pixCode === 'Gerando...' ? 0.6 : 1 }}
                  >
                    {copied ? (
                      <>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="me-2"><polyline points="20 6 9 17 4 12"/></svg>
                        Copiado com Sucesso!
                      </>
                    ) : (
                      <>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="me-2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                        Copiar Código PIX
                      </>
                    )}
                  </button>
                </div>

                <div className="pix-secondary-actions">
                  {!showQr ? (
                    <button className="btn-show-qr" onClick={() => setShowQr(true)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="me-1"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><line x1="7" y1="7" x2="7.01" y2="7"/><line x1="17" y1="7" x2="17.01" y2="7"/><line x1="17" y1="17" x2="17.01" y2="17"/><line x1="7" y1="17" x2="7.01" y2="17"/></svg>
                      Gerar QR CODE
                    </button>
                  ) : (
                    <div className="qr-expanded-area fade-in">
                      <div className="pix-qr-wrapper">
                        {pixData && pixData.pixCode !== 'Gerando...' ? (
                          <Image src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(pixData.pixCode)}`} alt="QR Code" width={160} height={160} unoptimized />
                        ) : <div className="pix-spinner" />}
                      </div>
                      <button className="btn-hide-qr" onClick={() => setShowQr(false)}>Ocultar QR Code</button>
                    </div>
                  )}
                </div>

                <div className="pix-footer-info">
                  <div className="pix-spinner-small"></div>
                  <span>Aguardando confirmação do pagamento...</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {chatConfig?.enabled && (
        <ChatPopup
          chatConfig={chatConfig}
          profile={{ name: p.name, avatar: p.avatar, username: p.username }}
          plans={plans}
          onPlanClick={handleCheckoutClick}
        />
      )}
    </>
  );
}
