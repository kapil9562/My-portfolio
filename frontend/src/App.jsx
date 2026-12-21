import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import './index.css'
import FluidCursor from './utils/FluidCursor'
import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from 'react'
import { ReactLenis } from "lenis/react";
import ParticleCanvas from './utils/ParticleCanvas'
import { ContactModal } from './modals/ContectModal'
import Intro from './utils/Intro'
import { Outlet, useLocation } from 'react-router-dom'

function App() {

  const [isContactOpen, setIsContactOpen] = useState(false);

  const [ready, setReady] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const onLoad = async () => {

      await document.fonts.ready;

      requestAnimationFrame(() => {
        setTimeout(() => {
          setReady(true);
        }, 2000);
      });
    };

    if (document.readyState === "complete") {
      onLoad();
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    return () => window.removeEventListener("load", onLoad);
  }, []);

  if (!ready && location?.pathname === "/") {
    return (
      <AnimatePresence>
        <Intro />
      </AnimatePresence>
    )
  }

  return (
    <>
    <FluidCursor />
    <ReactLenis
      options={{
        duration: 1.5,
        smoothWheel: true,
        anchors: true,
      }}
      className='h-dvh overflow-y-auto overflow-x-hidden relative'
    >

      <FluidCursor />
      <ParticleCanvas />

      <div>
        <Header setIsContactOpen={setIsContactOpen} />

        <main>
          <Outlet />
        </main>

        <Footer />

        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
        />
      </div>
    </ReactLenis>
</>
  )
}

export default App
