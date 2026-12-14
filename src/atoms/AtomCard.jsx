
import React from "react";

const AtomCard = ({ children, className }) => {
  return (
    <div className={`bg-white border rounded shadow p-4 ${className || ""}`}>
      {children}
    </div>
  );
};

export default AtomCard;
