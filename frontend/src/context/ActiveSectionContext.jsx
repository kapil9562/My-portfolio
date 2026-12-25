import useActiveSection from "../hooks/useActiveSection";
import { ActiveSectionContext } from "./context";


export const ActiveSectionProvider = ({ children }) => {
    const activeSection = useActiveSection();

    return (
        <ActiveSectionContext.Provider value={activeSection}>
            {children}
        </ActiveSectionContext.Provider>
    );
};
