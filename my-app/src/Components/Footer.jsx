import React, { useContext } from "react";
import { AppContext } from "./ContextProvider";

const Footer = () => {
  const { theme, setTheme } = useContext(AppContext);

  return (
    <footer>
      <h2>🔻 Footer Component</h2>
      <p>Theme is: {theme}</p>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme
      </button>
    </footer>
  );
};

export default Footer;
