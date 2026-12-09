import React from "react";

function AtomInput({ type = "text", ...props }) {
  return (
    <input
      type={type}
      {...props}
      className={`w-[170px] h-[35px] border border-gray-400 rounded-md px-2 text-sm ${props.className ?? ""}`}
    />
  );
}

export default AtomInput;