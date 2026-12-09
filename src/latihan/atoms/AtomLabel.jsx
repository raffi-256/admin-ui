import React from "react";

function AtomLabel({ children, htmlFor, className = "" }) {
  return (
    <label
      htmlFor={htmlFor}
      className={`me-1 ${className}`}
    >
      {children}
    </label>
  );
}

export default AtomLabel;