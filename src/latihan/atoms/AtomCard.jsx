import React from "react";

function AtomCard({ children, className = "" }) {
  return (
    <div
      className={`bg-neutral-100 p-4 rounded-md shadow-lg ${className}`}
    >
      {children}
    </div>
  );
}

export default AtomCard;