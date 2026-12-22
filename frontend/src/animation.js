export const fadeUp = {
    hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export const fadeInRight = {
    hidden: { opacity: 0, x: 30, filter: "blur(8px)" },
    show: {
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1]
        }
    },
};

export const fadeIn = {
    hidden: { opacity: 0, filter: "blur(8px)" },
    show: { opacity: 1, filter: "blur(0px)", transition: { duration: 0.6 } },
};

export const Container = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.2,
        },
    },
};

export const slideInLeft = {
    hidden: { x: -200, opacity: 0, filter: "blur(8px)" },
    show: { x: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.6, ease: "easeOut" } },
};

export const slideInRight = {
    hidden: { x: 200, opacity: 0, filter: "blur(8px)" },
    show: { x: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.6, ease: "easeOut" } },
};

export const springUp = {
    hidden: { y: 50, opacity: 0, filter: "blur(8px)" },
    show: {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        transition: { type: "spring", stiffness: 100, damping: 10 }
    },
};

export const logoTransition = {
    layout: { type: "spring", stiffness: 160, damping: 24 },
    opacity: { duration: 0.6 },
};