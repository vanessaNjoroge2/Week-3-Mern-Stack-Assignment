// src/pages/Home.jsx
import React from "react";
import Card from "../components/Card";

const Home = () => {
  return (
    <div className="max-w-4xl mx-auto mt-12 space-y-6">
      {/* Welcome Card */}
      <Card title="🌸 Welcome to Week3 React App!">
        <p className="text-gray-800 dark:text-gray-200 leading-relaxed">
          Explore the features of this app:
        </p>
        <ul className="list-disc list-inside mt-2 text-gray-700 dark:text-gray-300 space-y-1">
          <li>Reusable React components with props</li>
          <li>State management with <strong>useState</strong> and <strong>useContext</strong></li>
          <li>Task Manager with CRUD operations</li>
          <li>API integration with loading and error states</li>
          <li>Responsive layout and cute design using Tailwind CSS</li>
        </ul>
      </Card>

      {/* Cute info Card */}
      <Card title="💡 Tip">
        <p className="text-gray-700 dark:text-gray-300">
          Use the 🌞 / 🌙 button in the navbar to toggle light/dark mode and see the theme change instantly! Your preference is saved locally.
        </p>
      </Card>
    </div>
  );
};

export default Home;
