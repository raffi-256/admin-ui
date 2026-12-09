import React from "react";

function AtomCard({ children, className = "" }) {
  return (
    <div className={`w-full p-0 ${className}`}>
      {children}
    </div>
  );
}

export default AtomCard;