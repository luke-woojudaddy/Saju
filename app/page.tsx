'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import { Briefcase, Heart, Activity, Lightbulb, ChevronDown, ChevronUp, Sparkles, Share2, Copy, FileText, Check } from 'lucide-react';
import { calculateDayPillar, SajuResult } from '@/utils/sajuCalculator';
import { getCharacter, getCharacterByElement } from '@/data/characters';
import { getDailyFortune } from '@/utils/fortuneTeller';
import { sendGAEvent } from '@/components/GoogleAnalytics';

// Element Styles & Watermarks
const ELEMENT_CONFIG: Record<string, { bg: string; text: string; icon: string; watermark: string; gradient: string }> = {
  Wood: { bg: 'bg-emerald-50', text: 'text-emerald-600', icon: '🌲', watermark: '木', gradient: 'from-emerald-900 via-green-800 to-teal-900' },
  Fire: { bg: 'bg-rose-50', text: 'text-rose-600', icon: '🔥', watermark: '火', gradient: 'from-rose-900 via-red-800 to-orange-900' },
  Earth: { bg: 'bg-amber-50', text: 'text-amber-600', icon: '⛰️', watermark: '土', gradient: 'from-amber-900 via-yellow-800 to-orange-900' },
  Metal: { bg: 'bg-slate-100', text: 'text-slate-600', icon: '⚔️', watermark: '金', gradient: 'from-slate-700 via-gray-600 to-zinc-700' },
  Water: { bg: 'bg-cyan-50', text: 'text-cyan-600', icon: '💧', watermark: '水', gradient: 'from-cyan-900 via-blue-800 to-indigo-900' },
};

function getLifestyleTips(element: string) {
  switch (element) {
    case 'Wood': return { number: '3, 8', color: 'Green, Blue', activity: 'Forest Bathing, Reading', icon: '📚' };
    case 'Fire': return { number: '2, 7', color: 'Red, Pink', activity: 'Cardio, Socializing', icon: '🏃' };
    case 'Earth': return { number: '5, 10', color: 'Yellow, Brown', activity: 'Hiking, Pottery', icon: '🧘' };
    case 'Metal': return { number: '4, 9', color: 'White, Gold', activity: 'Weight Training, Meditation', icon: '⚖️' };
    case 'Water': return { number: '1, 6', color: 'Black, Navy', activity: 'Swimming, Journaling', icon: '🌊' };
    default: return { number: '1-9', color: 'Any', activity: 'Balance', icon: '✨' };
  }
}

// Text Highlighter
const HighlightText = ({ text }: { text: string }) => {
  const parts = text.split(/(Wealth|Love|Career|Health|Success|Caution|Luck)/gi);
  return (
    <span>
      {parts.map((part, i) =>
      (part.match(/Wealth|Success/i) ? <span key={i} className="font-bold text-amber-600 bg-amber-50 px-1 rounded">{part}</span> :
        part.match(/Love/i) ? <span key={i} className="font-bold text-rose-600 bg-rose-50 px-1 rounded">{part}</span> :
          part.match(/Career/i) ? <span key={i} className="font-bold text-indigo-600 bg-indigo-50 px-1 rounded">{part}</span> :
            part.match(/Health|Caution/i) ? <span key={i} className="font-bold text-emerald-600 bg-emerald-50 px-1 rounded">{part}</span> :
              <span key={i}>{part}</span>
      ))}
    </span>
  );
};

export default function Home() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Split Date State
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [time, setTime] = useState('');

  const [result, setResult] = useState<SajuResult | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<string | null>('talents');
  const [isCopied, setIsCopied] = useState(false);

  // Refs for Auto-focus
  const monthRef = useRef<HTMLInputElement>(null);
  const dayRef = useRef<HTMLInputElement>(null);
  const timeRef = useRef<HTMLInputElement>(null);

  // Load from URL or LocalStorage on Mount
  useEffect(() => {
    const qYear = searchParams.get('year');
    const qMonth = searchParams.get('month');
    const qDay = searchParams.get('day');
    const qTime = searchParams.get('time');

    if (qYear && qMonth && qDay) {
      setYear(qYear);
      setMonth(qMonth);
      setDay(qDay);
      if (qTime) setTime(qTime);
      setTimeout(() => calculate(qYear, qMonth, qDay, qTime || ''), 100);
    } else {
      const savedYear = localStorage.getItem('destiny_year');
      const savedMonth = localStorage.getItem('destiny_month');
      const savedDay = localStorage.getItem('destiny_day');
      const savedTime = localStorage.getItem('destiny_time');
      if (savedYear) setYear(savedYear);
      if (savedMonth) setMonth(savedMonth);
      if (savedDay) setDay(savedDay);
      if (savedTime) setTime(savedTime);
    }
  }, [searchParams]);

  // Save to LocalStorage
  useEffect(() => {
    if (year) localStorage.setItem('destiny_year', year);
    if (month) localStorage.setItem('destiny_month', month);
    if (day) localStorage.setItem('destiny_day', day);
    if (time) localStorage.setItem('destiny_time', time);
  }, [year, month, day, time]);

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.slice(0, 4);
    setYear(val);
    if (val.length === 4) monthRef.current?.focus();
  };

  const handleMonthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.slice(0, 2);
    setMonth(val);
    if (val.length === 2) dayRef.current?.focus();
  };

  const handleDayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.slice(0, 2);
    setDay(val);
    if (val.length === 2) timeRef.current?.focus();
  };

  const calculate = (yStr: string, mStr: string, dStr: string, tStr: string) => {
    const y = parseInt(yStr);
    const m = parseInt(mStr);
    const d = parseInt(dStr);
    if (isNaN(y) || isNaN(m) || isNaN(d)) return;

    setIsFlipped(false);
    setTimeout(() => {
      const [hourStr, minuteStr] = tStr ? tStr.split(':') : ['12', '00'];
      const res = calculateDayPillar(y, m, d, parseInt(hourStr), parseInt(minuteStr));
      setResult(res);
      setIsFlipped(true);
    }, 200);
  };

  const handleCalculate = () => {
    sendGAEvent('view_fortune', 'fortune', 'reveal_soul_map');
    const params = new URLSearchParams();
    if (year) params.set('year', year);
    if (month) params.set('month', month);
    if (day) params.set('day', day);
    if (time) params.set('time', time);
    router.push(`?${params.toString()}`, { scroll: false });

    calculate(year, month, day, time);
  };

  const handleCopyLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSaveText = () => {
    if (!character || !result) return;
    const text = `
🔮 SAJU & Destiny Result 🔮
Name: ${character.name}
Archetype: ${character.archetype}

✨ Strengths: ${character.positiveTraits.join(', ')}
💡 Guardian's Advice: "${character.lifeTips}"

Check your destiny: ${window.location.href}
      `.trim();
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const character = result
    ? (getCharacter(result.korean) || getCharacterByElement(result.element))
    : null;

  const fullDate = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  const wealthFortune = result ? getDailyFortune(fullDate, 'Wealth') : '';
  const loveFortune = result ? getDailyFortune(fullDate, 'Love') : '';
  const careerFortune = result ? getDailyFortune(fullDate, 'Career') : '';

  const chartData = result ? [
    { subject: 'Wood', A: result.elementCounts.Wood, fullMark: 4 },
    { subject: 'Fire', A: result.elementCounts.Fire, fullMark: 4 },
    { subject: 'Earth', A: result.elementCounts.Earth, fullMark: 4 },
    { subject: 'Metal', A: result.elementCounts.Metal, fullMark: 4 },
    { subject: 'Water', A: result.elementCounts.Water, fullMark: 4 },
  ] : [];

  const lifestyle = result ? getLifestyleTips(result.element) : null;
  const elementConfig = result ? ELEMENT_CONFIG[result.element] || ELEMENT_CONFIG['Earth'] : ELEMENT_CONFIG['Earth'];

  const toggleAccordion = (key: string) => {
    setActiveAccordion(activeAccordion === key ? null : key);
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-6 md:p-12 overflow-x-hidden font-sans">
      <div className="z-10 w-full max-w-lg">

        {/* Header with Rebranding and CTA */}
        <div className="flex justify-between items-center mb-12 relative px-2">
          <div className="flex flex-col">
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              SAJU & Destiny
            </h1>
            <p className="text-[10px] text-indigo-500 tracking-widest uppercase font-semibold">Traditional Wisdom</p>
          </div>
          <Link href="/chemistry" className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-indigo-100 text-xs font-bold text-indigo-600 hover:bg-indigo-50 transition-all shadow-sm hover:shadow-md group">
            <Sparkles className="w-3.5 h-3.5 text-teal-500 group-hover:scale-110 transition-transform" />
            <span>Chemistry</span>
          </Link>
        </div>

        {/* Input Section - Modern Card */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 mb-12 relative overflow-hidden">
          <label className="block text-slate-400 mb-6 text-xs uppercase tracking-widest font-bold text-center">Enter your Birth Date</label>

          <div className="flex gap-4 mb-8 justify-center">
            <input
              type="number"
              placeholder="YYYY"
              className="w-24 bg-white border border-slate-200 rounded-xl p-4 text-center text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono text-lg placeholder:text-slate-300 shadow-sm"
              value={year}
              onChange={handleYearChange}
            />
            <span className="text-slate-300 text-2xl self-center font-light">/</span>
            <input
              ref={monthRef}
              type="number"
              placeholder="MM"
              className="w-20 bg-white border border-slate-200 rounded-xl p-4 text-center text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono text-lg placeholder:text-slate-300 shadow-sm"
              value={month}
              onChange={handleMonthChange}
            />
            <span className="text-slate-300 text-2xl self-center font-light">/</span>
            <input
              ref={dayRef}
              type="number"
              placeholder="DD"
              className="w-20 bg-white border border-slate-200 rounded-xl p-4 text-center text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono text-lg placeholder:text-slate-300 shadow-sm"
              value={day}
              onChange={handleDayChange}
            />
          </div>

          <button
            onClick={handleCalculate}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-indigo-200 hover:shadow-indigo-300 active:scale-[0.98]"
          >
            Reveal Your Soul Map
          </button>
        </div>

        <AnimatePresence>
          {result && character && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              {/* 1. Four Pillars Section */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['year', 'month', 'day', 'hour'].map((p) => {
                  const pillar = result.pillars[p as keyof typeof result.pillars];
                  const style = ELEMENT_CONFIG[pillar.gan.element] || ELEMENT_CONFIG['Earth'];
                  return (
                    <div key={p} className="flex flex-col items-center bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
                      <span className="text-[10px] uppercase text-slate-400 mb-2 z-10 relative tracking-widest font-semibold">{p}</span>
                      <div className={`text-2xl font-bold ${style.text} z-10 relative`}>{pillar.gan.korean}</div>
                      <div className={`text-2xl font-bold ${ELEMENT_CONFIG[pillar.zhi.element]?.text} z-10 relative`}>{pillar.zhi.korean}</div>
                      <div className="text-[10px] text-slate-400 mt-2 z-10 relative">{pillar.gan.element}</div>
                      <div className="absolute -bottom-2 -right-2 text-4xl opacity-10 grayscale pointer-events-none group-hover:opacity-20 transition-opacity">
                        {style.icon}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 2. Main Character Card */}
              <div className="perspective-1000 w-full relative flex justify-center py-6">
                <div className="w-full max-w-sm aspect-[2/3] relative">
                  <motion.div
                    className="w-full h-full relative preserve-3d transition-all duration-700"
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Card Back */}
                    <div className="absolute w-full h-full backface-hidden rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white flex items-center justify-center pointer-events-none" style={{ backfaceVisibility: 'hidden' }}>
                      <div className="w-full h-full bg-slate-50 flex flex-col items-center justify-center border-double border-4 border-slate-100 m-6 rounded-2xl">
                        <h3 className="text-slate-300 font-serif text-3xl tracking-[0.2em]">SAJU</h3>
                        <span className="text-xs text-slate-400 mt-2 tracking-widest">& DESTINY</span>
                      </div>
                    </div>

                    {/* Card Front */}
                    <div
                      className="absolute w-full h-full backface-hidden rounded-3xl overflow-hidden shadow-2xl border border-white/20"
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    >
                      <div className={`h-full w-full flex flex-col bg-gradient-to-br ${elementConfig.gradient} relative`}>
                        <div className="absolute top-10 right-4 text-[12rem] font-serif opacity-10 text-white select-none pointer-events-none leading-none z-0">
                          {elementConfig.watermark}
                        </div>

                        <div className="flex-1 flex flex-col items-center justify-center p-8 relative z-10">
                          <div className="text-8xl mb-6 drop-shadow-2xl filter contrast-125 hover:scale-105 transition-transform duration-500">{elementConfig.icon}</div>
                          <h2 className="text-3xl font-extrabold text-white drop-shadow-md text-center mb-3 tracking-tight">{character.name}</h2>
                          <div className="px-5 py-2 bg-white/20 rounded-full text-[10px] font-bold text-white uppercase tracking-[0.2em] backdrop-blur-md border border-white/20 shadow-lg">
                            {character.archetype}
                          </div>
                        </div>

                        <div className="bg-white/10 backdrop-blur-xl p-8 flex flex-col items-center justify-between text-center border-t border-white/10 z-20">
                          <p className="text-white text-sm font-serif leading-relaxed italic mb-6 drop-shadow-sm opacity-90">
                            &quot;{character.description}&quot;
                          </p>
                          <div className="flex flex-wrap justify-center gap-2 mb-2">
                            {character.keywords.map(k => (
                              <span key={k} className="text-[10px] px-3 py-1 rounded-full bg-white/20 text-white border border-white/10 shadow-sm">{k}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Sharing Options */}
              <div className="flex gap-4 justify-center">
                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-2 px-6 py-3 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 transition-all text-xs font-semibold text-slate-600 shadow-sm hover:shadow-md"
                >
                  {isCopied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  {isCopied ? 'Copied!' : 'Copy Link'}
                </button>
                <button
                  onClick={handleSaveText}
                  className="flex items-center gap-2 px-6 py-3 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 transition-all text-xs font-semibold text-slate-600 shadow-sm hover:shadow-md"
                >
                  <FileText className="w-4 h-4" />
                  Save as Text
                </button>
              </div>

              {/* 3. Core Nature & Radar */}
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-center">
                  <div className="space-y-8">
                    <div className="space-y-4">
                      <h4 className="flex items-center gap-3 text-indigo-600 font-bold text-xs uppercase tracking-widest">
                        <span className="w-6 h-6 rounded-full bg-indigo-50 flex items-center justify-center text-xs">✨</span>
                        Strengths
                      </h4>
                      <ul className="space-y-3 pl-2">
                        {character.positiveTraits.slice(0, 2).map((t, i) => (
                          <li key={i} className="text-slate-600 text-sm flex items-start leading-relaxed">
                            <span className="mr-3 text-indigo-400 mt-1.5 text-[6px]">●</span> {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="h-px bg-slate-100 w-full" />
                    <div className="space-y-4">
                      <h4 className="flex items-center gap-3 text-rose-500 font-bold text-xs uppercase tracking-widest">
                        <span className="w-6 h-6 rounded-full bg-rose-50 flex items-center justify-center text-xs">🛡️</span>
                        Challenges
                      </h4>
                      <ul className="space-y-3 pl-2">
                        {character.negativeTraits.slice(0, 2).map((t, i) => (
                          <li key={i} className="text-slate-600 text-sm flex items-start leading-relaxed">
                            <span className="mr-3 text-rose-400 mt-1.5 text-[6px]">●</span> {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center justify-center">
                  <h3 className="text-xs font-bold text-slate-400 mb-6 uppercase tracking-[0.2em]">Elemental Balance</h3>
                  <div className="h-[240px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                        <PolarGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11, dy: 3 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 4]} tick={false} axisLine={false} />
                        <Radar
                          name="Elements"
                          dataKey="A"
                          stroke="#4F46E5"
                          strokeWidth={2}
                          fill="#4F46E5"
                          fillOpacity={0.2}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* 4. Daily Fortune */}
              <div className="space-y-8">
                <h3 className="text-2xl font-bold text-center text-slate-800 tracking-tight">
                  Today&apos;s Guidance
                </h3>
                <div className="grid gap-6 md:grid-cols-3">
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-amber-200 transition-all group">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-amber-50 text-amber-500 group-hover:scale-110 transition-transform">💰</div>
                      <h4 className="font-bold text-xs uppercase tracking-wider text-amber-600">Wealth</h4>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">{wealthFortune}</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-rose-200 transition-all group">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-rose-50 text-rose-500 group-hover:scale-110 transition-transform">❤️</div>
                      <h4 className="font-bold text-xs uppercase tracking-wider text-rose-600">Love</h4>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">{loveFortune}</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all group">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-indigo-50 text-indigo-500 group-hover:scale-110 transition-transform">🚀</div>
                      <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-600">Career</h4>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">{careerFortune}</p>
                  </div>
                </div>
              </div>

              {/* 5. The Guardian's Insight */}
              <div className="space-y-8 pb-12">
                <h3 className="text-2xl font-bold text-center text-slate-800 tracking-tight">The Guardian&apos;s Insight</h3>
                <div className="space-y-4">
                  {/* Talents */}
                  <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                    <button
                      onClick={() => toggleAccordion('talents')}
                      className="w-full p-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-4 text-teal-600">
                        <div className="p-2 bg-teal-50 rounded-lg">
                          <Briefcase className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-sm uppercase tracking-wider text-slate-700">Talents & Career</span>
                      </div>
                      {activeAccordion === 'talents' ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                    </button>
                    <AnimatePresence>
                      {activeAccordion === 'talents' && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="p-8 pt-2 text-slate-600 text-sm leading-8 tracking-wide border-t border-slate-100 bg-slate-50/50">
                            <HighlightText text={character.talents} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Love */}
                  <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                    <button
                      onClick={() => toggleAccordion('love')}
                      className="w-full p-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-4 text-rose-500">
                        <div className="p-2 bg-rose-50 rounded-lg">
                          <Heart className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-sm uppercase tracking-wider text-slate-700">Love & Relations</span>
                      </div>
                      {activeAccordion === 'love' ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                    </button>
                    <AnimatePresence>
                      {activeAccordion === 'love' && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="p-8 pt-2 text-slate-600 text-sm leading-8 tracking-wide border-t border-slate-100 bg-slate-50/50">
                            <HighlightText text={character.love} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Health */}
                  <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                    <button
                      onClick={() => toggleAccordion('health')}
                      className="w-full p-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-4 text-emerald-500">
                        <div className="p-2 bg-emerald-50 rounded-lg">
                          <Activity className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-sm uppercase tracking-wider text-slate-700">Health & Wellness</span>
                      </div>
                      {activeAccordion === 'health' ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                    </button>
                    <AnimatePresence>
                      {activeAccordion === 'health' && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="p-8 pt-2 text-slate-600 text-sm leading-8 tracking-wide border-t border-slate-100 bg-slate-50/50">
                            <HighlightText text={character.health} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Life Tips */}
                  <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                    <button
                      onClick={() => toggleAccordion('lifeTips')}
                      className="w-full p-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-4 text-amber-500">
                        <div className="p-2 bg-amber-50 rounded-lg">
                          <Lightbulb className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-sm uppercase tracking-wider text-slate-700">Guardian&apos;s Advice</span>
                      </div>
                      {activeAccordion === 'lifeTips' ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                    </button>
                    <AnimatePresence>
                      {activeAccordion === 'lifeTips' && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="p-8 pt-2 text-slate-600 text-sm leading-8 tracking-wide border-t border-slate-100 bg-slate-50/50 italic font-serif">
                            <HighlightText text={`"${character.lifeTips}"`} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* 7. Quick Chemistry Check (Enhanced) */}
              <div className="mt-8 p-10 bg-white rounded-[2rem] border border-slate-200 shadow-lg text-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-50 to-teal-50 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <h3 className="text-xl font-bold text-slate-800 mb-2 relative z-10">Curious about someone?</h3>
                <p className="text-sm text-slate-500 mb-8 relative z-10">Discover how your energies align in relationship, business, or friendship.</p>

                <Link
                  href={`/chemistry?myYear=${year}&myMonth=${month}&myDay=${day}`}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-slate-900 text-white font-bold transition-all hover:scale-105 shadow-xl shadow-slate-200 relative z-10"
                >
                  <span className="text-xl">💞</span>
                  <span>Check Compatibility</span>
                </Link>
              </div>

              <div className="h-20"></div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
