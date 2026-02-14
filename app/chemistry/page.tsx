'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { calculateDayPillar, SajuResult } from '@/utils/sajuCalculator';
import { getCharacter, getCharacterByElement, Character } from '@/data/characters';
import { calculateCompatibility, CompatibilityResult } from '@/utils/compatibilityCalculator';
import { ArrowLeft, Sparkles, BrainCircuit, HeartHandshake, Zap, Compass } from 'lucide-react';
import { sendGAEvent } from '@/components/GoogleAnalytics';

// Character Card Component
function CharacterCard({ result, character, label }: { result: SajuResult | null, character: Character | undefined, label: string }) {
    if (!result || !character) return (
        <div className="bg-white p-6 rounded-2xl text-center border border-slate-200 shadow-sm w-full h-full flex items-center justify-center min-h-[300px]">
            <div>
                <h3 className="text-lg text-slate-400 font-bold mb-2 uppercase tracking-widest">{label}</h3>
                <p className="text-slate-400 text-sm">Enter details to reveal</p>
            </div>
        </div>
    );

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`relative overflow-hidden rounded-2xl shadow-lg border border-slate-200 bg-white flex flex-col h-full`}
        >
            <div className={`h-28 ${character.elementColor.replace('bg-', 'bg-gradient-to-br from-').replace(' ', ' to-slate-900 ')} opacity-90 flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <h3 className="text-2xl font-bold text-white z-10 drop-shadow-md tracking-tight">{character.name}</h3>
                <div className="absolute -bottom-4 -right-4 text-6xl opacity-20 rotate-12">{character.id}</div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
                <p className="text-slate-400 text-[10px] uppercase tracking-[0.2em] mb-3 font-bold">{label}</p>
                <div className="flex justify-between items-end mb-6 border-b border-slate-100 pb-4">
                    <div>
                        <div className="text-3xl font-extrabold text-slate-800">{result.korean}</div>
                        <div className="text-xs text-indigo-500 font-serif tracking-widest">{result.english}</div>
                    </div>
                    <div className="text-right text-[10px] text-slate-500 font-mono uppercase">
                        <div className="mb-1 px-2 py-1 bg-slate-50 rounded border border-slate-100">{result.element}</div>
                        <div className="px-2 py-1 bg-slate-50 rounded border border-slate-100">{result.animal}</div>
                    </div>
                </div>
                <p className="text-slate-600 italic text-sm mb-6 leading-relaxed relative z-10 opacity-90">&quot;{character.description}&quot;</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                    {character.keywords.map((kw) => (
                        <span key={kw} className="px-2.5 py-1 bg-slate-50 border border-slate-100 text-[10px] rounded-md text-slate-500 tracking-wide font-medium">
                            #{kw}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

function AnalyzingOverlay({ progress }: { progress: number }) {
    const messages = [
        "Aligning Celestial Bodies...",
        "Reading Energy Flows...",
        "Calculating Destiny...",
        "Harmonizing Elements...",
        "Revealing Truths..."
    ];
    const messageIndex = Math.min(Math.floor((progress / 100) * messages.length), messages.length - 1);

    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/95 backdrop-blur-xl">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md px-8 text-center"
            >
                <Sparkles className="w-16 h-16 text-indigo-500 mx-auto mb-8 animate-pulse" />
                <h2 className="text-2xl font-bold text-slate-800 mb-2">{messages[messageIndex]}</h2>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mt-6">
                    <motion.div
                        className="h-full bg-gradient-to-r from-indigo-400 to-teal-400"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                    />
                </div>
                <p className="mt-4 text-slate-400 text-sm font-mono">{Math.round(progress)}% Complete</p>
            </motion.div>
        </div>
    );
}

function DeepDiveCard({ title, icon: Icon, children, className }: { title: string, icon: any, children: React.ReactNode, className?: string }) {
    return (
        <div className={`p-8 rounded-2xl shadow-sm border border-slate-100 ${className}`}>
            <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-xl bg-white text-slate-600 shadow-sm border border-slate-100">
                    <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-800 uppercase tracking-wide text-sm">{title}</h3>
            </div>
            <div className="text-slate-600 text-sm leading-relaxed">
                {children}
            </div>
        </div>
    );
}

export default function ChemistryPage() {
    const searchParams = useSearchParams();

    // Person A State
    const [yearA, setYearA] = useState('');
    const [monthA, setMonthA] = useState('');
    const [dayA, setDayA] = useState('');

    // Person B State
    const [yearB, setYearB] = useState('');
    const [monthB, setMonthB] = useState('');
    const [dayB, setDayB] = useState('');

    const [resultA, setResultA] = useState<SajuResult | null>(null);
    const [resultB, setResultB] = useState<SajuResult | null>(null);
    const [compatibility, setCompatibility] = useState<CompatibilityResult | null>(null);

    // Analysis State
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [progress, setProgress] = useState(0);

    // Refs for Auto-focus
    const monthARef = useRef<HTMLInputElement>(null);
    const dayARef = useRef<HTMLInputElement>(null);
    const monthBRef = useRef<HTMLInputElement>(null);
    const dayBRef = useRef<HTMLInputElement>(null);

    // Auto-fill from URL params
    useEffect(() => {
        const myYear = searchParams.get('myYear');
        const myMonth = searchParams.get('myMonth');
        const myDay = searchParams.get('myDay');

        if (myYear && myMonth && myDay) {
            setYearA(myYear);
            setMonthA(myMonth);
            setDayA(myDay);
        }
    }, [searchParams]);

    // Handlers for Person A
    const handleYearAChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.slice(0, 4);
        setYearA(val);
        if (val.length === 4) monthARef.current?.focus();
    };
    const handleMonthAChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.slice(0, 2);
        setMonthA(val);
        if (val.length === 2) dayARef.current?.focus();
    };
    const handleDayAChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.slice(0, 2);
        setDayA(val);
    };

    // Handlers for Person B
    const handleYearBChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.slice(0, 4);
        setYearB(val);
        if (val.length === 4) monthBRef.current?.focus();
    };
    const handleMonthBChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.slice(0, 2);
        setMonthB(val);
        if (val.length === 2) dayBRef.current?.focus();
    };
    const handleDayBChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.slice(0, 2);
        setDayB(val);
    };

    const calculate = () => {
        if (!yearA || !monthA || !dayA || !yearB || !monthB || !dayB) return;
        sendGAEvent('check_chemistry', 'compatibility', 'analyze_compatibility');
        setIsAnalyzing(true);
        setProgress(0);

        // Simulate Analysis Process
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    finalizeCalculation();
                    return 100;
                }
                return prev + 2; // rapid progress (approx 1.5s total)
            });
        }, 30);
    };

    const finalizeCalculation = () => {
        const yA = parseInt(yearA);
        const mA = parseInt(monthA);
        const dA = parseInt(dayA);

        const yB = parseInt(yearB);
        const mB = parseInt(monthB);
        const dB = parseInt(dayB);

        const resA = calculateDayPillar(yA, mA, dA, 12);
        const resB = calculateDayPillar(yB, mB, dB, 12);

        setResultA(resA);
        setResultB(resB);

        if (resA && resB) {
            const comp = calculateCompatibility(resA, resB);
            setCompatibility(comp);
        }

        setTimeout(() => setIsAnalyzing(false), 500); // Small delay to show 100%
    };

    // Use Fallback to get Character by Element if specific ID isn't found
    const charA = resultA ? (getCharacter(resultA.korean) || getCharacterByElement(resultA.element)) : undefined;
    const charB = resultB ? (getCharacter(resultB.korean) || getCharacterByElement(resultB.element)) : undefined;

    return (
        <main className="flex min-h-screen flex-col items-center p-6 md:p-12 bg-slate-50 text-slate-800 overflow-x-hidden font-sans">
            <AnimatePresence>
                {isAnalyzing && <AnalyzingOverlay progress={progress} />}
            </AnimatePresence>

            <div className="z-10 w-full max-w-5xl">
                <Link href="/" className="inline-flex items-center mb-10 text-slate-400 hover:text-slate-800 transition-colors group text-sm font-medium">
                    <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Home
                </Link>

                <div className="text-center mb-12">
                    <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-2 tracking-tight">
                        SAJU & Destiny
                    </h1>
                    <p className="text-indigo-500 text-xs md:text-sm uppercase tracking-[0.2em] font-bold">Chemistry & Compatibility</p>
                </div>

                {/* Input Section */}
                <div className="grid md:grid-cols-2 gap-8 mb-16 max-w-4xl mx-auto">
                    {/* Person A Input */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                        <h3 className="text-lg font-bold mb-6 text-indigo-600 flex items-center gap-3 uppercase tracking-wider">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 text-sm">A</span> Person A
                        </h3>
                        <label className="block text-slate-400 mb-4 text-[10px] uppercase tracking-widest font-bold text-center">Date of Birth</label>
                        <div className="flex gap-2 justify-center">
                            <input
                                type="number"
                                placeholder="YYYY"
                                className="w-20 bg-white border border-slate-200 rounded-xl p-3 text-center text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono text-lg placeholder:text-slate-300"
                                value={yearA}
                                onChange={handleYearAChange}
                            />
                            <span className="text-slate-300 text-xl self-center font-light">/</span>
                            <input
                                ref={monthARef}
                                type="number"
                                placeholder="MM"
                                className="w-16 bg-white border border-slate-200 rounded-xl p-3 text-center text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono text-lg placeholder:text-slate-300"
                                value={monthA}
                                onChange={handleMonthAChange}
                            />
                            <span className="text-slate-300 text-xl self-center font-light">/</span>
                            <input
                                ref={dayARef}
                                type="number"
                                placeholder="DD"
                                className="w-16 bg-white border border-slate-200 rounded-xl p-3 text-center text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono text-lg placeholder:text-slate-300"
                                value={dayA}
                                onChange={handleDayAChange}
                            />
                        </div>
                    </div>

                    {/* Person B Input */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                        <h3 className="text-lg font-bold mb-6 text-teal-600 flex items-center gap-3 uppercase tracking-wider">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-teal-50 text-teal-600 text-sm">B</span> Person B
                        </h3>
                        <label className="block text-slate-400 mb-4 text-[10px] uppercase tracking-widest font-bold text-center">Date of Birth</label>
                        <div className="flex gap-2 justify-center">
                            <input
                                type="number"
                                placeholder="YYYY"
                                className="w-20 bg-white border border-slate-200 rounded-xl p-3 text-center text-slate-900 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all font-mono text-lg placeholder:text-slate-300"
                                value={yearB}
                                onChange={handleYearBChange}
                            />
                            <span className="text-slate-300 text-xl self-center font-light">/</span>
                            <input
                                ref={monthBRef}
                                type="number"
                                placeholder="MM"
                                className="w-16 bg-white border border-slate-200 rounded-xl p-3 text-center text-slate-900 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all font-mono text-lg placeholder:text-slate-300"
                                value={monthB}
                                onChange={handleMonthBChange}
                            />
                            <span className="text-slate-300 text-xl self-center font-light">/</span>
                            <input
                                ref={dayBRef}
                                type="number"
                                placeholder="DD"
                                className="w-16 bg-white border border-slate-200 rounded-xl p-3 text-center text-slate-900 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all font-mono text-lg placeholder:text-slate-300"
                                value={dayB}
                                onChange={handleDayBChange}
                            />
                        </div>
                    </div>
                </div>

                <div className="max-w-md mx-auto mb-24">
                    <button
                        onClick={calculate}
                        disabled={!yearA || !monthA || !dayA || !yearB || !monthB || !dayB || isAnalyzing}
                        className="w-full bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-xl shadow-slate-200"
                    >
                        {isAnalyzing ? "Divining..." : "Analyze Compatibility"}
                    </button>
                </div>

                {/* Results Area */}
                <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-10 items-start">
                    {/* Card A */}
                    <div className="order-2 lg:order-1">
                        <CharacterCard result={resultA} character={charA} label="Person A" />
                    </div>

                    {/* Score Centerpiece */}
                    <div className="order-1 lg:order-2 flex flex-col items-center justify-center py-4 w-full">
                        {compatibility ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center w-full"
                            >
                                <div className="relative w-56 h-56 flex items-center justify-center mb-8">
                                    {/* Background Circle */}
                                    <svg className="w-full h-full transform -rotate-90">
                                        <circle
                                            className="text-slate-100"
                                            strokeWidth="8"
                                            stroke="currentColor"
                                            fill="transparent"
                                            r="80"
                                            cx="112"
                                            cy="112"
                                        />
                                        {/* Progress Circle */}
                                        <motion.circle
                                            className={`${compatibility.score >= 80 ? 'text-teal-400' : compatibility.score >= 50 ? 'text-indigo-400' : 'text-rose-400'}`}
                                            strokeWidth="8"
                                            strokeDasharray={2 * Math.PI * 80}
                                            strokeDashoffset={2 * Math.PI * 80}
                                            animate={{ strokeDashoffset: 2 * Math.PI * 80 * (1 - compatibility.score / 100) }}
                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                            strokeLinecap="round"
                                            stroke="currentColor"
                                            fill="transparent"
                                            r="80"
                                            cx="112"
                                            cy="112"
                                        />
                                    </svg>
                                    <div className="absolute flex flex-col items-center">
                                        <motion.span
                                            className="text-6xl font-extrabold text-slate-800 tracking-tighter"
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.5 }}
                                        >
                                            {compatibility.score}
                                        </motion.span>
                                        <span className="text-[10px] text-slate-400 uppercase tracking-[0.3em] mt-2 font-bold">Match Score</span>
                                    </div>
                                </div>

                                <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-indigo-600 to-teal-600 bg-clip-text text-transparent text-center">
                                    {compatibility.message}
                                </h2>

                                <div className="mt-6 mb-8 p-6 bg-white rounded-2xl border border-slate-200 shadow-sm w-full text-center">
                                    <h4 className="text-xs uppercase tracking-widest text-teal-600 mb-3 font-bold">The Guardian&apos;s Verdict</h4>
                                    <p className="text-slate-600 italic font-serif leading-relaxed">
                                        &quot;{compatibility.verdict}&quot;
                                    </p>
                                </div>
                            </motion.div>
                        ) : (
                            !isAnalyzing && (
                                <div className="h-full flex flex-col items-center justify-center text-slate-400 italic py-12">
                                    <Sparkles className="w-12 h-12 mb-4 opacity-20 text-slate-300" />
                                    <span className="text-sm">Enter two dates to analyze compatibility...</span>
                                </div>
                            )
                        )}
                    </div>

                    {/* Card B */}
                    <div className="order-3 lg:order-3">
                        <CharacterCard result={resultB} character={charB} label="Person B" />
                    </div>
                </div>

                {/* Deep Dive Analysis Section */}
                {compatibility && compatibility.analysis && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                        className="mt-24 border-t border-slate-200 pt-16"
                    >
                        <h2 className="text-3xl font-extrabold text-slate-800 mb-12 text-center tracking-tight">Deep Dive Analysis</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            <DeepDiveCard
                                title="The Core Connection"
                                icon={BrainCircuit}
                                className="bg-indigo-50/50 border-indigo-100"
                            >
                                <strong className="block text-indigo-700 mb-2 text-lg">{compatibility.analysis.coreConnection.title}</strong>
                                {compatibility.analysis.coreConnection.description}
                            </DeepDiveCard>

                            <DeepDiveCard
                                title="Inner Harmony"
                                icon={HeartHandshake}
                                className="bg-rose-50/50 border-rose-100"
                            >
                                <strong className="block text-rose-700 mb-2 text-lg">{compatibility.analysis.innerHarmony.title}</strong>
                                {compatibility.analysis.innerHarmony.description}
                            </DeepDiveCard>

                            <DeepDiveCard
                                title="Energy Balance"
                                icon={Zap}
                                className="bg-amber-50/50 border-amber-100"
                            >
                                <strong className="block text-amber-700 mb-2 text-lg">Elemental Synergy</strong>
                                {compatibility.analysis.energyBalance.description}
                            </DeepDiveCard>

                            <DeepDiveCard
                                title="Practical Advice"
                                icon={Compass}
                                className="bg-teal-50/50 border-teal-100"
                            >
                                <strong className="block text-teal-700 mb-2 text-lg truncate">{compatibility.analysis.practicalAdvice.type}</strong>
                                {compatibility.analysis.practicalAdvice.description}
                            </DeepDiveCard>
                        </div>
                    </motion.div>
                )}

            </div>
        </main>
    );
}
