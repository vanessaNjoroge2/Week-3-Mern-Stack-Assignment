// src/components/Button.jsx
import React from 'react';

// Button component with variants
const Button = ({ variant = "primary", children, onClick }) => {
  const base = "px-4 py-2 rounded font-semibold transition duration-300";
  const styles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-300 text-black hover:bg-gray-400",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button onClick={onClick} className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  );
};

export default Button;
