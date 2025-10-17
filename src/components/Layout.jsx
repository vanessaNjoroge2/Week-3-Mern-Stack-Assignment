// src/components/Layout.jsx
import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-800 transition-colors duration-500">
      {/* Navbar at top */}
      <Navbar />

      {/* Main content */}
      <main className="flex-grow max-w-5xl mx-auto p-4">{children}</main>

      {/* Footer at bottom */}
      <Footer />
    </div>
  );
};

export default Layout;
