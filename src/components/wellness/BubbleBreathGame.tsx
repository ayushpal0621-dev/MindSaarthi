import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CheckCircle2, Wind, Waves, Music } from 'lucide-react';

interface BubbleBreathGameProps {
    levelId: number;
    onComplete: (score: number) => void;
    onBack: () => void;
}

export function BubbleBreathGame({ levelId, onComplete, onBack }: BubbleBreathGameProps) {
    const [isCompleted, setIsCompleted] = useState(false);
    const [score, setScore] = useState(0);
    const [gameActive, setGameActive] = useState(false);

    // Level 1: Box Breathing State
    const [phase, setPhase] = useState<'inhale' | 'hold-in' | 'exhale' | 'hold-out'>('inhale');
    const [timeLeft, setTimeLeft] = useState(4);
    const [cycles, setCycles] = useState(0);

    // Level 2: Deep Ocean Dive State
    const [bubbleY, setBubbleY] = useState(50);
    const [obstacles, setObstacles] = useState<{ id: number; x: number; y: number; size: number }[]>([]);
    const [isDiving, setIsDiving] = useState(false);
    const gameLoopRef = useRef<number>();

    // Level 3: Rhythm of Air State
    const [rhythmTarget, setRhythmTarget] = useState(50);
    const [playerValue, setPlayerValue] = useState(50);
    const [rhythmScore, setRhythmScore] = useState(0);

    // Refs for loop access
    const isDivingRef = useRef(false);
    const playerValueRef = useRef(50);

    useEffect(() => {
        isDivingRef.current = isDiving;
    }, [isDiving]);

    // --- Level 1: Box Breathing Logic ---
    useEffect(() => {
        if (levelId === 201 && gameActive) {
            const timer = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        // Switch phase
                        setPhase((current) => {
                            switch (current) {
                                case 'inhale': return 'hold-in';
                                case 'hold-in': return 'exhale';
                                case 'exhale': return 'hold-out';
                                case 'hold-out':
                                    setCycles(c => {
                                        const newCycles = c + 1;
                                        if (newCycles >= 3) { // Complete after 3 cycles
                                            setIsCompleted(true);
                                            setGameActive(false);
                                        }
                                        return newCycles;
                                    });
                                    return 'inhale';
                            }
                        });
                        return 4; // Reset to 4 seconds
                    }
                    return prev - 1;
                });
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [levelId, gameActive]);

    // --- Level 2: Deep Ocean Dive Logic ---
    useEffect(() => {
        if (levelId === 202 && gameActive) {
            const loop = () => {
                // Update bubble position
                setBubbleY(prev => {
                    const newY = prev + (isDivingRef.current ? -1.5 : 1.5); // Hold to go up (buoyancy/inhale), release to sink
                    return Math.max(5, Math.min(95, newY));
                });

                // Spawn obstacles
                if (Math.random() < 0.05) {
                    setObstacles(prev => [...prev, {
                        id: Date.now(),
                        x: 100,
                        y: Math.random() * 90 + 5,
                        size: Math.random() * 10 + 5
                    }]);
                }

                // Update obstacles
                setObstacles(prev => {
                    const updated = prev.map(obs => ({ ...obs, x: obs.x - 0.5 })).filter(obs => obs.x > -10);
                    return updated;
                });

                setScore(s => {
                    const newScore = s + 0.1;
                    if (newScore >= 100) {
                        setIsCompleted(true);
                        setGameActive(false);
                    }
                    return newScore;
                });

                gameLoopRef.current = requestAnimationFrame(loop);
            };
            gameLoopRef.current = requestAnimationFrame(loop);
            return () => cancelAnimationFrame(gameLoopRef.current!);
        }
    }, [levelId, gameActive]);

    // --- Level 3: Rhythm of Air Logic ---
    useEffect(() => {
        if (levelId === 203 && gameActive) {
            const startTime = Date.now();
            const loop = () => {
                const elapsed = (Date.now() - startTime) / 1000;
                // Target follows a sine wave
                const target = 50 + Math.sin(elapsed * 2) * 40;
                setRhythmTarget(target);

                // Player controls value (move towards target if holding)
                const diff = isDivingRef.current ? 2 : -2;
                playerValueRef.current = Math.max(0, Math.min(100, playerValueRef.current + diff));
                setPlayerValue(playerValueRef.current);

                // Score based on proximity
                if (Math.abs(playerValueRef.current - target) < 15) {
                    setRhythmScore(s => {
                        const newScore = s + 0.2;
                        if (newScore >= 100) {
                            setIsCompleted(true);
                            setGameActive(false);
                        }
                        return newScore;
                    });
                }

                gameLoopRef.current = requestAnimationFrame(loop);
            };
            gameLoopRef.current = requestAnimationFrame(loop);
            return () => cancelAnimationFrame(gameLoopRef.current!);
        }
    }, [levelId, gameActive]);


    const getLevelContent = () => {
        switch (levelId) {
            case 201: // Box Breathing
                return (
                    <div className="flex flex-col items-center justify-center h-full bg-[#1a1a2e] text-white">
                        {!gameActive && !isCompleted ? (
                            <button
                                onClick={() => setGameActive(true)}
                                className="px-8 py-4 bg-blue-500 rounded-full text-xl font-bold hover:bg-blue-400 transition-all shadow-lg shadow-blue-500/30"
                            >
                                Start Breathing
                            </button>
                        ) : (
                            <div className="relative flex flex-col items-center">
                                <motion.div
                                    animate={{
                                        scale: phase === 'inhale' ? 1.5 : phase === 'exhale' ? 1 : 1.5, // Hold keeps previous scale
                                        opacity: phase === 'hold-in' || phase === 'hold-out' ? 0.8 : 1
                                    }}
                                    transition={{ duration: 4, ease: "linear" }}
                                    className="w-48 h-48 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 blur-md flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(34,211,238,0.3)]"
                                >
                                    <span className="text-4xl font-bold">{timeLeft}</span>
                                </motion.div>
                                <h2 className="text-3xl font-bold mb-2 capitalize text-cyan-200">
                                    {phase.replace('-', ' ')}
                                </h2>
                                <p className="text-white/50">Cycle {cycles + 1}/3</p>
                            </div>
                        )}
                    </div>
                );
            case 202: // Deep Ocean Dive
                return (
                    <div
                        className="relative w-full h-full bg-[#0f172a] overflow-hidden cursor-pointer select-none"
                        onMouseDown={() => setIsDiving(true)}
                        onMouseUp={() => setIsDiving(false)}
                        onTouchStart={() => setIsDiving(true)}
                        onTouchEnd={() => setIsDiving(false)}
                    >
                        {/* Background */}
                        <div className="absolute inset-0 bg-gradient-to-b from-[#1e293b] to-[#020617]" />

                        {/* Particles */}
                        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

                        {!gameActive && !isCompleted ? (
                            <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/40 backdrop-blur-sm">
                                <button
                                    onClick={() => setGameActive(true)}
                                    className="px-8 py-4 bg-cyan-600 rounded-full text-xl font-bold hover:bg-cyan-500 transition-all shadow-lg shadow-cyan-500/30"
                                >
                                    Start Dive
                                </button>
                            </div>
                        ) : null}

                        {/* Player Bubble */}
                        <motion.div
                            className="absolute left-20 w-12 h-12 rounded-full bg-cyan-400/80 shadow-[0_0_20px_rgba(34,211,238,0.5)] flex items-center justify-center border-2 border-white/50"
                            animate={{ top: `${bubbleY}%` }}
                            transition={{ type: "spring", damping: 20, stiffness: 300 }}
                        >
                            <div className="w-3 h-3 bg-white/80 rounded-full -mt-2 -ml-2" />
                        </motion.div>

                        {/* Obstacles */}
                        {obstacles.map(obs => (
                            <div
                                key={obs.id}
                                className="absolute rounded-full bg-white/10 backdrop-blur-md border border-white/20"
                                style={{
                                    left: `${obs.x}%`,
                                    top: `${obs.y}%`,
                                    width: `${obs.size}vmin`,
                                    height: `${obs.size}vmin`
                                }}
                            />
                        ))}

                        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/20 backdrop-blur-md px-6 py-2 rounded-full text-white/70 font-medium pointer-events-none">
                            Hold to swim up, release to sink
                        </div>
                        <div className="absolute top-4 right-4 text-cyan-400 font-bold text-xl">
                            Depth: {Math.floor(score)}m
                        </div>
                    </div>
                );
            case 203: // Rhythm of Air
                return (
                    <div
                        className="relative w-full h-full bg-[#2e1065] overflow-hidden cursor-pointer select-none"
                        onMouseDown={() => setIsDiving(true)}
                        onMouseUp={() => setIsDiving(false)}
                        onTouchStart={() => setIsDiving(true)}
                        onTouchEnd={() => setIsDiving(false)}
                    >
                        {!gameActive && !isCompleted ? (
                            <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/40 backdrop-blur-sm">
                                <button
                                    onClick={() => setGameActive(true)}
                                    className="px-8 py-4 bg-purple-600 rounded-full text-xl font-bold hover:bg-purple-500 transition-all shadow-lg shadow-purple-500/30"
                                >
                                    Start Rhythm
                                </button>
                            </div>
                        ) : null}

                        {/* Visualizer Lines */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-full h-1 bg-white/10" />
                            <motion.div
                                className="absolute w-8 h-8 rounded-full bg-purple-400 shadow-[0_0_20px_rgba(192,132,252,0.6)]"
                                style={{ left: '20%', top: `${playerValue}%` }}
                            />
                            <motion.div
                                className="absolute w-12 h-12 rounded-full border-4 border-white/30"
                                style={{ left: '20%', top: `${rhythmTarget}%` }}
                            />

                            {/* Trail/Wave visualization would go here in a full implementation */}
                        </div>

                        <div className="absolute bottom-10 left-0 right-0 text-center">
                            <div className="text-purple-200 mb-2">Sync: {Math.floor(rhythmScore)}%</div>
                            <div className="w-64 h-2 bg-white/10 rounded-full mx-auto overflow-hidden">
                                <motion.div
                                    className="h-full bg-purple-500"
                                    style={{ width: `${rhythmScore}%` }}
                                />
                            </div>
                        </div>

                        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/20 backdrop-blur-md px-6 py-2 rounded-full text-white/70 font-medium pointer-events-none">
                            Hold to raise pitch, release to lower
                        </div>
                    </div>
                );
            default:
                return <div>Level not found</div>;
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-8"
        >
            <div className="relative w-full max-w-5xl aspect-video bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col">
                {/* Header */}
                <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-30 pointer-events-none">
                    <button
                        onClick={onBack}
                        className="pointer-events-auto px-4 py-2 rounded-xl bg-black/20 backdrop-blur-md text-white hover:bg-black/40 transition-colors flex items-center gap-2 font-medium"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Exit
                    </button>

                    {isCompleted && (
                        <motion.button
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            onClick={() => onComplete(100)}
                            className="pointer-events-auto px-6 py-2 rounded-xl bg-green-500 text-white font-bold shadow-lg hover:bg-green-600 transition-colors flex items-center gap-2"
                        >
                            <CheckCircle2 className="w-5 h-5" />
                            Complete Level
                        </motion.button>
                    )}
                </div>

                {/* Game Content */}
                <div className="flex-1 relative bg-black">
                    {getLevelContent()}
                </div>
            </div>
        </motion.div>
    );
}
