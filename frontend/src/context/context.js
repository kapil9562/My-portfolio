import { createContext, useContext } from "react";

export const ActiveSectionContext = createContext();
export const useActiveSectionContext = () => useContext(ActiveSectionContext);