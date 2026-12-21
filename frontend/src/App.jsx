import About from './components/About/About'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import Home from './components/Home/Home'
import Projects from './components/Projects/Projects'
import Skills from './components/Skills/Skills'
import './index.css'
import FluidCursor from './utils/FluidCursor'
import Journey from './components/Journey/Journey'
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { useEffect, useState } from 'react'
import { ReactLenis } from "lenis/react";
import { Helmet } from "react-helmet-async";
import ParticleCanvas from './utils/ParticleCanvas'
import { BiSolidComment } from "react-icons/bi";
import ScrollToTop from './utils/ScrollToTop'
import { ContactModal } from './modals/ContectModal'
import Chatbot from './modals/Chatbot'
import { IoChatboxEllipsesOutline, IoClose } from 'react-icons/io5'
import { useRef } from 'react'

function App() {

  const [showIntro, setShowIntro] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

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

  useEffect(() => {

    const introTimer = setTimeout(() => {
      setShowIntro(false); // start logo move animation
    }, 1500);

    const contentTimer = setTimeout(() => {
      setShowContent(true); // render rest of website
    }, 1400); // wait for animation to finish

    return () => {
      clearTimeout(introTimer);
      clearTimeout(contentTimer);
    };

  }, []);


  const nameLeft = ["K", "A", "P", "I", "L"];
  const nameRight = ["A", "D", "H", "I", "K", "A", "R", "I"];

  // Variants for letters
  const letterVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.5 } },
  };

  // Variant for parent to stagger children
  const parentVariant = {
    visible: { transition: { staggerChildren: 0.1 } },
    exit: { opacity: 0, transition: { staggerChildren: 0.05, staggerDirection: -1 } },
  };

  return (
    <>
      <Helmet>
        <title>Kapil Adhikari | Full Stack Developer</title>

        <meta
          name="description"
          content="Portfolio of Kapil Adhikari - MERN Stack and React Developer."
        />

        <meta
          name="keywords"
          content="Kapil Adhikari, MERN Developer, React Developer"
        />
      </Helmet>


      <FluidCursor />
      <ReactLenis
        options={{
          duration: 1.5,
          smoothWheel: true,
          anchors: true,
        }}
        className='h-dvh overflow-y-auto overflow-x-hidden relative'
      >

        <ParticleCanvas />

        <LayoutGroup id="layout">
          <AnimatePresence >
            {showIntro && (
              <motion.div
                className="fixed inset-0 bg-black flex items-center justify-center px-4 md:px-70 z-999"
                initial={{ opacity: 1 }}
                animate={{ opacity: 1, backgroundColor: "transparent" }}
              >

                {/* Center Logo */}
                <div className='justify-center items-center flex relative'>

                  {/* Left letters */}
                  <motion.div
                    className="flex flex-row gap-2 sm:gap-4 justify-center md:items-center items-end absolute lg:-left-80 md:-left-70 -top-40 md:top-1/12 font-instrumentSans"
                    variants={parentVariant}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    duration={1}
                  >
                    {nameLeft.map((char, i) => (
                      <motion.span
                        key={i}
                        className="text-white/50 text-4xl md:text-3xl lg:text-4xl font-normal "
                        variants={letterVariant}
                      >
                        {char}
                      </motion.span>
                    ))}
                  </motion.div>

                  {/* Image */}
                  <motion.img
                    layout
                    layoutId="logo"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    src="/KA.webp"
                    className="w-13 h-13 object-contain"
                    initial={{ scale: 5 }}
                    transition={{
                      duration: 1.2,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />

                  {/* Right letters */}
                  <motion.div
                    className="flex flex-row gap-1 h-full sm:gap-2 md:gap-4 justify-center items-center absolute lg:-right-100 md:-right-90 -bottom-40 md:bottom-1/12 font-instrumentSans"
                    variants={parentVariant}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    duration={1}
                  >
                    {nameRight.map((char, i) => (
                      <motion.span
                        key={i}
                        className="text-white/50 text-4xl md:text-3xl lg:text-4xl font-normal"
                        variants={letterVariant}
                      >
                        {char}
                      </motion.span>
                    ))}
                  </motion.div>

                </div>


              </motion.div>
            )}
          </AnimatePresence>
          <Header showIntro={showIntro} showContent={showContent} setIsContactOpen={setIsContactOpen} />
        </LayoutGroup>


        {showContent && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <main>
              <section id="home" className='scroll-mt-21'>
                <Home />
              </section>

              <section id="about" className='scroll-mt-21'>
                <About setIsContactOpen={setIsContactOpen} />
              </section>

              <section id="journey" className='scroll-mt-21'>
                <Journey />
              </section>

              <section id="skills" className='scroll-mt-21'>
                <Skills />
              </section>

              <section id="projects" className='scroll-mt-21'>
                <Projects />
              </section>
            </main>

            <div className='fixed bottom-6 right-8 z-50 flex flex-col gap-4 items-center'>
              <ScrollToTop />

              <div className='relative' ref={wrapperRef}>

                <Chatbot
                  isOpen={isChatbotOpen}
                  onClose={() => setIsChatbotOpen(false)}
                  wrapperRef={wrapperRef}
                />


                <motion.button
                  title={isChatbotOpen ? "Close chat" : "Chat with me"}
                  aria-label={isChatbotOpen ? "Close chatbot" : "Open chatbot"}
                  aria-expanded={isChatbotOpen}
                  aria-controls="portfolio-chatbot"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsChatbotOpen(!isChatbotOpen);
                  }}
                  whileHover={{ scale: 1.12, rotate: 5 }}
                  whileTap={{ scale: 0.88, rotate: -5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="h-12.5 w-12.5 md:h-13.5 md:w-13.5 flex items-center justify-center bg-linear-to-r from-pink-500 to-orange-500 text-white rounded-full cursor-pointer relative z-50 shadow-lg shadow-pink-500/30"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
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
                    </motion.span>
                  </AnimatePresence>
                </motion.button>

              </div>
            </div>

            <Footer showContent={showContent} />
          </motion.div>
        )}
      </ReactLenis>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </>
  )
}

export default App
