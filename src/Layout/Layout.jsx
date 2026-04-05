import React, { useEffect, useRef } from "react";
import { useLocation, Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import "./Layout.css";

export default function Layout() {
  const { pathname } = useLocation();
  const contentRef = useRef(null);

  useEffect(() => {
    contentRef.current?.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app-container">
      <Navbar />
      <div className="content" ref={contentRef}>
        <Outlet />
      </div>
    </div>
  );
}