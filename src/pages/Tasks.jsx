// src/pages/Tasks.jsx
import React, { useState } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import { useLocalStorage } from '../hooks/useLocalStorage';

const Tasks = () => {
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('All');

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
    setInput('');
  };

  const toggleComplete = (id) =>
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

  const deleteTask = (id) =>
    setTasks(tasks.filter(t => t.id !== id));

  const filteredTasks =
    filter === 'All' ? tasks :
    filter === 'Active' ? tasks.filter(t => !t.completed) :
    tasks.filter(t => t.completed);

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <Card title="📝 Task Manager">
        <div className="flex flex-col md:flex-row gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <Button onClick={addTask} className="md:w-auto">Add Task</Button>
        </div>

        <div className="flex gap-2 mb-4 justify-center md:justify-start">
          {['All', 'Active', 'Completed'].map(f => (
            <Button
              key={f}
              variant={filter === f ? 'primary' : 'secondary'}
              onClick={() => setFilter(f)}
            >
              {f}
            </Button>
          ))}
        </div>

        <ul className="space-y-2">
          {filteredTasks.map(task => (
            <li key={task.id} className="flex justify-between items-center p-2 border rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition">
              <span className={`${task.completed ? "line-through text-gray-400" : ""}`}>
                {task.text}
              </span>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => toggleComplete(task.id)}>
                  {task.completed ? 'Undo' : 'Done'}
                </Button>
                <Button variant="danger" onClick={() => deleteTask(task.id)}>Delete</Button>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
};

export default Tasks;
