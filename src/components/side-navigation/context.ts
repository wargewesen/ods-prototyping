import { createContext, useContext } from 'react';

/** Shares the side navigation's Expanded state with its items (Figma "NavExpanded"). */
export const SideNavContext = createContext<{ navExpanded: boolean }>({ navExpanded: true });
export const useSideNav = () => useContext(SideNavContext);
