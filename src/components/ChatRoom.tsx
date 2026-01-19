import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, User, Sparkles, Heart, Share2, MoreHorizontal, Repeat2 } from 'lucide-react';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'system' | 'other';
    timestamp: Date;
    likes: number;
    replies: number;
    username?: string;
    avatarColor?: string;
    isLiked?: boolean;
}

interface ChatRoomProps {
    defaultOpen?: boolean;
    variant?: 'popup' | 'fullscreen';
    onClose?: () => void;
}

export function ChatRoom({ defaultOpen = false, variant = 'popup', onClose }: ChatRoomProps) {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: "Welcome to the sanctuary. This is a safe space to share your thoughts anonymously.",
            sender: 'system',
            timestamp: new Date(),
            likes: 124,
            replies: 5,
            username: "Sanctuary Guide",
            avatarColor: "bg-blue-500"
        },
        {
            id: '2',
            text: "Just took a deep breath for the first time today. Feels good to just be.",
            sender: 'other',
            timestamp: new Date(Date.now() - 1000 * 60 * 5),
            likes: 42,
            replies: 2,
            username: "Peaceful Wanderer",
            avatarColor: "bg-green-500"
        },
        {
            id: '3',
            text: "Does anyone else feel like the ocean room really helps with anxiety? The sound of waves is magic.",
            sender: 'other',
            timestamp: new Date(Date.now() - 1000 * 60 * 15),
            likes: 89,
            replies: 12,
            username: "Ocean Soul",
            avatarColor: "bg-cyan-500"
        }
    ]);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        if (variant === 'popup') {
            messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, variant]);

    const handleClose = () => {
        setIsOpen(false);
        onClose?.();
    };

    const handleReply = () => {
        setMessage("@" + (messages[0]?.username || "Anonymous") + " ");
        // Focus input would be ideal here
    };

    const handleRetweet = () => {
        // Simulate retweet/repost
        const newMsg: Message = {
            id: Date.now().toString(),
            text: "Shared: " + messages[0]?.text,
            sender: 'user',
            timestamp: new Date(),
            likes: 0,
            replies: 0,
            username: "You",
            avatarColor: "bg-purple-500",
            isLiked: false
        };
        setMessages(prev => [newMsg, ...prev]);
    };

    const handleLike = (id: string) => {
        setMessages(prev => prev.map(msg => {
            if (msg.id === id) {
                return {
                    ...msg,
                    likes: msg.isLiked ? msg.likes - 1 : msg.likes + 1,
                    isLiked: !msg.isLiked
                };
            }
            return msg;
        }));
    };

    const handleShare = () => {
        // Simulate share
        const text = "Check out this peaceful space: Mindful Escape Rooms";
        navigator.clipboard.writeText(text);
        // Could add a toast here, but for now just visual feedback on button
    };

    const handleSend = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!message.trim()) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            text: message,
            sender: 'user',
            timestamp: new Date(),
            likes: 0,
            replies: 0,
            username: "You",
            avatarColor: "bg-purple-500",
            isLiked: false
        };

        setMessages(prev => [newMessage, ...prev]); // Add to top for feed, bottom for chat
        setMessage('');

        // Simulate a response
        if (Math.random() > 0.7) {
            setTimeout(() => {
                const responses = [
                    "I hear you.", "That sounds peaceful.", "Let it go.", "Breathe.", "You are safe here."
                ];
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                const systemMessage: Message = {
                    id: (Date.now() + 1).toString(),
                    text: randomResponse,
                    sender: 'other',
                    timestamp: new Date(),
                    likes: Math.floor(Math.random() * 10),
                    replies: 0,
                    username: "Kind Spirit",
                    avatarColor: "bg-indigo-500",
                    isLiked: false
                };
                setMessages(prev => [systemMessage, ...prev]);
            }, 1000 + Math.random() * 2000);
        }
    };

    if (variant === 'fullscreen') {
        if (!isOpen) return null;

        return (
            <motion.div
                className="fixed inset-0 z-[60] overflow-hidden bg-[#0a0a12]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
            >
                {/* Moving Orb Background */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div
                        className="absolute top-1/2 left-1/2 w-[600px] h-[600px] rounded-full blur-[120px]"
                        style={{
                            background: 'radial-gradient(circle, rgba(109, 91, 175, 0.4) 0%, rgba(132, 212, 200, 0.1) 70%, transparent 100%)',
                        }}
                        animate={{
                            x: ['-50%', '-30%', '-70%', '-50%'],
                            y: ['-50%', '-70%', '-30%', '-50%'],
                            scale: [1, 1.2, 0.9, 1],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                    <motion.div
                        className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full blur-[100px]"
                        style={{
                            background: 'radial-gradient(circle, rgba(74, 20, 140, 0.3) 0%, transparent 70%)',
                        }}
                        animate={{
                            x: [0, 100, -50, 0],
                            y: [0, 50, 100, 0],
                        }}
                        transition={{
                            duration: 25,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </div>

                <div className="relative h-full overflow-y-auto custom-scrollbar">
                    <div className="min-h-screen max-w-4xl mx-auto border-x border-white/5 bg-black/10 backdrop-blur-sm shadow-2xl">
                        {/* Header */}
                        <div className="sticky top-0 z-10 backdrop-blur-xl bg-[#0a0a12]/80 border-b border-white/5 p-4 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-purple-400" />
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
                                    Anonymous Feed
                                </span>
                            </h2>
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={handleClose}
                                    className="p-3 hover:bg-white/10 rounded-full transition-colors group bg-white/5"
                                >
                                    <X className="w-8 h-8 text-white/70 group-hover:text-white transition-colors" />
                                </button>
                            </div>
                        </div>

                        {/* Compose */}
                        <div className="p-6 border-b border-white/5 bg-white/[0.02]">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold shadow-lg">
                                    Y
                                </div>
                                <div className="flex-1">
                                    <form onSubmit={handleSend}>
                                        <textarea
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            placeholder="What's on your mind? (Anonymous)"
                                            className="w-full bg-transparent text-xl text-white placeholder-white/30 border-none focus:ring-0 resize-none min-h-[100px] p-0"
                                        />
                                        <div className="flex justify-between items-center mt-4">
                                            <div className="text-purple-400/80 text-sm flex items-center gap-1">
                                                <Sparkles className="w-4 h-4" />
                                                Safe Space
                                            </div>
                                            <button
                                                type="submit"
                                                disabled={!message.trim()}
                                                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-6 py-2 rounded-full font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-purple-500/25"
                                            >
                                                Post
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>

                        {/* Feed */}
                        <div className="divide-y divide-white/5">
                            {messages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-6 hover:bg-white/[0.02] transition-colors cursor-pointer group"
                                >
                                    <div className="flex gap-4">
                                        <div className={`w-12 h-12 rounded-full ${msg.avatarColor || 'bg-gray-500'} flex items-center justify-center text-white font-bold shrink-0 shadow-lg`}>
                                            {msg.username?.[0] || 'A'}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="font-bold text-white group-hover:text-purple-300 transition-colors">{msg.username || 'Anonymous'}</span>
                                                <span className="text-white/30 text-sm">@{msg.username?.replace(/\s+/g, '').toLowerCase() || 'anon'}</span>
                                                <span className="text-white/30 text-sm">·</span>
                                                <span className="text-white/30 text-sm">
                                                    {new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric' }).format(msg.timestamp)}
                                                </span>
                                            </div>
                                            <p className="text-white/90 text-lg whitespace-pre-wrap mb-4 leading-relaxed">
                                                {msg.text}
                                            </p>

                                            {/* Actions */}
                                            <div className="flex items-center justify-between text-white/40 max-w-md">
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); handleLike(msg.id); }}
                                                    className={`flex items-center gap-2 transition-colors group/btn ${msg.isLiked ? 'text-pink-500' : 'hover:text-pink-500'}`}
                                                >
                                                    <div className={`p-2 rounded-full transition-colors ${msg.isLiked ? 'bg-pink-500/10' : 'group-hover/btn:bg-pink-500/10'}`}>
                                                        <Heart className={`w-5 h-5 ${msg.isLiked ? 'fill-current' : ''}`} />
                                                    </div>
                                                    <span className="text-sm">{msg.likes}</span>
                                                </button>
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); handleReply(); }}
                                                    className="flex items-center gap-2 hover:text-blue-400 transition-colors group/btn"
                                                >
                                                    <div className="p-2 rounded-full group-hover/btn:bg-blue-400/10 transition-colors">
                                                        <MessageCircle className="w-5 h-5" />
                                                    </div>
                                                    <span className="text-sm">{msg.replies}</span>
                                                </button>
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); handleRetweet(); }}
                                                    className="flex items-center gap-2 hover:text-green-400 transition-colors group/btn"
                                                >
                                                    <div className="p-2 rounded-full group-hover/btn:bg-green-400/10 transition-colors">
                                                        <Repeat2 className="w-5 h-5" />
                                                    </div>
                                                </button>
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); handleShare(); }}
                                                    className="flex items-center gap-2 hover:text-purple-400 transition-colors group/btn"
                                                >
                                                    <div className="p-2 rounded-full group-hover/btn:bg-purple-400/10 transition-colors">
                                                        <Share2 className="w-5 h-5" />
                                                    </div>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        <div className="h-32" /> {/* Bottom spacer */}
                    </div>
                </div>
            </motion.div>
        );
    }

    // Popup Variant (Original)
    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed bottom-24 right-8 w-80 md:w-96 h-[500px] rounded-3xl overflow-hidden z-50 flex flex-col shadow-2xl"
                        style={{
                            background: 'rgba(20, 20, 30, 0.6)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-purple-400" />
                                <span className="text-white font-medium">Anonymous Space</span>
                            </div>
                            <button
                                onClick={handleClose}
                                className="p-1 hover:bg-white/10 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5 text-white/70" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                            {[...messages].reverse().map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.sender === 'user'
                                            ? 'bg-purple-600/50 text-white rounded-tr-none'
                                            : msg.sender === 'system'
                                                ? 'bg-blue-500/20 text-blue-100 border border-blue-500/30 w-full text-center'
                                                : 'bg-white/10 text-white/90 rounded-tl-none'
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                </motion.div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSend} className="p-4 border-t border-white/10 bg-white/5">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Share a thought..."
                                    className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 pr-12 text-white placeholder-white/40 focus:outline-none focus:border-purple-500/50 transition-colors"
                                />
                                <button
                                    type="submit"
                                    disabled={!message.trim()}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-purple-500/20 hover:bg-purple-500/40 rounded-lg text-purple-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-8 right-8 w-14 h-14 rounded-full flex items-center justify-center z-50 shadow-lg group"
                style={{
                    background: 'linear-gradient(135deg, #6D5BAF 0%, #84D4C8 100%)',
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                <MessageCircle className="w-6 h-6 text-white" />
                <span className="absolute right-0 top-0 w-3 h-3 bg-red-500 rounded-full border-2 border-[#1a1a2e]" />
            </motion.button>
        </>
    );
}
