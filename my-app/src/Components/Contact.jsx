import React, { useContext } from "react";
import { AppContext } from "../context/appContext";   // ✅ correct path

const Contact = () => {
  const phone = useContext(AppContext);

  return (
    <div>
      <h2>Contact of Sam**</h2>
      <h3>Phone: {phone}</h3>
    </div>
  );
};

export default Contact;
