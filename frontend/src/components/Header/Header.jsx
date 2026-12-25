
import { useState } from "react";
import { Link } from "react-router-dom";
import { m } from "framer-motion";
import { logoTransition } from "../../animation";
import { useActiveSectionContext } from "../../context/context";

const tabs = ["/#home", "/#about", "/#journey", "/#skills", "/#projects"];

const menuVariants = {
    closed: {
        opacity: 0,
        scale: 0.96,
        y: -8,
        transition: { duration: 0.18, ease: "easeOut" },
    },
    open: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.22, ease: "easeOut" },
    },
};

function Header({ setIsContactOpen }) {
    const [isOpen, setIsOpen] = useState(false);
    const activeSection = useActiveSectionContext();

    const handleContact = () => {
        setIsOpen(false);
        setIsContactOpen(true);
    };

    const isActive = (path) => activeSection === path.replace("/", "");

    return (
        <header className="sticky top-0 z-40 w-full">
            <nav className="flex h-15 md:h-21 items-center justify-between px-5 py-2 lg:px-20 xl:px-40 bg-black/30 backdrop-blur-sm">

                {/* Logo */}
                <Link to="/#home" aria-label="Go to home">
                    <m.img
                        layoutId="logo"
                        transition={logoTransition}
                        src="/KA.webp"
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        alt="Kapil Adhikari logo"
                        className="h-13 w-13 object-contain"
                    />
                </Link>

                {/* Desktop navigation */}
                <div className="hidden md:flex items-center gap-10 text-base font-medium">

                    <div className="flex gap-6">
                        {tabs.map((path) => (
                            <a
                                key={path}
                                href={path}
                                className={`relative inline-block font-instrumentSans tracking-wide capitalize text-[#F5EBFA]
                                    after:absolute after:bottom-0 after:left-0 after:h-0.5
                                    after:bg-orange-500 after:transition-[width] after:duration-300
                                    ${isActive(path)
                                        ? "text-orange-500 after:w-full"
                                        : "after:w-0 hover:text-orange-500 hover:after:w-full"
                                    }`}
                            >
                                {path.replace("/#", "")}
                            </a>
                        ))}
                    </div>

                    <button
                        type="button"
                        title="Contact me"
                        aria-label="Talk with me"
                        onClick={handleContact}
                        className="rounded-lg border-2 border-[#F83C90]
                            bg-linear-to-r from-pink-500 to-orange-500
                            px-3 py-1.5 text-sm text-white font-instrumentSans
                            transition-transform duration-200
                            hover:scale-[1.02] active:scale-95"
                    >
                        LET'S TALK
                    </button>
                </div>

                {/* Mobile menu button */}
                <button
                    type="button"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                    title="Menu"
                    className="flex h-12 w-12 items-center justify-center rounded-full
                        hover:bg-[#6D430030] md:hidden"
                    onClick={() => setIsOpen((prev) => !prev)}
                >
                    <div className="flex h-8 w-10 flex-col justify-between p-1.5">
                        <span className={`h-0.5 w-full border-t-2 border-orange-300
                            transition-transform duration-200
                            ${isOpen ? "translate-y-2.25 rotate-45" : ""}`}
                        />

                        <span className={`h-0.5 w-full border-t-2 border-orange-300
                            transition-opacity duration-150
                            ${isOpen ? "opacity-0" : ""}`}
                        />

                        <span className={`h-0.5 w-full border-t-2 border-orange-300
                            transition-transform duration-200
                            ${isOpen ? "-translate-y-2.25 -rotate-45" : ""}`}
                        />
                    </div>
                </button>
            </nav>

            {/* Mobile dropdown */}
            <m.ul
                id="mobile-menu"
                initial="closed"
                animate={isOpen ? "open" : "closed"}
                variants={menuVariants}
                aria-hidden={!isOpen}
                style={{ pointerEvents: isOpen ? "auto" : "none" }}
                className="absolute right-5 top-15 z-50 flex w-50 origin-top-right
                    flex-col items-start justify-center rounded-xl
                    border border-gray-700 bg-black/50 backdrop-blur-sm text-white
                    shadow-md shadow-gray-800 md:hidden font-instrumentSans"
            >
                {tabs.map((path) => (
                    <li
                        key={path}
                        className="w-full border-b border-gray-700"
                    >
                        <a
                            href={path}
                            onClick={() => setIsOpen(false)}
                            tabIndex={isOpen ? 0 : -1}
                            className={`block w-full px-4 py-2 font-medium
                                ${isActive(path)
                                    ? "text-orange-400"
                                    : "hover:text-orange-500"
                                }`}
                        >
                            {path.replace("/#", "").toUpperCase()}
                        </a>
                    </li>
                ))}

                <li className="w-full px-4 py-2">
                    <button
                        type="button"
                        onClick={handleContact}
                        tabIndex={isOpen ? 0 : -1}
                        className="w-full text-left font-semibold hover:text-orange-500"
                    >
                        LET'S TALK
                    </button>
                </li>
            </m.ul>
        </header>
    );
}

export default Header;
