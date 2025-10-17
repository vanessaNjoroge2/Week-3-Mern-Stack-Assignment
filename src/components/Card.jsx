// src/components/Card.jsx
import React from "react";

const Card = ({ title, children }) => {
  return (
    <div className="p-6 rounded-xl shadow-lg bg-pink-50 dark:bg-gray-700 transition-colors duration-500">
      <h2 className="text-xl font-bold mb-2 text-pink-600 dark:text-yellow-300">{title}</h2>
      <div>{children}</div>
    </div>
  );
};

export default Card;
