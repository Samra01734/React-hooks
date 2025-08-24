import React, { createContext, useState } from "react";

// 🔹 Context create
export const AppContext = createContext();

const ContextProvider = ({ children }) => {
  const [user, setUser] = useState("Samra Muqaddas");
  const [theme, setTheme] = useState("light");

  return (
    <AppContext.Provider value={{ user, setUser, theme, setTheme }}>
      {children}
    </AppContext.Provider>
  );
};

export default ContextProvider;
