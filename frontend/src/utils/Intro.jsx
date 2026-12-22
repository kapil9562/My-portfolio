import { m } from "framer-motion";
import { logoTransition } from "../animation";
import { useEffect, useState } from "react";

const Intro = () => {

    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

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

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);


    return (
        <m.div
            className="fixed inset-0 bg-black flex items-center justify-center px-4 md:px-70 z-999"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1, backgroundColor: "transparent" }}
        >

            {/* Center Logo */}
            <div className='justify-center items-center flex relative'>

                {/* Left letters */}
                <m.div
                    className="flex flex-row gap-2 sm:gap-4 justify-center md:items-center items-end absolute lg:-left-80 md:-left-70 -top-20 md:top-1/12 font-instrumentSans"
                    variants={parentVariant}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    duration={1}
                >
                    {nameLeft.map((char, i) => (
                        <m.span
                            key={i}
                            className="text-white/50 text-2xl md:text-3xl lg:text-4xl font-normal "
                            variants={letterVariant}
                        >
                            {char}
                        </m.span>
                    ))}
                </m.div>

                {/* Image */}
                <m.img
                    layoutId="logo"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    src="/KA.webp"
                    className="w-13 h-13 object-contain"
                    initial={{ scale: isMobile ? 3 : 5, opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={logoTransition}
                />

                {/* Right letters */}
                <m.div
                    className="flex flex-row gap-1 h-full sm:gap-2 md:gap-4 justify-center items-center absolute lg:-right-100 md:-right-90 -bottom-20 md:bottom-1/12 font-instrumentSans"
                    variants={parentVariant}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    duration={1}
                >
                    {nameRight.map((char, i) => (
                        <m.span
                            key={i}
                            className="text-white/50 text-2xl md:text-3xl lg:text-4xl font-normal"
                            variants={letterVariant}
                        >
                            {char}
                        </m.span>
                    ))}
                </m.div>

            </div>


        </m.div>
    )
}

export default Intro