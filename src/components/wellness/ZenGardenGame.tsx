import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CheckCircle2, RefreshCw, MousePointer2, Hand, Sparkles } from 'lucide-react';

interface ZenGardenGameProps {
    levelId: number;
    onComplete: (score: number) => void;
    onBack: () => void;
}

export function ZenGardenGame({ levelId, onComplete, onBack }: ZenGardenGameProps) {
    const [isCompleted, setIsCompleted] = useState(false);
    const [score, setScore] = useState(0);

    // Level 1: Sand Raking State
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);

    // Level 2: Stone Placement State
    const [stones, setStones] = useState<{ id: number; x: number; y: number; type: number }[]>([]);
    const [draggedStone, setDraggedStone] = useState<number | null>(null);

    // Level 3: Koi Pond State
    const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
    const [fish, setFish] = useState<{ id: number; x: number; y: number; angle: number; speed: number }[]>([]);

    // --- Level 1: Sand Raking Logic ---
    useEffect(() => {
        if (levelId === 101) {
            const canvas = canvasRef.current;
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            // Setup canvas
            const resize = () => {
                const parent = canvas.parentElement;
                if (parent) {
                    canvas.width = parent.clientWidth;
                    canvas.height = parent.clientHeight;
                    // Fill with sand color
                    ctx.fillStyle = '#E6D5B8';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    // Add some noise/texture
                    for (let i = 0; i < 5000; i++) {
                        ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.05})`;
                        ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 2, 2);
                    }
                }
            };

            const resizeObserver = new ResizeObserver(() => resize());
            if (canvas.parentElement) {
                resizeObserver.observe(canvas.parentElement);
            }

            // Initial resize
            setTimeout(resize, 100);

            return () => resizeObserver.disconnect();
        }
    }, [levelId]);

    const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
        setIsDrawing(true);
        draw(e);
    };

    const stopDrawing = () => {
        setIsDrawing(false);
        const ctx = canvasRef.current?.getContext('2d');
        if (ctx) ctx.beginPath();
    };

    const draw = (e: React.MouseEvent | React.TouchEvent) => {
        if (!isDrawing || levelId !== 101) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const rect = canvas.getBoundingClientRect();
        let clientX, clientY;

        if ('touches' in e) {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        } else {
            clientX = (e as React.MouseEvent).clientX;
            clientY = (e as React.MouseEvent).clientY;
        }

        const x = clientX - rect.left;
        const y = clientY - rect.top;

        ctx.lineWidth = 20;
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(0,0,0,0.1)'; // Shadow for depth
        ctx.shadowBlur = 2;
        ctx.shadowColor = 'rgba(0,0,0,0.1)';

        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, y);

        // Check for completion (simple activity check)
        if (!isCompleted && Math.random() > 0.95) {
            setScore(s => Math.min(s + 5, 100));
            if (score > 80) setIsCompleted(true);
        }
    };

    // --- Level 2: Stone Placement Logic ---
    const handleDrop = (e: React.MouseEvent) => {
        if (draggedStone !== null && levelId === 102) {
            const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            setStones(prev => [...prev, { id: Date.now(), x, y, type: draggedStone }]);
            setDraggedStone(null);

            if (stones.length >= 4) setIsCompleted(true);
        }
    };

    // --- Level 3: Koi Pond Logic ---
    useEffect(() => {
        if (levelId === 103) {
            // Initialize fish
            const initialFish = Array.from({ length: 5 }).map((_, i) => ({
                id: i,
                x: Math.random() * 100, // %
                y: Math.random() * 100, // %
                angle: Math.random() * 360,
                speed: 0.2 + Math.random() * 0.3
            }));
            setFish(initialFish);

            const interval = setInterval(() => {
                setFish(prev => prev.map(f => {
                    let newX = f.x + Math.cos(f.angle * Math.PI / 180) * f.speed;
                    let newY = f.y + Math.sin(f.angle * Math.PI / 180) * f.speed;
                    let newAngle = f.angle + (Math.random() - 0.5) * 10;

                    // Bounce off walls
                    if (newX < 0 || newX > 100) newAngle = 180 - newAngle;
                    if (newY < 0 || newY > 100) newAngle = -newAngle;

                    return { ...f, x: Math.max(0, Math.min(100, newX)), y: Math.max(0, Math.min(100, newY)), angle: newAngle };
                }));
            }, 50);

            return () => clearInterval(interval);
        }
    }, [levelId]);

    const handlePondClick = (e: React.MouseEvent) => {
        if (levelId !== 103) return;
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const id = Date.now();
        setRipples(prev => [...prev, { id, x, y }]);
        setTimeout(() => {
            setRipples(prev => prev.filter(r => r.id !== id));
        }, 1000);

        if (!isCompleted) {
            setScore(s => Math.min(s + 10, 100));
            if (score >= 90) setIsCompleted(true);
        }
    };

    const getLevelContent = () => {
        switch (levelId) {
            case 101: // Sand Raking
                return (
                    <div className="relative w-full h-full bg-[#E6D5B8] overflow-hidden cursor-crosshair touch-none">
                        <canvas
                            ref={canvasRef}
                            className="w-full h-full"
                            onMouseDown={startDrawing}
                            onMouseUp={stopDrawing}
                            onMouseLeave={stopDrawing}
                            onMouseMove={draw}
                            onTouchStart={startDrawing}
                            onTouchEnd={stopDrawing}
                            onTouchMove={draw}
                        />
                        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/20 backdrop-blur-md px-6 py-2 rounded-full text-black/70 font-medium pointer-events-none">
                            Drag to rake the sand
                        </div>
                    </div>
                );
            case 102: // Stone Placement
                return (
                    <div className="relative w-full h-full bg-[#E6D5B8] overflow-hidden">
                        {/* Sand Pattern Background */}
                        <div className="absolute inset-0 opacity-20"
                            style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

                        {/* Drop Area */}
                        <div
                            className="absolute inset-0 z-10"
                            onMouseUp={handleDrop}
                        >
                            {stones.map(stone => (
                                <motion.div
                                    key={stone.id}
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className={`absolute w-16 h-16 rounded-full shadow-xl ${stone.type === 1 ? 'bg-gray-700' :
                                            stone.type === 2 ? 'bg-gray-500' : 'bg-stone-600'
                                        }`}
                                    style={{ left: stone.x - 32, top: stone.y - 32 }}
                                />
                            ))}
                        </div>

                        {/* Toolbar */}
                        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-xl p-4 rounded-2xl shadow-2xl flex gap-4 z-20">
                            {[1, 2, 3].map(type => (
                                <div
                                    key={type}
                                    className={`w-16 h-16 rounded-full cursor-grab active:cursor-grabbing shadow-lg hover:scale-110 transition-transform ${type === 1 ? 'bg-gray-700' :
                                            type === 2 ? 'bg-gray-500' : 'bg-stone-600'
                                        }`}
                                    onMouseDown={() => setDraggedStone(type)}
                                />
                            ))}
                        </div>
                        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/20 backdrop-blur-md px-6 py-2 rounded-full text-black/70 font-medium pointer-events-none">
                            Drag stones to place them
                        </div>
                    </div>
                );
            case 103: // Koi Pond
                return (
                    <div
                        className="relative w-full h-full bg-[#1a4c6e] overflow-hidden cursor-pointer"
                        onClick={handlePondClick}
                    >
                        {/* Water Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#2b6cb0] to-[#1a365d] opacity-80" />

                        {/* Fish */}
                        {fish.map(f => (
                            <motion.div
                                key={f.id}
                                className="absolute w-8 h-20 bg-orange-500 rounded-full opacity-80 blur-[1px]"
                                style={{
                                    left: `${f.x}%`,
                                    top: `${f.y}%`,
                                    transform: `translate(-50%, -50%) rotate(${f.angle + 90}deg)`
                                }}
                            >
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-black/50 rounded-full" />
                            </motion.div>
                        ))}

                        {/* Ripples */}
                        {ripples.map(r => (
                            <motion.div
                                key={r.id}
                                initial={{ scale: 0, opacity: 0.8 }}
                                animate={{ scale: 4, opacity: 0 }}
                                transition={{ duration: 1 }}
                                className="absolute w-20 h-20 border-2 border-white/30 rounded-full pointer-events-none"
                                style={{ left: r.x - 40, top: r.y - 40 }}
                            />
                        ))}

                        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full text-white font-medium pointer-events-none">
                            Click to feed the fish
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
                <div className="flex-1 relative">
                    {getLevelContent()}
                </div>
            </div>
        </motion.div>
    );
}
