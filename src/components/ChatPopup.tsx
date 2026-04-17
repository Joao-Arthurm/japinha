'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Plan } from '../types/site';

const VerifiedBadge = ({ size = 14, template = 'privacy' }: { size?: number, template?: string }) => {
  if (template === 'onlyfans') {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} style={{ marginLeft: '4px', flexShrink: 0, display: 'inline-block', verticalAlign: 'middle' }}>
        <path fill="#000000" d="M23,12a1,1,0,0,0-.28-.7l-1.15-1.19a1,1,0,0,0-.72-.3,1,1,0,0,0-1,1,1,1,0,0,0,.28.69l.48.5-.69.72a4,4,0,0,0-1.14,2.78,3.43,3.43,0,0,0,0,.56l.14,1-1,.17a4,4,0,0,0-2.85,2.07l-.47.88-.91-.44a3.94,3.94,0,0,0-1.75-.4,4.15,4.15,0,0,0-1.76.4l-.9.44-.47-.88A4,4,0,0,0,6,17.23l-1-.17.14-1a3.39,3.39,0,0,0,0-.55,4,4,0,0,0-1.13-2.78L3.39,12l.69-.72A4,4,0,0,0,5.22,8.5a3.43,3.43,0,0,0,0-.56L5,6.94l1-.17A4,4,0,0,0,8.87,4.7l.47-.88.91.44a3.94,3.94,0,0,0,1.75-.4,4.15,4.15,0,0,0-1.76-.4l.9-.44.46.86a1,1,0,0,0,1.93-.39,1,1,0,0,0-.18-.57L16,2a1,1,0,0,0-.88-.53,1,1,0,0,0-.44.1l-1.76.87a2.14,2.14,0,0,1-.89.2,2.06,2.06,0,0,1-.88-.2L9.35,1.59A1,1,0,0,0,8,2L7.11,3.76a2,2,0,0,1-1.43,1l-1.94.34a1,1,0,0,0-.83,1,.66.66,0,0,0,0,.14l.28,2a2.64,2.64,0,0,1,0,.28,2,2,0,0,1-.57,1.39L1.28,11.31a1,1,0,0,0,0,1.38l1.38,1.43a2,2,0,0,1,.56,1.38,2.64,2.64,0,0,1,0,.28l-.28,2a.66.66,0,0,0,0,.14,1,1,0,0,0,.83,1l1.94.34a2,2,0,0,1,1.43,1L8,22a1,1,0,0,0,1.32.43l1.76-.87a2.14,2.14,0,0,1-.89-.2,2.06,2.06,0,0,1,.88.2l1.77.87a1,1,0,0,0,.44.1A1,1,0,0,0,16,22l.92-1.74a2,2,0,0,1,1.43-1l1.94-.34a1,1,0,0,0,.83-1,.66.66,0,0,0,0-.14l-.28-2a2.64,2.64,0,0,1,0-.28,2,2,0,0,1,.57-1.39l1.37-1.42A1,1,0,0,0,23,12ZM9.71,10.29A1,1,0,0,0,9,10a1,1,0,0,0-1,1,1,1,0,0,0,.29.71L12,15.41l9.71-9.7A1,1,0,0,0,22,5a1,1,0,0,0-1-1,1,1,0,0,0-.71.29L12,12.59Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 512 512" width={size} height={size} style={{ marginLeft: '2px', flexShrink: 0, display: 'inline-block', verticalAlign: 'middle' }}>
      <path fill="#F4943E" d="M190.6 71.4C203 47.9 227.7 32 256 32s53 15.9 65.4 39.4c3.6 6.8 11.5 10.1 18.8 7.8c25.4-7.8 54.1-1.6 74.1 18.4s26.2 48.7 18.4 74.1c-2.3 7.3 1 15.2 7.8 18.8C464.1 203 480 227.7 480 256s-15.9 53-39.4 65.4c-6.8 3.6-10.1 11.5-7.8 18.8c7.8 25.4 1.6 54.1-18.4 74.1s-48.7 26.2-74.1 18.4c-7.3-2.3-15.2 1-18.8 7.8C309 464.1 284.3 480 256 480s-53-15.9-65.4-39.4c-3.6-6.8-11.5-10.1-18.8-7.8c-25.4 7.8-54.1 1.6-74.1-18.4s-26.2-48.7-18.4-74.1c2.3-7.3-1-15.2-7.8-18.8C47.9 309 32 284.3 32 256s15.9-53 39.4-65.4c6.8-3.6 10.1-11.5 7.8-18.8c-7.8-25.4-1.6-54.1 18.4-74.1s48.7-26.2 74.1-18.4c7.3 2.3 15.2-1 18.8-7.8zM256 0c-36.1 0-68 18.1-87.1 45.6c-33-6-68.3 3.8-93.9 29.4s-35.3 60.9-29.4 93.9C18.1 188 0 219.9 0 256s18.1 68 45.6 87.1c-6 33 3.8 68.3 29.4 93.9s60.9 35.3 93.9 29.4C188 493.9 219.9 512 256 512s68-18.1 87.1-45.6c33 6 68.3-3.8 93.9-29.4s35.3-60.9 29.4-93.9C493.9 324 512 292.1 512 256s-18.1-68-45.6-87.1c6-33-3.8-68.3-29.4-93.9s-60.9-35.3-93.9-29.4C324 18.1 292.1 0 256 0zM363.3 203.3c6.2-6.2 6.2-16.4 0-22.6s-16.4-6.2-22.6 0L224 297.4l-52.7-52.7c-6.2-6.2-16.4-6.2-22.6 0s-6.2 16.4 0 22.6l64 64c6.2 6.2 16.4 6.2 22.6 0l128-128z" />
    </svg>
  );
};

/* ── Gerador de barras de waveform (determinístico por src) ── */
function seedBars(src: string, count: number): number[] {
  let h = 0;
  for (let i = 0; i < src.length; i++) { h = (Math.imul(31, h) + src.charCodeAt(i)) | 0; }
  const bars: number[] = [];
  for (let i = 0; i < count; i++) {
    h = (Math.imul(1664525, h) + 1013904223) | 0;
    bars.push(0.2 + ((h >>> 0) / 0xffffffff) * 0.8);
  }
  return bars;
}

/* ── Player de áudio estilo WhatsApp ── */
function AudioPlayer({ src, avatar, template = 'privacy' }: { src: string; avatar: string; template?: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);   // 0-1
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);
  const BARS = 28;
  const bars = seedBars(src, BARS);
  const primaryColor = template === 'onlyfans' ? '#00aff0' : '#F6842C';

  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    const ss = Math.floor(s % 60);
    return `${m}:${ss.toString().padStart(2, '0')}`;
  };

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) { a.pause(); } else { a.play(); }
    setPlaying(!playing);
  };

  const handleTimeUpdate = () => {
    const a = audioRef.current;
    if (!a || !a.duration) return;
    setCurrent(a.currentTime);
    setProgress(a.currentTime / a.duration);
  };

  const handleEnded = () => { setPlaying(false); setProgress(0); setCurrent(0); };
  const handleLoaded = () => { if (audioRef.current) setDuration(audioRef.current.duration); };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const a = audioRef.current;
    if (!a || !a.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    a.currentTime = ratio * a.duration;
  };

  const activeBars = Math.round(progress * BARS);

  return (
    <div className="audio-player-bubble">
      <audio
        ref={audioRef}
        src={src}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onLoadedMetadata={handleLoaded}
      />

      {/* Avatar */}
      <Image src={avatar || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="} alt="" className="audio-avatar" width={32} height={32} unoptimized />

      {/* Play/Pause */}
      <button className="audio-play-btn" onClick={toggle} style={{ background: primaryColor }}>
        {playing ? (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff">
            <rect x="5" y="3" width="4" height="18" rx="1" /><rect x="15" y="3" width="4" height="18" rx="1" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff">
            <polygon points="5,3 19,12 5,21" />
          </svg>
        )}
      </button>

      {/* Waveform + duration */}
      <div className="audio-right">
        <div className="audio-waveform" onClick={seek}>
          {bars.map((h, i) => (
            <div
              key={i}
              className="audio-bar"
              style={{
                height: `${Math.round(h * 22)}px`,
                background: i < activeBars ? primaryColor : '#e2e8f0',
              }}
            />
          ))}
        </div>
        <div className="audio-duration">
          {current > 0 ? fmt(current) : (duration > 0 ? fmt(duration) : '0:00')}
        </div>
      </div>
    </div>
  );
}

type HistoryItem =
  | { type: 'model'; text: string }
  | { type: 'audio'; src: string }
  | { type: 'gift' }
  | { type: 'user'; text: string };

interface ChatPopupProps {
  chatConfig: {
    enabled: boolean;
    bubbleMessage: string;
    messages: string[];
    giftMedia: string;
    giftMediaType: 'image' | 'video';
    audioMedia?: string;
  };
  profile: {
    name: string;
    avatar: string;
    username: string;
  };
  plans: Array<{ title: string; price: number; discount: string }>;
  onPlanClick: (plan: Plan) => void;
  template?: 'privacy' | 'onlyfans';
  lang?: string;
}

const STORAGE_BASE_KEY = 'prvcy_chat_state';

function getStorageKey(username?: string) {
  return username ? `${STORAGE_BASE_KEY}_${username}` : STORAGE_BASE_KEY;
}

function loadState(username?: string) {
  try {
    const raw = localStorage.getItem(getStorageKey(username));
    if (!raw) return null;
    return JSON.parse(raw) as {
      history: HistoryItem[];
      hasAnimated: boolean;
      giftOpened: boolean;
      showPlans: boolean;
    };
  } catch {
    return null;
  }
}

export default function ChatPopup({ chatConfig, profile, plans, onPlanClick, template = 'privacy', lang = 'pt' }: ChatPopupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);
  const [showPlans, setShowPlans] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [hasAnimated, setHasAnimated] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [storyProgress, setStoryProgress] = useState(0);
  const [storyComment, setStoryComment] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const storyVideoRef = useRef<HTMLVideoElement>(null);

  const primaryColor = template === 'onlyfans' ? '#00aff0' : '#F6842C';
  const avatarBorderColor = template === 'onlyfans' ? '#FFFFFF' : '#F6842C';
  const validMessages = (chatConfig.messages || []).filter(m => m && m.trim());

  // Hydrate from localStorage on mount (and when model changes)
  useEffect(() => {
    const saved = loadState(profile.username);
    if (saved) {
      // Para garantir o "fluxo real" e evitar duplicidade:
      // Removemos do histórico carregado as mensagens que são automáticas (do chatConfig)
      // para que elas possam ser re-animadas nesta nova sessão.
      const cleanHistory = saved.history.filter(item => {
        if (item.type === 'audio' && !chatConfig.audioMedia) return false;
        // Se for mensagem de modelo e estiver na lista de automáticas, removemos para re-animar
        if (item.type === 'model' && validMessages.includes(item.text)) return false;
        // Se for presente ou áudio automático, também removemos do histórico persistente para re-animar
        if (item.type === 'gift') return false;
        if (item.type === 'audio' && item.src === chatConfig.audioMedia) return false;
        
        return true;
      });
      
      setHistory(cleanHistory);
      setHasAnimated(false); // Reset de animação para nova sessão de montagem
      setGiftOpened(saved.giftOpened);
      setShowPlans(false); // Forçamos false no início para seguir o fluxo real
    } else {
      setHistory([]);
      setHasAnimated(false);
      setGiftOpened(false);
      setShowPlans(false);
    }
    setHydrated(true);
  }, [profile.username, chatConfig.audioMedia, validMessages.join('|')]);

  // Persist to localStorage
  useEffect(() => {
    if (!hydrated) return;
    // Não persistimos showPlans nem hasAnimated para que o fluxo seja sempre "viva" por sessão
    localStorage.setItem(getStorageKey(profile.username), JSON.stringify({ history, hasAnimated: false, giftOpened, showPlans: false }));
  }, [history, giftOpened, showPlans, hydrated, profile.username]);

  useEffect(() => {
    if (!chatConfig.enabled) return;
    const t = setTimeout(() => setBubbleVisible(true), 3000);
    return () => clearTimeout(t);
  }, [chatConfig.enabled]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => { timers.forEach(clearTimeout); };
  }, []);

  useEffect(() => {
    if (!isOpen || hasAnimated) return;
    setHasAnimated(true);

    const schedule = (fn: () => void, ms: number) => {
      const t = setTimeout(fn, ms);
      timersRef.current.push(t);
    };

    let delay = 1000; // Delay inicial simulando "perceber" o usuário

    validMessages.forEach((text) => {
      // Tempo de digitação proporcional ao tamanho do texto (aprox. 40ms por char)
      // Mínimo de 1.5s e Máximo de 4.5s para não cansar o usuário
      const typingDuration = Math.min(Math.max(text.length * 40, 1500), 4500);
      
      schedule(() => setIsTyping(true), delay);
      schedule(() => {
        setIsTyping(false);
        setHistory(prev => [...prev, { type: 'model', text }]);
      }, delay + typingDuration);
      
      // Próxima mensagem começa após a atual ser entregue + uma pausa de "respiro"
      delay += typingDuration + 1500;
    });

    // Áudio após as mensagens de texto
    if (chatConfig.audioEnabled && chatConfig.audioMedia) {
      const audioThinkingDelay = 2000;
      schedule(() => setIsTyping(true), delay);
      schedule(() => {
        setIsTyping(false);
        setHistory(prev => [...prev, { type: 'audio', src: chatConfig.audioMedia! }]);
      }, delay + audioThinkingDelay);
      delay += audioThinkingDelay + 1000;
    }

    // Presente
    if (chatConfig.giftMedia) {
      schedule(() => setIsTyping(true), delay);
      schedule(() => {
        setIsTyping(false);
        setHistory(prev => [...prev, { type: 'gift' }]);
      }, delay + 2000);
      delay += 3000; // Tempo para ver o presente antes dos planos
    }

    // Só mostra os planos no final absoluto da sequência
    schedule(() => setShowPlans(true), delay);

  }, [isOpen, hasAnimated, chatConfig, validMessages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, isTyping]);

  const handleSend = () => {
    const msg = inputValue.trim();
    if (!msg) return;
    setHistory(prev => [...prev, { type: 'user', text: msg }]);
    setInputValue('');
  };

  const handleGiftOpen = () => {
    setGiftOpened(true);
    setTimeout(() => setShowPlans(true), 1000);
  };

  const openStory = () => {
    setStoryProgress(0);
    setStoryOpen(true);
  };

  const handleStoryComment = () => {
    const msg = storyComment.trim();
    if (!msg) return;
    setHistory(prev => [...prev, { type: 'user', text: msg }]);
    setStoryComment('');
  };

  // Timer de progresso para imagem (8s)
  useEffect(() => {
    if (!storyOpen || chatConfig.giftMediaType !== 'image') return;
    const DURATION = 8000;
    const STEP = 50;
    setStoryProgress(0);
    const interval = setInterval(() => {
      setStoryProgress(prev => {
        const next = prev + STEP / DURATION;
        if (next >= 1) { clearInterval(interval); setStoryOpen(false); return 1; }
        return next;
      });
    }, STEP);
    return () => clearInterval(interval);
  }, [storyOpen, chatConfig.giftMediaType]);

  const fmt = (v: number) => {
    const symbol = lang === 'pt' ? 'R$' : lang === 'en' ? '$' : '€';
    const valStr = Number(v || 0).toFixed(2);
    // Para OnlyFans, usamos vírgula como separador decimal em PT/ES/EURO
    if (template === 'onlyfans' || lang === 'pt' || lang === 'es') {
        const parts = valStr.split('.');
        const euros = parts[0];
        const cents = parts[1];
        // Se for OnlyFans padrão ou WayMB, podemos forçar Euro ou manter a moeda do idioma
        const currentSymbol = (template === 'onlyfans' && symbol === '€') ? '€' : symbol;
        return `${currentSymbol} ${euros},${cents}`;
    }
    return `${symbol} ${valStr}`;
  };

  if (!chatConfig.enabled) return null;

  return (
    <>
      {/* Floating button */}
      <div className="chat-float-btn">
        {bubbleVisible && (
          <div className="chat-bubble-msg">
            <span>{chatConfig.bubbleMessage || 'Oi! Tenho algo especial pra você 👀'}</span>
            <button
              className="chat-bubble-close"
              onClick={(e) => { e.stopPropagation(); setBubbleVisible(false); }}
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>
          </div>
        )}

        <div className="chat-avatar-wrap" onClick={() => { setIsOpen(true); setBubbleVisible(false); }} style={{ borderColor: avatarBorderColor }}>
          <Image
            src={profile.avatar || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="}
            alt={profile.name}
            className="chat-avatar-img"
            width={56}
            height={56}
            unoptimized
          />
          <span className="chat-online-dot" />
        </div>
      </div>

      {/* Chat modal */}
      {isOpen && (
        <div className="chat-modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="chat-modal" onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className="chat-modal-header">
              <div className="chat-header-info">
                <Image
                  src={profile.avatar || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="}
                  alt={profile.name}
                  className="chat-header-avatar"
                  style={{ borderColor: avatarBorderColor }}
                  width={36}
                  height={36}
                  unoptimized
                />
                <div>
                  <div className="chat-header-name">
                    {profile.name}
                    <VerifiedBadge size={14} template={template} />
                  </div>
                  <div className="chat-header-status">
                    <span className="chat-online-dot-sm" />
                    Online agora
                  </div>
                </div>
              </div>
              <button className="chat-close-btn" onClick={() => setIsOpen(false)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>

            {/* Messages area */}
            <div className="chat-messages-area">
              {history.map((item, i) => {
                if (item.type === 'user') {
                  return (
                    <div key={i} className="chat-msg-row chat-msg-row-user fade-in-msg">
                      <div className="chat-msg-bubble chat-msg-bubble-user" style={{ background: primaryColor }}>{item.text}</div>
                    </div>
                  );
                }

                if (item.type === 'audio') {
                  return (
                    <div key={i} className="chat-msg-row fade-in-msg">
                      <AudioPlayer src={item.src} avatar={profile.avatar} template={template} />
                    </div>
                  );
                }

                if (item.type === 'gift') {
                  return (
                    <div key={i} className="chat-msg-row fade-in-msg">
                      <Image
                        src={profile.avatar || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="}
                        alt="" className="chat-msg-avatar"
                        width={32}
                        height={32}
                        unoptimized
                      />
                      <div className="chat-gift-bubble">
                        {!giftOpened ? (
                          <button className="chat-gift-btn" onClick={handleGiftOpen} style={{ background: template === 'onlyfans' ? `linear-gradient(135deg, ${primaryColor} 0%, #0091c7 100%)` : undefined, boxShadow: template === 'onlyfans' ? '0 4px 15px rgba(0, 175, 240, 0.4)' : undefined }}>
                            <span className="chat-gift-emoji">🎁</span>
                            <span>{lang === 'pt' ? 'Toque para abrir seu presente!' : 'Tap to open your gift!'}</span>
                          </button>
                        ) : (
                          <div className="chat-gift-media fade-in-msg">
                            <button className="chat-story-open-btn" onClick={openStory} style={{ background: template === 'onlyfans' ? `linear-gradient(135deg, ${primaryColor} 0%, #0091c7 100%)` : undefined }}>
                              <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><polygon points="5,3 19,12 5,21" /></svg>
                              <span>{lang === 'pt' ? 'Ver conteúdo exclusivo' : 'View exclusive content'}</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }

                // model text
                return (
                  <div key={i} className="chat-msg-row fade-in-msg">
                    <Image
                      src={profile.avatar || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="}
                      alt="" className="chat-msg-avatar"
                      width={32}
                      height={32}
                      unoptimized
                    />
                    <div className="chat-msg-bubble">{item.text}</div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="chat-msg-row fade-in-msg">
                  <Image
                    src={profile.avatar || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="}
                    alt="" className="chat-msg-avatar"
                    width={32}
                    height={32}
                    unoptimized
                  />
                  <div className="chat-typing-bubble">
                    <span /><span /><span />
                  </div>
                </div>
              )}

              {showPlans && (
                <div className="chat-plans-section fade-in-msg">
                  <p className="chat-plans-title">{lang === 'pt' ? 'Escolha seu plano e tenha acesso total 🔥' : 'Choose your plan for full access 🔥'}</p>
                  {plans.slice(0, 1).map((plan, i) => (
                    <button
                      key={i}
                      className="chat-plan-btn"
                      onClick={() => { setIsOpen(false); onPlanClick(plan); }}
                    >
                      <span className="chat-plan-label">{plan.title}{plan.discount ? ` ${plan.discount}` : ''}</span>
                      <span className="chat-plan-price" style={{ color: primaryColor }}>{fmt(plan.price)}</span>
                    </button>
                  ))}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="chat-input-area">
              <input
                type="text"
                placeholder="Digite uma mensagem..."
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handleSend(); }}
                className="chat-input"
              />
              <button className="chat-send-btn" onClick={handleSend} style={{ background: template === 'onlyfans' ? primaryColor : undefined, color: template === 'onlyfans' ? '#fff' : primaryColor }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Story Viewer */}
      {storyOpen && (
        <div className="story-overlay" onClick={() => setStoryOpen(false)}>
          <div className="story-container" onClick={e => e.stopPropagation()}>

            {/* Barra de progresso */}
            <div className="story-progress-bar">
              <div className="story-progress-fill" style={{ width: `${storyProgress * 100}%` }} />
            </div>

            {/* Header */}
            <div className="story-header">
              <Image
                src={profile.avatar || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="}
                alt={profile.name}
                className="story-avatar"
                style={{ borderColor: avatarBorderColor }}
                width={36}
                height={36}
                unoptimized
              />
              <span className="story-name">{profile.name}</span>
              <VerifiedBadge size={14} template={template} />
              <button className="story-close-btn" onClick={() => setStoryOpen(false)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Mídia */}
            {chatConfig.giftMediaType === 'video' ? (
              <video
                ref={storyVideoRef}
                src={chatConfig.giftMedia}
                autoPlay
                playsInline
                className="story-media"
                onTimeUpdate={() => {
                  const v = storyVideoRef.current;
                  if (v && v.duration) setStoryProgress(v.currentTime / v.duration);
                }}
                onEnded={() => setStoryOpen(false)}
              />
            ) : (
              <img src={chatConfig.giftMedia} alt="Story" className="story-media" />
            )}

            {/* Campo de comentário */}
            <div className="story-comment-bar" onClick={e => e.stopPropagation()}>
              <input
                className="story-comment-input"
                placeholder="Comentar..."
                value={storyComment}
                onChange={e => setStoryComment(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handleStoryComment(); }}
              />
              <button className="story-send-btn" onClick={handleStoryComment} style={{ background: primaryColor }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
