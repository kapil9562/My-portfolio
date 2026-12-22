import { lazy, Suspense, useEffect, useState } from 'react'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import './index.css'
const FluidCursor = lazy(() => import('./utils/FluidCursor'))
import { AnimatePresence } from "framer-motion";
import { ReactLenis } from "lenis/react";
import ParticleCanvas from './utils/ParticleCanvas'
const ContactModal = lazy(() =>
  import("./modals/ContectModal").then(m => ({
    default: m.ContactModal
  }))
);
import Intro from './utils/Intro'
import { Outlet, useLocation } from 'react-router-dom'

function App() {

  const [isContactLoaded, setIsContactLoaded] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const [ready, setReady] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const onLoad = async () => {

      await document.fonts.ready;

      requestAnimationFrame(() => {
        setTimeout(() => {
          setReady(true);
        }, 1500);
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
      <Suspense fallback={null}>
        <FluidCursor />
      </Suspense>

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
          <Header
            setIsContactOpen={(open) => {
              if (open) setIsContactLoaded(true);
              setIsContactOpen(open);
            }}
          />

          <main>
            <Outlet context={{
              setIsContactOpen: (open) => {
                if (open) setIsContactLoaded(true);
                setIsContactOpen(open);
              }
            }} />
          </main>

          <Footer />

          {isContactLoaded && (
            <Suspense fallback={null}>
              <ContactModal
                isOpen={isContactOpen}
                onClose={() => setIsContactOpen(false)}
              />
            </Suspense>
          )}

        </div>
      </ReactLenis>
    </>
  )
}

export default App
