'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Play, Ticket, ChevronDown, ExternalLink, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import castData from '../data/castData';
import newsData from '../data/newsData';
import songsList from '../data/songsData';
import trailersList from '../data/trailersData';
import reelsList from '../data/reelsData';

function AnimatedStat({ value, label, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const { theme } = useTheme();
  const isLight = theme === 'light';

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let startTimer = null;
          const step = (timestamp) => {
            if (!startTimer) startTimer = timestamp;
            const progress = Math.min((timestamp - startTimer) / duration, 1);
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easeOutProgress * value));
            if (progress < 1) window.requestAnimationFrame(step);
            else setCount(value);
          };
          window.requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <div ref={ref} className={`rounded-xl sm:rounded-2xl border ${isLight ? 'border-[#7A4A10]/20' : 'border-[#FF9D00]/40'} p-6 sm:p-8 flex flex-col items-center justify-center backdrop-blur-sm ${isLight ? 'bg-black/[0.03]' : 'bg-white/[0.02]'} group hover:bg-[#FF9D00]/5 transition-colors`}>
      <span className={`font-mont font-black text-4xl sm:text-5xl lg:text-6xl tabular-nums ${isLight ? 'text-[#2A1505]' : 'text-white'} leading-none mb-3 group-hover:scale-110 transition-transform duration-500 flex items-baseline`} style={{ textShadow: isLight ? 'none' : '0 0 25px rgba(255,157,0,0.35)' }}>
        {count}{suffix}
      </span>
      <span className={`font-inter text-[9px] sm:text-[10px] font-black tracking-[0.2em] uppercase ${isLight ? 'text-[#7A4A10]' : 'text-[#FF9D00]'} opacity-70`}>{label}</span>
    </div>
  );
}

export default function Home() {
  const [activeTrailerAccordion, setActiveTrailerAccordion] = useState(null);
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const { t } = useLanguage();

  const titleImages = [
    '/images/title card in all langueges/English Title.png',
    '/images/title card in all langueges/Telugu Title.png',
    '/images/title card in all langueges/Hindi Title.png',
    '/images/title card in all langueges/Tamil Title.png',
    '/images/title card in all langueges/Kannada Title.png',
    '/images/title card in all langueges/Malayalam Title.png',
  ];
  const [titleIdx, setTitleIdx] = useState(0);

  const sliderRef = useRef(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftPos, setScrollLeftPos] = useState(0);
  const [activeCastIdx, setActiveCastIdx] = useState(0);

  const handleCastScroll = () => {
    if (sliderRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
      if (scrollWidth <= clientWidth) return;
      const progress = scrollLeft / (scrollWidth - clientWidth);
      const index = Math.round(progress * 4);
      setActiveCastIdx(Math.max(0, Math.min(4, index)));
    }
  };

  const handleMouseDown = (e) => {
    setIsDown(true);
    if (sliderRef.current) {
      sliderRef.current.classList.remove('snap-mandatory');
      setStartX(e.pageX - sliderRef.current.offsetLeft);
      setScrollLeftPos(sliderRef.current.scrollLeft);
    }
  };
  const handleMouseLeave = () => { setIsDown(false); if (sliderRef.current) sliderRef.current.classList.add('snap-mandatory'); };
  const handleMouseUp = () => { setIsDown(false); if (sliderRef.current) sliderRef.current.classList.add('snap-mandatory'); };
  const handleMouseMove = (e) => {
    if (!isDown) return;
    e.preventDefault();
    if (sliderRef.current) {
      const x = e.pageX - sliderRef.current.offsetLeft;
      const walk = (x - startX) * 2;
      sliderRef.current.scrollLeft = scrollLeftPos - walk;
    }
  };

  useEffect(() => {
    const interval = setInterval(() => setTitleIdx(prev => (prev + 1) % titleImages.length), 2000);
    return () => clearInterval(interval);
  }, []);

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  useEffect(() => {
    const target = new Date('2026-04-30T00:00:00+05:30').getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = target - now;
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / 86400000),
          hours: Math.floor((diff % 86400000) / 3600000),
          mins: Math.floor((diff % 3600000) / 60000),
          secs: Math.floor((diff % 60000) / 1000)
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeLabels = { days: t('time.days'), hours: t('time.hours'), mins: t('time.mins'), secs: t('time.secs') };
  const filterCategories = [
    { key: 'All', label: t('filter.all') },
    { key: 'Trailers', label: t('filter.trailers') },
    { key: 'Songs', label: t('filter.songs') },
    { key: 'Reels', label: t('filter.reels') },
  ];

  const themeClasses = {
    bgApp: 'hero-bg',
    cardBg: 'hero-glass-card',
    cardHover: isLight ? 'hover:bg-black/5' : 'hover:bg-white/5',
    border: isLight ? 'border-[#7A4A10]/20' : 'border-[#FF9D00]/20',
    textMuted: isLight ? 'text-[#8B6040]' : 'text-zinc-400',
    btnPrimary: 'hero-btn-primary',
    btnSecondary: 'hero-btn-secondary',
    goldText: 'hero-text-gradient'
  };

  // JSON-LD Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Movie',
    name: 'Peddi',
    alternateName: ['పెడ్డి', 'पेड्डी'],
    description: 'Peddi is an official Telugu action-drama movie releasing on 30 April 2026. Ram Charan stars as Peddi Pehelwan, directed by Buchi Babu Sana with music by A.R. Rahman.',
    datePublished: '2026-04-30',
    inLanguage: ['te', 'hi', 'ta', 'kn', 'ml'],
    genre: ['Action', 'Drama', 'Sports'],
    image: 'https://peddimovie.vercel.app/og-poster.jpg',
    url: 'https://peddimovie.vercel.app',
    director: { '@type': 'Person', name: 'Buchi Babu Sana' },
    musicBy: { '@type': 'Person', name: 'A.R. Rahman' },
    actor: [
      { '@type': 'Person', name: 'Ram Charan' },
      { '@type': 'Person', name: 'Janhvi Kapoor' },
      { '@type': 'Person', name: 'Shiva Rajkumar' },
    ],
    productionCompany: { '@type': 'Organization', name: 'Vriddhi Cinemas' },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="sr-only">Peddi Telugu Movie — Official Website</h1>

      <div className={`min-h-screen font-inter transition-colors duration-500 flex flex-col ${themeClasses.bgApp} selection:bg-p-amber/30`}>

        {/* Hero Section */}
        <section className="relative min-h-[100dvh] flex flex-col justify-center items-center text-center px-4 overflow-hidden">
          {/* Video Background */}
          <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
            <video
              autoPlay
              muted
              loop
              playsInline
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full w-auto h-auto object-cover transition-opacity duration-1000 scale-110 ${isLight ? 'opacity-20' : 'opacity-40'}`}
            >
              <source src="/videos/hero-bg.mp4" type="video/mp4" />
            </video>
            {/* Overlay to ensure readability */}
            <div className={`absolute inset-0 ${isLight ? 'bg-white/20' : 'bg-black/40'}`} />
            {/* Cinematic Fades */}
            <div className={`absolute inset-x-0 top-0 h-64 bg-gradient-to-b ${isLight ? 'from-white' : 'from-[#0A0A0A]'} to-transparent z-10`} />
            <div className={`absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t ${isLight ? 'from-white' : 'from-[#0A0A0A]'} to-transparent z-10`} />
          </div>

          <div className="z-10 flex flex-col items-center w-full max-w-4xl mx-auto pt-32 md:pt-40 pb-10">
            <div className={`font-mont font-normal text-sm sm:text-base tracking-[0.4em] uppercase mb-4 sm:mb-6 text-center ${isLight ? 'text-[#7A4A10]' : 'text-[#FF9D00]'} drop-shadow-[0_0_6px_rgba(255,157,0,0.7)] leading-relaxed -translate-y-4`}>
              {t('home.megaPowerStar')} <br /> {t('home.ramCharan')}
            </div>

            <div className="relative w-full max-w-[80vw] sm:max-w-[60vw] md:max-w-[500px] h-32 sm:h-40 md:h-48 overflow-hidden mb-4 sm:mb-6 flex justify-center items-center">
              {titleImages.map((src, idx) => {
                let transformClass = 'translate-y-[100%] opacity-0';
                if (idx === titleIdx) transformClass = 'translate-y-0 opacity-100 z-10';
                else if (idx === (titleIdx - 1 + titleImages.length) % titleImages.length) transformClass = '-translate-y-[100%] opacity-0';
                return (
                  <img key={src} src={src} alt="Peddi movie official logo" className={`absolute inset-0 w-full h-full object-contain transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${transformClass} drop-shadow-[0_0_15px_rgba(255,157,0,0.4)]`} />
                );
              })}
            </div>

            <h2 className={`font-mont font-semibold text-sm sm:text-lg md:text-xl tracking-[0.4em] uppercase mb-6 sm:mb-8 ${isLight ? 'text-[#2A1505]' : 'text-white'} drop-shadow-md`}>
              {t('home.theRageBegins')}
            </h2>

            <div className="mb-6 sm:mb-8 flex flex-col items-center">
              <span className="mb-3 sm:mb-4 bg-gradient-to-r from-[#FFB733] to-[#FF9D00] text-white font-inter font-black text-[9px] sm:text-[10px] tracking-widest px-5 py-2 rounded-full uppercase shadow-[0_0_15px_rgba(255,157,0,0.4)]">
                {t('home.worldwideRelease')}
              </span>
              <h2 className="font-mont font-black text-4xl sm:text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-[#FFB733] to-[#FF9D00] uppercase tracking-tight drop-shadow-[0_0_15px_rgba(255,157,0,0.4)] transition-all">
                APRIL 30, 2026
              </h2>
            </div>

            {/* Countdown */}
            <div className="mb-6 sm:mb-8 flex justify-center items-center gap-1.5 sm:gap-5 w-full max-w-2xl px-2">
              {Object.entries(timeLeft).map(([unit, value], idx, arr) => (
                <React.Fragment key={unit}>
                  <div className="flex flex-col items-center">
                    <div className={`rounded-lg sm:rounded-2xl border ${isLight ? 'border-[#7A4A10]/30' : 'border-[#FF9D00]/40'} px-2 sm:px-5 py-2 sm:py-4 min-w-[44px] sm:min-w-[72px] flex items-center justify-center backdrop-blur-sm ${isLight ? 'bg-black/[0.04]' : 'bg-white/[0.02]'}`}>
                      <span className={`font-mont font-black text-2xl sm:text-5xl md:text-6xl tabular-nums ${isLight ? 'text-[#2A1505]' : 'text-white'} leading-none`} style={{ textShadow: isLight ? 'none' : '0 0 25px rgba(255,157,0,0.35)' }}>
                        {value.toString().padStart(2, '0')}
                      </span>
                    </div>
                    <span className={`font-inter text-[8px] sm:text-[10px] font-black tracking-[0.2em] uppercase mt-2 sm:mt-3 ${isLight ? 'text-[#7A4A10]' : 'text-[#FF9D00]'} opacity-60`}>{timeLabels[unit]}</span>
                  </div>
                  {idx < arr.length - 1 && (
                    <div className="flex flex-col gap-1 sm:gap-1.5 mb-4 sm:mb-6">
                      <div className={`w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full ${isLight ? 'bg-[#7A4A10]' : 'bg-[#FF9D00]'} opacity-40`} />
                      <div className={`w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full ${isLight ? 'bg-[#7A4A10]' : 'bg-[#FF9D00]'} opacity-40`} />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md">
              <Link href="/tickets" className={`w-full sm:w-[200px] h-14 rounded-full flex items-center justify-center gap-2 font-inter tracking-[0.2em] text-xs font-black transition-all duration-300 ${themeClasses.btnPrimary}`}>
                <Ticket size={16} /> {t('home.bookTickets')}
              </Link>
              <Link href="/updates" className="w-full sm:w-[200px] h-14 rounded-full flex items-center justify-center gap-2 font-inter tracking-[0.2em] text-xs font-black transition-all duration-300 hero-btn-secondary">
                <Play size={16} fill="currentColor" /> {t('home.watchTrailer')}
              </Link>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <ChevronDown size={24} className={themeClasses.textMuted} />
          </div>
        </section>

        {/* Overview */}
        <section className="py-12 sm:py-16 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className={`font-mont font-black uppercase tracking-[0.1em] text-3xl sm:text-4xl mb-6 ${themeClasses.goldText}`}>{t('home.overview')}</h2>
            <p className={`font-inter text-base sm:text-lg md:text-xl leading-relaxed font-light ${themeClasses.textMuted}`} style={{ whiteSpace: 'pre-line' }}>
              {t('home.overviewText')}
            </p>
          </div>
        </section>

        {/* Latest Updates */}
        <section className={`py-12 sm:py-20 px-6 ${themeClasses.bgApp}`}>
          <div className="max-w-6xl mx-auto">
            <div className="mb-10 sm:mb-12">
              <h2 className={`font-mont font-black uppercase tracking-[0.1em] text-3xl sm:text-4xl text-center mb-8 sm:mb-10 ${themeClasses.goldText}`}>{t('home.latestUpdates')}</h2>
              
              {/* News Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-12">
                {newsData.slice(0, 4).map((n) => (
                  <div key={n.id} className={`group rounded-[2rem] overflow-hidden ${themeClasses.cardBg} border ${themeClasses.border} transition-transform duration-500 hover:-translate-y-2 flex flex-col shadow-lg`}>
                    <div className="aspect-[16/9] w-full overflow-hidden relative">
                      <img src={n.image} alt="Peddi movie official still 2026" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:grayscale-0 grayscale-[20%]" />
                      <div className="absolute inset-0 bg-gradient-to-t from-p-black via-transparent to-transparent opacity-80" />
                    </div>
                    <div className="p-8 flex flex-col flex-grow relative z-10">
                      <span className={`text-[10px] font-inter font-bold tracking-widest uppercase ${themeClasses.textMuted} mb-2 block`}>{t(`news.${n.id}.date`)} • {t(`news.${n.id}.category`)}</span>
                      <h3 className={`font-mont font-bold text-xl sm:text-2xl mb-4 leading-snug uppercase ${isLight ? 'text-[#2A1505]' : 'text-white'}`}>{t(`news.${n.id}.title`)}</h3>
                      <p className={`text-sm sm:text-base font-inter ${themeClasses.textMuted} leading-relaxed flex-grow`}>{t(`news.${n.id}.excerpt`)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center mb-20">
                <Link href="/updates" className="inline-block px-10 py-4 rounded-full font-inter tracking-[0.2em] text-xs sm:text-sm font-black transition-all duration-300 hero-btn-secondary">
                  {t('home.viewAllUpdates')}
                </Link>
              </div>

              {/* Trailers Section */}
              <div className="mb-20">
                <h3 className={`font-mont font-bold uppercase tracking-[0.2em] text-xl sm:text-2xl text-center mb-8 ${isLight ? 'text-[#7A4A10]' : 'text-white'}`}>{t('filter.trailers')}</h3>
                <div className="flex flex-col gap-4 max-w-3xl mx-auto w-full">
                  {trailersList.map(item => (
                    <div key={item.id} className="flex flex-col w-full">
                      {activeTrailerAccordion === item.id ? (
                        <div className={`py-8 md:py-12 text-center flex flex-col items-center border ${isLight ? 'border-[#7A4A10]/20 bg-black/[0.02]' : 'border-[#FF9D00]/20 bg-white/[0.02]'} rounded-2xl w-full relative`}>
                          <button onClick={() => setActiveTrailerAccordion(null)} className={`absolute top-3 right-3 p-2 rounded-full z-10 transition-colors ${isLight ? 'text-[#7A4A10] hover:bg-[#7A4A10]/10' : 'text-[#FF9D00] hover:bg-[#FF9D00]/10'}`}>
                            <X size={20} />
                          </button>
                          <h2 className={`font-mont font-black text-2xl sm:text-3xl uppercase tracking-widest ${isLight ? 'text-[#2A1505]' : 'text-white'} mb-2 px-10`}>{item.id === 'first-shot' ? t('updates.trailers.firstShot') : item.id === 'glimpse' ? t('updates.trailers.glimpse') : t('updates.trailers.trailer')}</h2>
                          <p className={`font-inter text-[9px] font-semibold tracking-widest uppercase ${themeClasses.textMuted} mb-6`}>{t('updates.trailers.selectLanguage')}</p>
                          {item.comingSoon ? (
                            <div className="py-4">
                              <p className={`font-inter text-xs font-semibold ${themeClasses.textMuted} animate-pulse`}><span className={isLight ? 'text-[#7A4A10]' : 'text-[#FF9D00]'}>•</span> {t('updates.trailers.comingSoon')}</p>
                            </div>
                          ) : (
                            <div className="flex flex-col gap-2 w-full max-w-md px-4 mx-auto">
                              {item.links.map(link => (
                                <a key={link.lang} href={link.url} target="_blank" rel="noopener noreferrer"
                                  className={`group flex items-center justify-between rounded-xl px-5 py-3 transition-all duration-300 border ${isLight ? 'border-[#7A4A10]/20 hover:border-[#7A4A10]/60 bg-white/40' : 'border-[#FF9D00]/20 hover:border-[#FF9D00]/60 bg-white/[0.02]'}`}>
                                  <span className={`font-inter font-bold tracking-[0.1em] text-xs uppercase ${isLight ? 'text-[#2A1505]' : 'text-white/90 group-hover:text-white'}`}>{link.lang}</span>
                                  <ExternalLink size={14} className={`${isLight ? 'text-[#7A4A10]' : 'text-[#FF9D00]'} opacity-70 group-hover:opacity-100 transition-opacity`} />
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <button onClick={() => setActiveTrailerAccordion(item.id)}
                          className={`flex items-center justify-between rounded-xl px-6 py-5 transition-all duration-300 border ${isLight ? 'border-[#7A4A10]/20 hover:border-[#7A4A10]/50 bg-black/[0.02]' : 'border-[#FF9D00]/20 hover:border-[#FF9D00]/50 bg-white/[0.02] shadow-sm'}`}>
                          <span className={`font-mont font-bold tracking-wide text-base ${isLight ? 'text-[#2A1505]' : 'text-white/90'}`}>{item.id === 'first-shot' ? t('updates.trailers.firstShot') : item.id === 'glimpse' ? t('updates.trailers.glimpse') : t('updates.trailers.trailer')}</span>
                          <Play size={18} className={isLight ? 'text-[#7A4A10]' : 'text-[#FF9D00]'} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Songs Section */}
              <div className="mb-20">
                <h3 className={`font-mont font-bold uppercase tracking-[0.2em] text-xl sm:text-2xl text-center mb-8 ${isLight ? 'text-[#7A4A10]' : 'text-white'}`}>{t('filter.songs')}</h3>
                <div className="flex flex-col gap-6 max-w-4xl mx-auto">
                  {songsList.map(song => (
                    <div key={song.id} className={`rounded-2xl p-6 md:p-8 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#FF9D00]/10 transition-all duration-300 text-center border flex flex-col items-center justify-center ${isLight ? 'border-[#7A4A10]/20 bg-black/[0.02]' : 'border-[#FF9D00]/20 bg-white/[0.02]'}`}>
                      <h3 className={`font-mont font-black text-2xl sm:text-3xl uppercase tracking-[0.1em] ${isLight ? 'text-[#7A4A10]' : 'text-[#FF9D00]'}`}>{song.id === 1 ? t('updates.songs.chikiri') : t('updates.songs.rairai')}</h3>
                      <p className={`font-inter text-[10px] mt-1 font-black tracking-widest uppercase ${themeClasses.textMuted}`}>{song.id === 1 ? t('updates.songs.firstSingle') : t('updates.songs.secondSingle')}</p>
                      <div className="flex gap-2 justify-center flex-wrap mt-6">
                        {song.links.map(link => (
                          <a key={link.lang} href={link.url} target="_blank" rel="noopener noreferrer"
                            className={`font-inter font-black text-[9px] sm:text-[10px] px-4 py-2 rounded-full transition-all uppercase tracking-widest border ${isLight ? 'border-[#7A4A10]/30 text-[#5A3010] hover:bg-[#7A4A10] hover:text-white' : 'border-[#FF9D00]/40 text-[#FF9D00] hover:bg-[#FF9D00] hover:text-black bg-white/[0.02]'}`}>
                            {link.lang}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reels Section */}
              <div>
                <h3 className={`font-mont font-bold uppercase tracking-[0.2em] text-xl sm:text-2xl text-center mb-8 ${isLight ? 'text-[#7A4A10]' : 'text-white'}`}>{t('filter.reels')}</h3>
                <div className="max-w-5xl mx-auto">
                  <p className={`text-center font-inter text-[10px] tracking-widest uppercase mb-8 ${themeClasses.textMuted}`}>{t('updates.reels.official')}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                    {reelsList.map(reel => (
                      <a key={reel.id} href={reel.url} target="_blank" rel="noopener noreferrer"
                        className={`group relative block rounded-2xl overflow-hidden aspect-[9/16] border ${themeClasses.border} hover:border-p-amber transition-all duration-300 hover:-translate-y-1 shadow-md bg-black`}>
                        <img src={`https://www.instagram.com/p/${reel.shortcode}/media/?size=l`} alt={`Peddi movie Instagram reel ${reel.id}`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:brightness-75" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-10 h-10 rounded-full flex items-center justify-center border-2 border-[#FF9D00]/80 bg-black/50 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[#FF9D00]/20 group-hover:border-[#FF9D00]">
                            <Play size={18} className="text-[#FF9D00] ml-1" fill="#FF9D00" />
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cast */}
        <section className={`py-16 sm:py-20 px-6 ${themeClasses.cardBg}`}>
          <div className="max-w-7xl mx-auto">
            <h2 className={`font-mont font-black uppercase tracking-[0.1em] text-3xl sm:text-4xl text-center mb-10 sm:mb-12 ${themeClasses.goldText}`}>{t('home.theCast')}</h2>

            <div
              ref={sliderRef}
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeave}
              onMouseUp={handleMouseUp}
              onMouseMove={handleMouseMove}
              onScroll={handleCastScroll}
              className={`flex gap-4 sm:gap-6 overflow-x-auto pb-12 snap-x snap-mandatory scrollbar-hide -mx-6 px-6 sm:mx-0 sm:px-0 scroll-smooth ${isDown ? 'cursor-grabbing' : 'cursor-grab'}`}
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              <style>{`.scrollbar-hide::-webkit-scrollbar { display: none; }`}</style>

              {castData.slice(0, 5).map((member) => (
                <div key={member.id} className="min-w-[75vw] sm:min-w-[280px] md:min-w-[320px] snap-center group cursor-pointer">
                  <div className={`relative overflow-hidden rounded-[2rem] aspect-[3/4] mb-6 ${!isLight ? 'bg-zinc-900 border border-white/5' : 'bg-gray-100 border border-black/5'} shadow-xl`}>
                    <img src={member.image} onError={e => e.target.src = member.fallback} alt={`${member.actor} in Peddi Telugu movie`} className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 filter group-hover:brightness-110 grayscale-[30%] group-hover:grayscale-0" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-95 transition-opacity duration-500 flex flex-col justify-end p-6 md:p-8">
                      <p className="keep-white text-white/90 font-inter text-xs md:text-sm font-medium leading-relaxed transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 line-clamp-4">
                        {t(`cast.${member.id}.desc`)}
                      </p>
                    </div>
                  </div>
                  <div className="text-center px-4">
                    <h3 className={`font-mont font-bold text-lg md:text-xl mb-1 uppercase tracking-wide ${isLight ? 'text-[#2A1505]' : 'text-white'}`}>{t(`cast.${member.id}.actor`)}</h3>
                    <p className="text-xs sm:text-sm font-inter font-semibold tracking-[0.2em] uppercase text-p-amber">{t('cast.as')} {t(`cast.${member.id}.character`)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center items-center gap-2 mt-2 mb-8 pointer-events-none">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div key={idx} className={`h-1.5 rounded-full transition-all duration-500 ease-out ${activeCastIdx === idx ? 'w-6 bg-[#FF9D00] shadow-[0_0_8px_rgba(255,157,0,0.4)]' : 'w-1.5 bg-white/20'}`} />
              ))}
            </div>

            <div className="text-center">
              <Link href="/cast-crew" className="inline-block px-10 py-4 rounded-full font-inter tracking-[0.2em] text-xs sm:text-sm font-black transition-all duration-300 hero-btn-secondary">
                {t('home.viewFullCast')}
              </Link>
            </div>
          </div>
        </section>

        {/* Records */}
        <section className={`py-16 sm:py-20 px-6 text-center ${themeClasses.bgApp} border-t ${themeClasses.border}`}>
          <div className="max-w-5xl mx-auto">
            <h2 className={`font-mont font-black uppercase tracking-[0.1em] text-3xl sm:text-4xl mb-10 sm:mb-12 ${themeClasses.goldText}`}>{t('home.recordsImpact')}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-12">
              <AnimatedStat value={46} suffix="M" label={t('stat.views24h')} duration={2500} />
              <AnimatedStat value={5} label={t('stat.languages')} duration={1500} />
              <AnimatedStat value={130} suffix={<span className="text-xl sm:text-2xl ml-1">CR</span>} label={t('stat.netflixDeal')} duration={3000} />
              <AnimatedStat value={300} suffix={<span className="text-xl sm:text-2xl ml-1">CR</span>} label={t('stat.estBudget')} duration={3500} />
            </div>
            <Link href="/analytics" className="inline-block px-10 py-4 rounded-full font-inter tracking-[0.2em] text-xs sm:text-sm font-black transition-all duration-300 hero-btn-secondary">
              {t('home.viewAllAnalytics')}
            </Link>
          </div>
        </section>

      </div>
    </>
  );
}
