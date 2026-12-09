import React from "react";

const TemplateCenter = ({ children }) => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-600 p-5">
      <div className="w-full max-w-sm">
        {children}
      </div>
    </main>
  );
};

export default TemplateCenter;