import Navbar from "@/components/Navbar";
import React from "react";
import LeftSidebar from "@/components/LeftSidebar";

async function layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="flex">
        <LeftSidebar />
        <div className="w-3/5 py-3">{children}</div>
        <div className="w-1/5">3</div>
      </div>
    </>
  );
}

export default layout;
