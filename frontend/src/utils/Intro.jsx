import { motion } from "framer-motion";

const Intro = () => {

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
    )
}

export default Intro