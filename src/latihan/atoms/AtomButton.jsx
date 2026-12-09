import React from "react";

const variants = {
  primary: "bg-[#299e91]",
  secondary: "bg-neutral-700",
  danger: "bg-red-600",
};

function AtomButton({
  children,
  type = "button",
  variant = "primary",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      {...props}
      className={`
        px-7 py-2
        rounded-md
        text-white
        text-sm
        ${variants[variant] ?? variants.primary}
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export default AtomButton;