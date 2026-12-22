import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import Home from '../components/Home/Home'
const About = lazy(() => import("../components/About/About"));
const Journey = lazy(() => import("../components/Journey/Journey"));
const Skills = lazy(() => import("../components/Skills/Skills"));
const Projects = lazy(() => import("../components/Projects/Projects"));
import ScrollToTop from '../utils/ScrollToTop'
const Chatbot = lazy(() => import("../modals/Chatbot"));
import { m, AnimatePresence } from "framer-motion";
import { IoChatboxEllipsesOutline, IoClose } from 'react-icons/io5'

const HomePage = () => {
    const [isChatbotOpen, setIsChatbotOpen] = useState(false);
    const [isChatbotLoaded, setIsChatbotLoaded] = useState(false);

    const handleChatbot = () => {
        setIsChatbotLoaded(true);
        setIsChatbotOpen(prev => !prev);
    };

    const wrapperRef = useRef();

    useEffect(() => {
        const handleOutsideClick = (e) => {
            if (wrapperRef?.current && !wrapperRef?.current?.contains(e?.target)) {
                setIsChatbotOpen(false);
            }
        }

        if (isChatbotOpen) document.addEventListener('mousedown', handleOutsideClick)

        return () => document.removeEventListener('mousedown', handleOutsideClick)
    }, [isChatbotOpen, wrapperRef]);


    return (
        <div>
            <section id="home" className="scroll-mt-21">
                <Home />
            </section>

            <section id="about" className="scroll-mt-21">
                <Suspense fallback={null}>
                    <About />
                </Suspense>
            </section>

            <section id="journey" className="scroll-mt-21">
                <Suspense fallback={null}>
                    <Journey />
                </Suspense>
            </section>

            <section id="skills" className="scroll-mt-21">
                <Suspense fallback={null}>
                    <Skills />
                </Suspense>
            </section>

            <section id="projects" className="scroll-mt-21">
                <Suspense fallback={null}>
                    <Projects />
                </Suspense>
            </section>

            {/* Chatbot */}

            <div className='fixed bottom-6 right-8 z-50 flex flex-col gap-4 items-center'>
                <ScrollToTop />

                <div className='relative' ref={wrapperRef}>

                    {isChatbotLoaded && (
                        <Suspense fallback={null}>
                            <Chatbot
                                isOpen={isChatbotOpen}
                                onClose={() => setIsChatbotOpen(false)}
                            />
                        </Suspense>
                    )}

                    <m.button
                        title={isChatbotOpen ? "Close chat" : "Chat with me"}
                        aria-label={isChatbotOpen ? "Close chatbot" : "Open chatbot"}
                        aria-expanded={isChatbotOpen}
                        aria-controls="portfolio-chatbot"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleChatbot();
                        }}
                        whileHover={{ scale: 1.12, rotate: 5 }}
                        whileTap={{ scale: 0.88, rotate: -5 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                        className="h-12.5 w-12.5 md:h-13.5 md:w-13.5 flex items-center justify-center bg-linear-to-r from-pink-500 to-orange-500 text-white rounded-full cursor-pointer relative z-50 shadow-lg shadow-pink-500/30"
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            <m.span
                                key={isChatbotOpen ? "close" : "chat"}
                                initial={{ opacity: 0, scale: 0.4, rotate: -90 }}
                                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                exit={{ opacity: 0, scale: 0.4, rotate: 90 }}
                                transition={{ duration: 0.2 }}
                                className="flex items-center justify-center"
                            >
                                {isChatbotOpen ? (
                                    <IoClose className="h-6 w-6 md:h-7 md:w-7" />
                                ) : (
                                    <IoChatboxEllipsesOutline className="h-6 w-6 md:h-7 md:w-7" />
                                )}
                            </m.span>
                        </AnimatePresence>
                    </m.button>

                </div>
            </div>
        </div>
    )
}

export default HomePage