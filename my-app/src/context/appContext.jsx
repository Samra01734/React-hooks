import { createContext } from "react";

// context create
export const AppContext = createContext();

const ContextProvider = (props) => {
  const phone = "1234567890"; // value to share

  return (
    <AppContext.Provider value={phone}>
      {props.children}
    </AppContext.Provider>
  );
};

export default ContextProvider;
