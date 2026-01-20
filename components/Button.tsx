import React from "react";

function Button({ children }: { children?: React.ReactNode }) {
  return (
    <div>
      <button className="flex w-full items-center justify-center gap-3 rounded-md border border-accent/70 px-4 py-2.5 text-sm text-white/90 hover:bg-white/5 transition">
        {children}
      </button>
    </div>
  );
}

export default Button;
