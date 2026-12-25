import { useEffect, useState } from "react";

const tabs = ["home", "about", "journey", "skills", "projects"];

const useActiveSection = () => {
    const [activeSection, setActiveSection] = useState("#home");

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {

                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            a.boundingClientRect.top -
                            b.boundingClientRect.top
                    );

                if (!visible.length) return;

                const hash = `#${visible[0].target.id}`;

                setActiveSection(hash);
                window.history.replaceState(
                    window.history.state,
                    "",
                    `/${hash}`
                );
            },
            {
                threshold: 0,
                rootMargin: "-100px 0px -60% 0px",
            }
        );

        const observeSections = () => {
            tabs.forEach((id) => {
                const element = document.getElementById(id);

                if (element && !element.dataset.observed) {
                    observer.observe(element);
                    element.dataset.observed = "true";
                }
            });
        };

        observeSections();

        const mutationObserver = new MutationObserver(observeSections);

        mutationObserver.observe(document.body, {
            childList: true,
            subtree: true,
        });

        return () => {
            observer.disconnect();
            mutationObserver.disconnect();
        };
    }, []);

    return activeSection;
};

export default useActiveSection;