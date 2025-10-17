// src/components/Footer.jsx
import React from 'react';

const Footer = () => (
  <footer className="p-4 bg-gray-800 text-white text-center mt-8">
    <p>&copy; {new Date().getFullYear()} My React App. All rights reserved.</p>
  </footer>
);

export default Footer;
