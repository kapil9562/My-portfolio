import { FiX, FiTrash2, FiPlus, FiMic, FiArrowUp } from 'react-icons/fi'
import { BsStars } from 'react-icons/bs'
import { AnimatePresence, motion } from "framer-motion"
import { useState } from 'react'
import { chatApi } from '../api/api'
import { clearMessages, getMessages, saveMessage } from '../services/chatStorage'
import { useEffect } from 'react'
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useRef } from 'react'

const topicCategories = [
    {
        title: "👨‍💻 General Profile",
        questions: [
            "Who is Kapil Adhikari?",
            "What does Kapil specialize in?",
            "What programming languages does Kapil use?",
            "What tools and frameworks is Kapil skilled in?",
            "What is Kapil's current role?",
            "What types of projects has Kapil worked on?"
        ]
    },
    {
        title: "🚀 Projects",
        questions: [
            "Tell me about the Zenviq project.",
            "What are the main features of Zenviq?",
            "Tell me about the Avenza project.",
            "What technologies were used in these projects?"
        ]
    },
    {
        title: "⚡ Technical Skills",
        questions: [
            "What frontend technologies does Kapil know?",
            "What backend technologies does Kapil use?",
            "What databases has Kapil worked with?",
            "What tools does Kapil use for development?"
        ]
    },
    {
        title: "🎯 Career & Goals",
        questions: [
            "What are Kapil's career goals?",
            "What kind of developer role is Kapil looking for?",
            "What is Kapil currently learning?"
        ]
    }
];


const Chatbot = ({ isOpen, onClose }) => {

    const [msg, setMsg] = useState("");
    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isTyping, setIsTyping] = useState(false);

    const [showTopics, setShowTopics] = useState(false);
    const [activeCategory, setActiveCategory] = useState("");
    const [showAllQuestions, setShowAllQuestions] = useState(false);


    const scrollRef = useRef(null);

    const scrollToBottom = (smooth = true) => {
        const container = scrollRef.current;
        if (!container) return;

        container.scrollTo({
            top: container.scrollHeight,
            behavior: smooth ? "smooth" : "instant"
        });
    };


    const handleSendMsg = async () => {

        const message = msg.trim();

        if (!message || isLoading) return;

        setMsg("");
        setIsLoading(true);

        const userMsg = {
            id: crypto.randomUUID(),
            role: "user",
            content: message,
            timestamp: Date.now()
        };

        const aiMsg = {
            id: crypto.randomUUID(),
            role: "assistant",
            content: "",
            timestamp: Date.now()
        };

        setMessages(prev => [...prev, userMsg, aiMsg]);

        requestAnimationFrame(() => scrollToBottom());

        let aiContent = "";

        try {
            await saveMessage(userMsg);

            await chatApi(message, (chunk) => {

                setIsLoading(false);
                setIsTyping(true);

                aiContent += chunk;

                setMessages(prev => prev.map(item =>
                    item.id === aiMsg.id
                        ? { ...item, content: aiContent }
                        : item
                ));

                requestAnimationFrame(() => scrollToBottom(false));
            });

            setIsTyping(false);

            if (!aiContent) throw new Error("Empty AI response");

            await saveMessage({
                ...aiMsg,
                content: aiContent,
                timestamp: Date.now()
            });

        } catch {
            const errorMessage = "Sorry, I'm having trouble responding right now. Please try again later.";

            const errorMsg = {
                ...aiMsg,
                content: errorMessage,
                timestamp: Date.now()
            };

            setMessages(prev => prev.map(item =>
                item.id === aiMsg.id ? errorMsg : item
            ));

            await saveMessage(errorMsg);

        } finally {
            setIsLoading(false);
        }
    };

    const handleClearMessage = async () => {
        try {
            await clearMessages();
            setMessages([]);
        } catch (error) {
            console.error("Failed to clear messages:", error);
        }
    };

    const handleTopicQuestion = (question) => {
        setMsg(question);
        setShowTopics(false);
        setActiveCategory(null);
    };


    useEffect(() => {
        const loadHistory = async () => {
            try {
                const history = await getMessages();
                setMessages(history);
            } catch (err) {
                console.error("History loading failed:", err);
            }
        };

        loadHistory();
    }, []);

    return (
        <AnimatePresence mode="wait">
            {isOpen && (
                <motion.div
                    key="chatbot"
                    initial={{ opacity: 0, y: 35, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 25, scale: 0.92 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30, mass: 0.5 }}
                    className="mb-5 fixed z-50 right-4 md:right-8 bottom-18 h-[85dvh] rounded-4xl overflow-hidden w-[calc(100%-2rem)]  md:w-120 lg:w-150 bg-[#1f020999] border border-white/10 shadow-[0_0_50px_rgba(255,45,120,0.12)] flex flex-col text-white"
                >

                    {/* Header */}
                    <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 backdrop-blur-[2px]">
                        <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-full overflow-hidden">
                                <img src="/kapil.webp" alt="KA" className='h-full w-full object-cover' />
                            </div>
                            <div>
                                <h3 className="font-semibold text-[16px]">Kapil Adhikari</h3>
                                <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-1">
                                    <span className="w-2 h-2 rounded-full bg-green-400"></span>
                                    Online
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={handleClearMessage}
                                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#ffffff] hover:bg-white/10 hover:-translate-y-px transition-all duration-150"
                            >
                                <FiTrash2 size={16} />
                            </button>
                            <button
                                onClick={onClose}
                                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-red-400 hover:bg-white/10 hover:-translate-y-px transition-all duration-150"
                            >
                                <FiX size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Chat Messages */}
                    <div data-lenis-prevent className="flex-1 overflow-y-auto px-4 py-5 space-y-5" ref={scrollRef}>
                        <div className="flex items-end gap-2">
                            <div className="max-w-[85%] rounded-4xl px-4 py-3 text-sm backdrop-blur-lg bg-[#ffffff08] border border-white/10 text-gray-200 rounded-bl-none">
                                <p className="text-sm leading-relaxed text-gray-200">Hey! I'm Kapil's AI assistant. Ask me anything about his skills, projects, or experience!</p>
                            </div>
                        </div>

                        {messages.map((message, index) => {

                            return (
                                <div key={message?.id} className={`flex ${message?.role === "user" ? "justify-end" : "justify-start"} mb-4`}>
                                    <div className={`max-w-[85%] rounded-4xl px-4 py-3 text-sm backdrop-blur-lg ${message?.role === "user" ? "bg-linear-to-r from-pink-500/40 to-orange-500/30 text-white rounded-br-none" : "bg-[#ffffff08] border border-white/10 text-gray-200 rounded-bl-none"}`}
                                    >
                                        <ReactMarkdown
                                            remarkPlugins={[remarkGfm]}
                                            components={{
                                                p: ({ children }) => <p className="mb-2 last:mb-0 leading-relaxed">{children}</p>,
                                                h1: ({ children }) => <h1 className="text-lg font-bold mb-2">{children}</h1>,
                                                h2: ({ children }) => <h2 className="text-base font-bold mb-2">{children}</h2>,
                                                h3: ({ children }) => <h3 className="text-sm font-bold mb-1">{children}</h3>,
                                                strong: ({ children }) => <strong className="font-bold text-white">{children}</strong>,
                                                ul: ({ children }) => <ul className="list-disc pl-5 space-y-1 mb-2">{children}</ul>,
                                                ol: ({ children }) => <ol className="list-decimal pl-5 space-y-1 mb-2">{children}</ol>,
                                                li: ({ children }) => <li className="pl-1">{children}</li>,
                                                code: ({ children }) => <code className="bg-white/10 text-pink-300 rounded px-1.5 py-0.5 text-xs">{children}</code>,
                                                pre: ({ children }) => <pre className="bg-black/40 p-3 rounded-lg overflow-x-auto my-2 text-xs">{children}</pre>,
                                                a: ({ children, href }) => <a href={href} target="_blank" rel="noopener noreferrer" className="text-pink-400 underline underline-offset-2 hover:text-orange-400">{children}</a>,
                                            }}
                                        >
                                            {message?.content}
                                        </ReactMarkdown>

                                        {isLoading && index === messages?.length - 1 && message?.role === "assistant" && (
                                            <div className='flex flex-row items-center gap-1.5'>
                                                {Array(3).fill(0).map((_, idx) => (
                                                    <motion.span
                                                        animate={{
                                                            y: [0, -5, 0, 0],
                                                            opacity: [0.5, 1, 0.5, 0.5],
                                                        }}
                                                        transition={{
                                                            duration: 1.2,
                                                            repeat: Infinity,
                                                            ease: "easeInOut",
                                                            delay: idx * 0.15,
                                                            times: [0, 0.3, 0.6, 1],
                                                        }}
                                                        key={idx}
                                                        className="h-1.75 w-1.75 rounded-full bg-[#ffffff]"
                                                    />
                                                ))}
                                            </div>
                                        )}

                                        {isTyping && index === messages?.length - 1 && message?.role === "assistant" && (
                                            <span className="inline-block w-1.5 h-4 ml-1 bg-[#ffffff] animate-pulse align-middle rounded-sm" />
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    {/* Input Area */}
                    <div className="p-4">
                        <div className="bg-[#14141499] border border-white/10 rounded-[22px] focus-within:border-pink-500/50 transition-colors px-4 py-3 relative focus-within:shadow-[0_0_10px_rgba(236,72,153,0.2),0_0_10px_rgba(236,72,153,0.15)]">

                            <AnimatePresence mode="wait">
                                {showTopics && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.96 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.96 }}
                                        className="absolute bottom-full mb-2 left-0 w-full rounded-4xl bg-[#1c101899] backdrop-blur-md border border-pink-600/20 z-50 p-3 shadow-[0_0_10px_rgba(236,72,153,0.2),0_0_10px_rgba(236,72,153,0.15)] overflow-y-auto transition-all"
                                    >

                                        {!activeCategory ? (
                                            <motion.div
                                                key="categories"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                transition={{ duration: 0.25 }}
                                                className='flex flex-col gap-2'
                                            >
                                                {topicCategories.map((category) => (
                                                    <button
                                                        key={category.title}
                                                        onClick={() => {
                                                            setShowAllQuestions(false);
                                                            setActiveCategory(category);
                                                        }}
                                                        className="w-full flex items-center justify-between px-3 py-2 text-sm text-pink-600 font-medium font-instrumentSans border border-pink-400/20 rounded-l-full rounded-r-full hover:scale-101 transition will-change-transform hover:bg-pink-600/10"
                                                    >
                                                        {category.title}
                                                    </button>
                                                ))}
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                key="questions"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                transition={{ duration: 0.25 }}
                                            >
                                                <div className="flex items-center justify-between pt-0">
                                                    <button onClick={() => setActiveCategory(null)} className="text-xs text-pink-600 hover:underline mb-2">← Back to Categories</button>
                                                </div>

                                                <div data-lenis-prevent className="max-h-80 space-y-2 flex flex-col gap-1">
                                                    {activeCategory?.questions?.slice(0, showAllQuestions ? undefined : 3).map((question) => (
                                                        <button key={question} onClick={() => handleTopicQuestion(question)} className="w-full text-left px-3 py-2 rounded-lg font-medium leading-relaxed text-gray-300 hover:text-white transition border border-pink-600/20 bg-pink-600/10 hover:bg-pink-600/30 hover:scale-101 transform-gpu will-change-transform">
                                                            {question}
                                                        </button>
                                                    ))}
                                                </div>

                                                <button onClick={() => setShowAllQuestions(prev => !prev)} className="text-xs text-pink-600 hover:underline pl-2">
                                                    {showAllQuestions ? "Show Less" : "Show More"}
                                                </button>
                                            </motion.div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>


                            <textarea
                                value={msg}
                                onChange={(e) => setMsg(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSendMsg();
                                    }
                                }}
                                onInput={(e) => {
                                    e.target.style.height = "auto";
                                    e.target.style.height = `${Math.min(e.target.scrollHeight, 96)}px`
                                }}
                                placeholder="Ask me anything..."
                                rows={1}
                                className="w-full resize-none bg-transparent outline-none text-sm text-white placeholder:text-gray-500 leading-normal"
                            />
                            <div className="flex items-center justify-between">

                                <button onClick={() => { setShowTopics(prev => !prev); setActiveCategory(null); }} className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition">
                                    <BsStars size={14} /> Topics
                                </button>

                                <button
                                    onClick={handleSendMsg}
                                    className={`w-6 h-6 md:h-7 md:w-7 p-1 rounded-full bg-linear-to-r from-pink-500 to-orange-500 flex items-center justify-center text-white shadow-lg shadow-pink-500/20 hover:scale-105 transition ${!msg && "opacity-20"}`}
                                >
                                    <FiArrowUp size={16} className='text-black' />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default Chatbot;