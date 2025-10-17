Week 3 React Assignment
🌟 Overview

This is a React + Tailwind CSS + Vite project demonstrating the usage of React components, state management, hooks, routing, and API integration. The app consists of three main pages:

Home – A landing page introducing the project.

Tasks – A simple task manager using local storage to store tasks.

API Data – Fetches and displays data from an external API with search functionality.

🛠 Features

React Router v6 for page navigation.

Reusable Card and Button components for consistent UI.

LocalStorage Hook to persist tasks.

API Integration to fetch and filter posts.

Responsive Design using Tailwind CSS.

Dark Mode Ready (optional support with Tailwind classes).

💻 Tech Stack

Frontend: React 18, Vite

Styling: Tailwind CSS

State Management: React Hooks (useState, useEffect)

Routing: react-router-dom v6

API: JSONPlaceholder API (for ApiData.jsx)

Utilities: Custom useLocalStorage hook

🚀 Installation & Setup

Clone the repository

git clone <your-repo-url>
cd week3-assignment


Install dependencies

npm install


Start the development server

npm run dev


Open your browser
The app should now be running at http://localhost:5173

📂 Project Structure

week3-assignment/
├─ src/
│  ├─ components/
│  │  ├─ Card.jsx
│  │  └─ Button.jsx
│  ├─ pages/
│  │  ├─ Home.jsx
│  │  ├─ Tasks.jsx
│  │  └─ ApiData.jsx
│  ├─ hooks/
│  │  └─ useLocalStorage.js
│  ├─ api/
│  │  └─ fetchData.js
│  ├─ App.jsx
│  └─ main.jsx
├─ package.json
└─ tailwind.config.js


🎨 Design

Modern card-based layout for content sections.

Responsive input fields, buttons, and grids.

Hover effects and transitions for interactive elements.

Easily customizable via Tailwind classes.

🔗 Usage

Navigate between pages using the menu in the Layout component.

Add, complete, and delete tasks in the Task Manager.

Search posts in the API Data page.

⚡ Future Improvements

Add user authentication for tasks.

Integrate more complex API endpoints.

Add dark/light mode toggle functionality.

Add animations for task addition/removal.
