import { createContext } from "react";

export const ToggleContext = createContext({
  isToggle: false,
  setToggle: () => {},
});
