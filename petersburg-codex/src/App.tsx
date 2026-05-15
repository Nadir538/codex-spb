/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useLocation, 
  Navigate 
} from 'react-router-dom';
import { 
  Archive, 
  Map as MapIcon, 
  Search, 
  Settings, 
  Lock, 
  LockOpen, 
  ExternalLink, 
  Landmark, 
  Signal, 
  Wifi, 
  ShieldCheck, 
  AlertTriangle, 
  LocateFixed, 
  Activity, 
  CheckCircle,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Icons Replacement ---
// Since the prompt uses specific Material Symbols, but I'm told to use lucide-react, 
// I've mapped them as closely as possible.

// --- Components ---

function Scanlines() {
  return <div className="fixed inset-0 scanlines z-50 pointer-events-none opacity-40"></div>;
}

function NoiseOverlay() {
  return <div className="fixed inset-0 noise z-50 pointer-events-none"></div>;
}

function AmbientGlow() {
  return <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-surface-tint/5 via-background to-background"></div>;
}

function Header() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeStr = time.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-margin-desktop bg-surface/80 backdrop-blur-xl border-b border-primary/20 shadow-[0_1px_10px_rgba(0,219,233,0.1)] h-16">
      <div className="flex items-center gap-4">
        <Link to="/" className="font-serif text-2xl md:text-3xl text-primary tracking-widest uppercase hover:text-white transition-colors">
          PETERSBURG CODEX
        </Link>
      </div>
      <div className="flex items-center gap-6">
        <div className="font-mono text-[10px] text-on-surface-variant hidden md:block tracking-widest uppercase font-bold">
          SYSTEM: ONLINE // {timeStr} SPB
        </div>
        <div className="flex items-center gap-4 text-on-surface-variant">
          <Signal size={20} className="hover:text-primary transition-colors cursor-pointer" />
          <Wifi size={20} className="hover:text-primary transition-colors cursor-pointer" />
        </div>
      </div>
    </header>
  );
}

function BottomDock() {
  const location = useLocation();
  const activeTab = location.pathname;

  const NavItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => (
    <Link 
      to={to} 
      className={`flex flex-col items-center justify-center transition-all duration-300 group relative ${
        activeTab === to ? 'text-primary' : 'text-on-surface-variant opacity-60 hover:opacity-100 hover:text-primary'
      }`}
    >
      <Icon size={24} className="group-hover:-translate-y-1 active:scale-90 transition-transform" />
      <span className={`font-mono text-[8px] uppercase font-bold absolute -bottom-4 opacity-0 group-hover:opacity-100 transition-opacity tracking-widest ${activeTab === to ? 'opacity-100' : ''}`}>
        {label}
      </span>
      {activeTab === to && (
        <motion.div 
          layoutId="dock-indicator"
          className="absolute -top-1 w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_#00f0ff]"
        />
      )}
    </Link>
  );

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 rounded-full border border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.5)] bg-surface-container-high/60 backdrop-blur-2xl flex items-center px-8 py-4 gap-8 z-50">
      <div className="hidden md:flex flex-col items-center gap-1 group border-r border-white/10 pr-8 mr-2 transition-colors hover:border-primary/30">
        <div className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center bg-surface-container overflow-hidden relative group-hover:border-primary">
          <span className="font-serif text-primary text-xl">S1</span>
        </div>
      </div>
      <div className="flex items-center gap-8">
        <NavItem to="/" icon={Archive} label="Archive" />
        <NavItem to="/route/hermitage" icon={MapIcon} label="Map" />
        <NavItem to="/auth" icon={Lock} label="Security" />
        <NavItem to="/profile" icon={User} label="Profile" />
        <NavItem to="/settings" icon={Settings} label="Settings" />
      </div>
    </nav>
  );
}

function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex-grow flex items-center justify-center relative z-10 pt-20 pb-32 md:px-margin-desktop px-margin-mobile"
    >
      {children}
    </motion.div>
  );
}

// --- Screens ---

function AuthScreen() {
  const [attempts, setAttempts] = useState(3);
  const [success, setSuccess] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const options = [
    "Казанский собор",
    "Смольный собор",
    "Троице-Измайловский собор",
    "Собор Воскресения Христова"
  ];

  const handleSelect = (idx: number) => {
    if (success || attempts === 0) return;
    setSelected(idx);
    if (idx === 0) {
      setSuccess(true);
    } else {
      setAttempts(prev => Math.max(0, prev - 1));
    }
  };

  return (
    <div className="w-full max-w-3xl bg-surface-container-high/60 backdrop-blur-2xl border border-error/20 rounded-xl overflow-hidden shadow-[inset_0_0_30px_rgba(255,77,77,0.2),_0_0_50px_rgba(0,0,0,0.8)]">
      <header className="bg-error-container/30 border-b border-error/30 p-6 flex items-center gap-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-error to-transparent opacity-50"></div>
        <AlertTriangle className="text-error" size={32} />
        <h1 className="font-mono text-xs text-error uppercase tracking-widest text-glitch m-0 font-bold">ТРЕБУЕТСЯ ОБХОД СИСТЕМЫ БЕЗОПАСНОСТИ</h1>
        <div className="ml-auto font-mono text-[10px] text-error/70 flex items-center gap-2">
          <Lock size={14} /> МАКС_УРОВЕНЬ_ШИФРОВАНИЯ
        </div>
      </header>
      
      <div className="p-8 md:p-12 space-y-12 relative">
        <div className="flex justify-between items-start font-mono text-xs text-secondary-fixed-dim border-l-2 border-secondary-fixed-dim pl-4">
          <div>
            <p className="uppercase">ЦЕЛЕВОЙ УЗЕЛ: ЯДРО СЕКТОРА-01</p>
            <p className="opacity-70">Ожидание ключа дешифровки...</p>
          </div>
          <div className="text-right opacity-50">
            <p>ID: #409-B</p>
          </div>
        </div>

        <div className="relative py-8">
          <span className="absolute top-0 left-[-20px] font-serif text-[60px] text-tertiary-fixed/10 leading-none">"</span>
          <h2 className="font-serif text-2xl md:text-3xl text-tertiary-fixed text-center max-w-xl mx-auto leading-relaxed shadow-sm">
            Какое здание Санкт-Петербурга изначально строилось как Исаакиевский собор, но в итоге стало лишь четвертым вариантом проекта Монферрана?
          </h2>
          <span className="absolute bottom-[-10px] right-[-20px] font-serif text-[60px] text-tertiary-fixed/10 leading-none rotate-180">"</span>
        </div>

        <div className="mt-8 space-y-6">
          <label className="block font-mono text-[10px] text-primary/70 mb-4 tracking-widest uppercase font-bold">Выберите вариант ответа</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {options.map((opt, i) => (
              <button 
                key={i}
                onClick={() => handleSelect(i)}
                disabled={success || attempts === 0}
                className={`p-4 border rounded text-left font-mono text-sm transition-all group flex items-center gap-3 relative overflow-hidden ${
                  selected === i 
                    ? (i === 0 ? 'border-primary bg-primary/10' : 'border-error bg-error/10 text-error') 
                    : 'border-primary/30 bg-surface-dim/50 hover:bg-primary/10 hover:border-primary'
                }`}
              >
                <span className="w-6 h-6 border border-primary/50 flex items-center justify-center text-[10px] group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
                {selected === i && i !== 0 && <span className="absolute right-2 font-bold text-[8px]">FAILED</span>}
              </button>
            ))}
          </div>

          <AnimatePresence>
            {success && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="p-6 border border-primary bg-primary/5 rounded space-y-4"
              >
                <div className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase">
                  <CheckCircle size={20} /> УСПЕХ: ДОСТУП РАЗРЕШЕН
                </div>
                <p className="text-sm text-on-surface leading-relaxed">
                  Исаакиевский собор, который мы видим сегодня, является четвёртым по счёту храмом, возведённым на этом месте. Огюст Монферран посвятил строительству 40 лет своей жизни, создав один из величайших архитектурных памятников мира.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between mt-6 font-mono text-[10px] text-on-surface-variant/50 px-1">
            <span>{success ? 'ACCESS GRANTED' : '> ВЫБЕРИТЕ ПРАВИЛЬНЫЙ ВАРИАНТ ДЛЯ ПРОДОЛЖЕНИЯ'}</span>
            <span className="flex items-center gap-1">
              {[...Array(3)].map((_, i) => (
                <div key={i} className={`w-2 h-2 rounded-full ${i < attempts ? 'bg-error animate-pulse' : 'bg-error/20'}`} />
              ))}
              ОСТАЛОСЬ ПОПЫТОК: {attempts}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MainScreen() {
  const chapters = [
    { id: '01', title: 'Эрмитаж', en: 'Hermitage', status: 'DECRYPTED', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqRH4kdTEellWXnA9VO8BbuZBY_zapUXseny3xuwiPesMdWMPxd1h_NJIQVFGhfwpxNX5YplJqmZ9_tevQ1J_H3ebU3kwq4Zj2Y0PFY2NKLPW5PoIhEXgSgfyX1co1hn-ZuDrsvrF8tTDXs9cn_QofcxyDRRbnori3sXuGmG9B0l87mF9fiBChryRfGydl-WHNi4V2zwSinbxLFYfldjEcngbXKw0L5yQ5I1zERnqrB_BQ4J4gQDbBof72w2clkHX9K1UZyTG0yqY' },
    { id: '02', title: 'Дворцовый мост', en: 'Palace Bridge', status: 'LOCKED', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPfX1rFGeQ369mU25ZtKdKD48k2d-LihPHS6c4irrPtz6KnBEfMoqiNfAlGPKEdTLeMbvWNY1yLst-aDmMCr7TNlOY58tfb0FzWeWAAk_Y9uHKf51HWNdU9ckxGK-k_PiagWGf6tl6CfM9s33X7pRmpw6MnQutqYmDCCIN3kbX4sjYJW125fNRXlWUJJAmGH5HsGlJYnPosy0wK_bGHV6UyhrXVq0MXN3m1H0ZAGz6Kp66TTER5LtFj1G4vE-j-jRpsNWlDE5Rr6s' },
    { id: '03', title: 'Спас на Крови', en: 'Savior on Blood', status: 'LOCKED', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2U6qd4FqFk0x23wcnMDr0pgkEihVTfobttxnQeNJTUOuTD-JEpTywWaqg1yINHXTnx91dMRkc4o4XNx7RJC9GAVbBOXpOon8htXeAcfdpQSW8agruBJvpV765ASBvXcOljSLGzBED4Ql-WJyf64twSAsNAjiglTW3oHuOPeoxyULEzuhD4ZWdX07zpTVbDqeZUbzhXruHTw--y9ttI1asKsDO3BjBY6Gvq2-_wiH21loO5V7Nvg4JTm3pYXrFpeymjXGRhKNsSWM' },
    { id: '04', title: 'Медный всадник', en: 'Bronze Horseman', status: 'LOCKED', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbhdlyUGZlb9_golnCKx2CQK14VI0yWZVcpZgc_6IGiWnwyHJDhBNjvYQ2iIuJlvGkjhqEplRRqb5AZiqy_1oO-6TwdLCjGr3_yKF8qRdwseYrGqBuqMtTtltJYzolwea3BmKtKLeXWLsqiRXptIFYJacjEAGu5TyoPEDCpl4uXDJvW_oe34V6bf6GxI-epAMjxioC2d2gLiyy-y49fMmT9qmfUiqyElT7QYpdy3_euAUkR3t-ar9NkWPUHRTMfai5VEz5PNWXYI4' }
  ];

  return (
    <div className="w-full max-w-6xl relative z-10 md:p-12">
      <div className="w-full flex justify-between items-start border-b border-primary/20 pb-4 mb-8">
        <div className="text-left">
          <span className="block font-mono text-[10px] text-primary/70 mb-1 uppercase font-bold tracking-widest font-mono">ARCHIVE ACCESS</span>
          <span className="font-mono text-xs text-secondary-fixed-dim tracking-widest font-bold">[ DECRYPTING FILES... ]</span>
        </div>
        <div className="text-right">
          <span className="block font-mono text-[10px] text-primary/70 mb-1 uppercase font-bold tracking-widest font-mono">NODE</span>
          <span className="font-mono text-xs text-on-surface-variant font-bold uppercase">SECTOR-01</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {chapters.map((ch) => (
          <div key={ch.id} className="relative group cursor-pointer border border-white/10 rounded-xl overflow-hidden flex flex-col h-[300px] p-6 hover:border-primary/50 transition-all duration-300">
            <img src={ch.img} alt={ch.title} className="absolute inset-0 w-full h-full object-cover z-0 opacity-50 mix-blend-luminosity group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40 z-0 pointer-events-none"></div>
            
            <div className="flex justify-between items-start mb-auto relative z-10">
              <span className="font-mono text-[10px] text-primary/70 font-bold uppercase tracking-widest">CH. {ch.id}</span>
              <span className={`font-mono text-[10px] px-2 py-1 rounded border backdrop-blur-md font-bold uppercase ${
                ch.status === 'DECRYPTED' ? 'text-secondary border-secondary/20 bg-secondary/10' : 'text-error border-error/20 bg-error/10'
              }`}>
                {ch.status}
              </span>
            </div>

            <div className="relative z-10 mt-auto">
              <h3 className="font-serif text-2xl text-white mb-2 group-hover:text-primary transition-colors drop-shadow-lg">{ch.title}</h3>
              <p className="font-mono text-[10px] uppercase font-bold text-on-surface-variant tracking-widest">{ch.en}</p>
            </div>

            <div className="absolute top-0 right-0 w-8 h-8 bg-surface-container/60 backdrop-blur-md rounded-bl-xl border-b border-l border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-colors z-10">
              {ch.status === 'DECRYPTED' ? <ExternalLink size={14} className="text-on-surface-variant group-hover:text-primary" /> : <Lock size={14} className="text-on-surface-variant group-hover:text-primary" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfileScreen() {
  return (
    <div className="w-full max-w-4xl relative group">
      <div className="absolute inset-0 z-0 overflow-hidden rounded-xl border border-white/5 shadow-[inset_0_0_50px_rgba(0,0,0,0.8)]">
        <div className="w-full h-full bg-cover bg-center opacity-30 mix-blend-luminosity" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA6fDIFLUBA9ZzbuCo4dRJndNA4JUngcZ3hiRcyyaV9BzuM2l5qw8mmICm2rgIl1XgoLnbK48kNK4LRaYmBQSc8VTUwKu_yIqj-CtkCxPORXp0HzhAKlosCK21DTj5cg7PO7XU51DwEMb6xCbBCgGq1EFgPNPizW_dzj8pTVxCPVbDpiDoDgMh3znjXJtbWNEN3whajsjiqx8I6DAMSswhPRXqef-_6vAkw6OiUeTXjE94iTNulC-QcZmc_3o7uAvQMQs2k5xCRAQM')" }}></div>
        <div className="absolute inset-0 bg-surface-container-high/40 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 p-8 md:p-12 border border-white/10 rounded-xl bg-surface-container/20 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex flex-col items-center text-center">
        <div className="w-full flex justify-between items-start border-b border-primary/20 pb-4 mb-8">
          <div className="text-left">
            <span className="block font-mono text-[10px] text-primary/70 mb-1 uppercase font-bold tracking-widest">ПРОЦЕДУРА</span>
            <span className="font-mono text-xs text-secondary-fixed-dim tracking-widest font-bold">[ РЕГИСТРАЦИЯ НОВОГО УЗЛА ]</span>
          </div>
          <div className="text-right">
            <span className="block font-mono text-[10px] text-primary/70 mb-1 uppercase font-bold tracking-widest">ПРОТОКОЛ</span>
            <span className="font-mono text-xs text-on-surface-variant font-bold uppercase">IMPERIAL-SEC</span>
          </div>
        </div>

        <h2 className="font-serif text-2xl text-primary mb-8 tracking-widest uppercase">Создание Личного Дела</h2>

        <form className="w-full space-y-6 mb-8 max-w-md">
          <div className="text-left font-mono">
            <label className="block text-[10px] text-primary/60 mb-2 ml-1 uppercase font-bold tracking-widest">КОДОВОЕ ИМЯ</label>
            <input className="w-full bg-black/40 border border-primary/30 rounded px-4 py-3 text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none font-mono text-xs transition-all" placeholder="Введите идентификатор..." type="text"/>
          </div>
          <div className="text-left font-mono">
            <label className="block text-[10px] text-primary/60 mb-2 ml-1 uppercase font-bold tracking-widest">КЛЮЧ ДОСТУПА</label>
            <input className="w-full bg-black/40 border border-primary/30 rounded px-4 py-3 text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none font-mono text-xs transition-all" placeholder="••••••••" type="password"/>
          </div>
        </form>

        <button className="w-full max-w-md relative px-8 py-4 overflow-hidden border border-primary text-primary font-mono text-[10px] font-bold tracking-[0.3em] hover:bg-primary/10 transition-colors duration-300 group shadow-[0_0_15px_rgba(0,240,255,0.2)] uppercase">
          <span className="relative z-10 flex justify-center items-center gap-3">
            СОЗДАТЬ ПРОФИЛЬ
            <ShieldCheck size={16} />
          </span>
          <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-primary/30 to-transparent group-hover:left-[100%] transition-all duration-1000 ease-in-out z-0"></div>
        </button>

        <div className="mt-6">
          <a className="font-mono text-xs text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center gap-2" href="#">
            УЖЕ ЕСТЬ ДОСТУП?
            <span className="text-primary underline decoration-primary/30 hover:decoration-primary uppercase">ВОЙТИ</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function RouteScreen() {
  return (
    <div className="w-full max-w-4xl mx-auto py-12">
      <div className="mb-12 border-b border-primary/20 pb-4">
        <h1 className="font-serif text-4xl md:text-5xl text-primary mb-2 uppercase">SECTOR_HERMITAGE</h1>
        <p className="font-mono text-xs text-on-surface-variant tracking-widest uppercase font-bold">// INTERNAL_ROUTE_ACTIVE // DECRYPTION_IN_PROGRESS</p>
      </div>

      <div className="relative w-full max-w-3xl mx-auto pl-8 md:pl-16">
        <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10 ml-[15px] md:ml-[31px]"></div>
        
        <div className="flex flex-col gap-16 relative">
          {/* Node 1 */}
          <div className="relative group">
            <div className="absolute -left-8 md:-left-16 top-0 w-8 h-8 rounded-full bg-secondary/20 border border-secondary flex items-center justify-center z-10 shadow-[0_0_15px_rgba(255,211,147,0.4)]">
              <LockOpen size={14} className="text-secondary" />
            </div>
            <div className="bg-surface/60 backdrop-blur-md rounded-lg p-6 border border-white/10 relative overflow-hidden transition-all duration-300 hover:bg-surface-variant/80 shadow-[inset_0_0_10px_rgba(255,255,255,0.05)]">
              <div className="absolute top-0 right-0 p-2 bg-secondary/10 text-secondary font-mono text-[8px] border-b border-l border-secondary/20 rounded-bl-lg font-bold uppercase tracking-widest">
                STATUS: CLEARED
              </div>
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-full md:w-32 h-24 bg-surface-dim border border-white/10 rounded overflow-hidden flex-shrink-0 relative">
                  <div className="absolute inset-0 bg-secondary/10 mix-blend-overlay z-10"></div>
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWbg7kslYKl1gaJ5QvSKbtJJbNvZCJes5kaYS4UMtFq10Myt3BR3dE8irCCUA4e0IPNid0b572g3sSyjEPFoMS_vVXu2T9Mu85ZUB0rP1jHDYdXNNYIgBPUG2wZh0vYT1_G9Z567Uvyy4rFo5yhNRY9gzyl-UvFpsXrWUgTEnrO0PwrYfR22_ql1QbLWagF2IRZAVB7E2gF6RJgiQrwx5sxD1p3RjYDpp6rnxpDGxPI6HpB6mpTwtL4dJdV3w-j23SO63qHSfAoVE" alt="Jordan Staircase" className="w-full h-full object-cover grayscale contrast-125" />
                </div>
                <div className="flex-grow">
                  <div className="font-mono text-[10px] text-on-surface-variant mb-1 uppercase font-bold tracking-widest">COORD: 59.9404° N, 30.3138° E</div>
                  <h3 className="font-serif text-xl text-on-surface mb-2">Jordan Staircase</h3>
                  <p className="text-xs text-on-surface-variant/80 mb-4 font-mono leading-relaxed uppercase">Initial entry point. Neoclassical architecture confirmed. Data integrity high.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Node 2 - Active */}
          <div className="relative group">
            <div className="absolute -left-8 md:-left-16 top-0 w-8 h-8 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center z-10 shadow-[0_0_20px_rgba(0,219,233,0.6)]">
              <LocateFixed size={14} className="text-primary animate-pulse" />
            </div>
            <div className="bg-surface-container/90 backdrop-blur-xl rounded-lg p-6 border border-primary/50 relative overflow-hidden shadow-[inset_0_0_30px_rgba(0,219,233,0.1)]">
              <div className="absolute top-0 right-0 p-2 bg-primary/10 text-primary font-mono text-[8px] border-b border-l border-primary/30 rounded-bl-lg flex items-center gap-2 font-bold uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                ACTIVE NODE
              </div>
              <div className="flex flex-col md:flex-row gap-6 items-start mt-4">
                <div className="w-full md:w-36 h-28 bg-surface-dim border border-primary/30 rounded overflow-hidden flex-shrink-0 relative">
                  <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10"></div>
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3zA3l0V4-6t9LvqUuayk7-iQy8y8X3jlF_Lk62FXixhu0W6Xym8cO9Q8Oc5e5qy9_2I2HFb_0wRQNhX8LbmphyDQocwsRanXKnrNUDqYp8TCTfJR0UWET0jV7uAjsN72hi_vrwUxVw9xA8i5XY_V6MdIfSMrxlwHXveqxLI6VP8Uljloz-0zEFDPyMMaMpliJsZ79_FFYU6cqbAfF0gOBhwLIN6UxyoKrUwZ3zC8yiPKf-YLyhTJ2QqDmQXgoOM4SiZ9AshFs6uo" alt="Armorial Hall" className="w-full h-full object-cover grayscale contrast-125" />
                </div>
                <div className="flex-grow">
                  <div className="font-mono text-[10px] text-primary mb-1 flex items-center gap-2 uppercase font-bold tracking-widest">
                    <Activity size={14} /> COORD: 59.9408° N, 30.3145° E
                  </div>
                  <h3 className="font-serif text-xl text-primary mb-2">Armorial Hall</h3>
                  <p className="text-xs text-on-surface-variant mb-4 font-mono leading-relaxed uppercase">Establishing secure connection. Analyzing heraldic crests for cryptographic keys.</p>
                  <div className="mt-4 border-t border-primary/20 pt-4 font-mono">
                    <div className="text-[10px] text-on-surface-variant mb-2 uppercase font-bold tracking-widest">DECRYPTION PROGRESS:</div>
                    <div className="flex gap-1 mb-2">
                      <div className="h-1 flex-1 bg-primary/80 rounded-sm"></div>
                      <div className="h-1 flex-1 bg-primary/80 rounded-sm"></div>
                      <div className="h-1 flex-1 bg-primary/40 rounded-sm"></div>
                      <div className="h-1 flex-1 bg-surface-container rounded-sm"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsScreen() {
  const configs = [
    { label: "SCANLINES_OVERLAY", value: true },
    { label: "NOISE_TEXTURE", value: true },
    { label: "AMBIENT_BLUR", value: "24px" },
    { label: "ENCRYPTION_STRENGTH", value: "AES-256" },
    { label: "PROTOCOL_VER", value: "1.0.4" }
  ];

  return (
    <div className="w-full max-w-2xl bg-surface-container-high/60 backdrop-blur-2xl border border-white/10 rounded-xl p-8 font-mono shadow-[0_0_40px_rgba(0,0,0,0.5)]">
      <div className="border-b border-primary/20 pb-4 mb-8 flex justify-between items-center uppercase">
        <h2 className="text-lg text-primary uppercase tracking-[0.2em] font-bold">SYSTEM_CONFIG</h2>
        <span className="text-[10px] text-on-surface-variant opacity-50 font-bold tracking-widest font-mono">NODE_ID: CODEX_SYS_ALPHA</span>
      </div>

      <div className="space-y-6">
        {configs.map((cfg, i) => (
          <div key={i} className="flex justify-between items-center group cursor-pointer hover:bg-white/5 p-3 rounded transition-colors border border-transparent hover:border-primary/10">
            <span className="text-xs text-on-surface-variant tracking-widest group-hover:text-primary transition-colors font-bold uppercase">
              {cfg.label}
            </span>
            <span className="text-xs font-bold text-secondary uppercase tracking-widest">
              {typeof cfg.value === 'boolean' ? (cfg.value ? '[ ENABLED ]' : '[ DISABLED ]') : cfg.value}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-12 pt-8 border-t border-white/5 space-y-4">
        <div className="text-[10px] text-error font-bold tracking-widest uppercase">CRITICAL_ACTIONS:</div>
        <button className="w-full text-left p-4 border border-error/30 text-error hover:bg-error/10 transition-colors uppercase text-xs tracking-widest font-bold group flex justify-between items-center">
          PURGE_ALL_DATA
          <AlertTriangle size={14} className="group-hover:animate-pulse" />
        </button>
      </div>
    </div>
  );
}

const Footer = () => (
  <footer className="fixed bottom-0 left-0 w-full z-40 flex justify-between items-center px-margin-mobile md:px-margin-desktop border-t border-primary/20 bg-surface-container-lowest/90 backdrop-blur-md h-12">
    <div className="font-mono text-[8px] md:text-[10px] uppercase font-bold text-on-surface-variant tracking-widest">
      CODEX V1.0 // ALL RIGHTS RESERVED
    </div>
    <div className="flex gap-6 font-mono text-[8px] md:text-[10px] font-bold uppercase tracking-widest">
      <a className="text-on-surface-variant hover:text-secondary-fixed-dim underline transition-colors cursor-pointer" href="#">LOGS</a>
      <a className="text-on-surface-variant hover:text-secondary-fixed-dim underline transition-colors cursor-pointer hidden sm:block" href="#">ENCRYPT</a>
      <a className="text-on-surface-variant hover:text-secondary-fixed-dim underline transition-colors cursor-pointer hidden md:block" href="#">PROTO-X</a>
    </div>
  </footer>
);

export default function App() {
  return (
    <Router>
      <AmbientGlow />
      <Scanlines />
      <NoiseOverlay />
      <Header />
      
      <main className="min-h-screen flex flex-col relative z-20">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<PageLayout><MainScreen /></PageLayout>} />
            <Route path="/auth" element={<PageLayout><AuthScreen /></PageLayout>} />
            <Route path="/profile" element={<PageLayout><ProfileScreen /></PageLayout>} />
            <Route path="/route/hermitage" element={<PageLayout><RouteScreen /></PageLayout>} />
            <Route path="/settings" element={<PageLayout><SettingsScreen /></PageLayout>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>

      <BottomDock />
      <Footer />
    </Router>
  );
}
