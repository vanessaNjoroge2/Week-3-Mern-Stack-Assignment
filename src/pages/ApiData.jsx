// src/pages/ApiData.jsx
import React, { useEffect, useState } from 'react';
import { fetchPosts } from '../api/fetchData';
import Card from '../components/Card';

const ApiData = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [expandedIds, setExpandedIds] = useState([]); // Track which posts are expanded

  useEffect(() => {
    fetchPosts()
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = data.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const toggleExpand = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <Card title="API Data">
      {/* Search Box */}
      <input
        type="text"
        placeholder="Search by title..."
        className="border p-2 mb-4 w-full rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Loading State */}
      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.slice(0, 20).map((post) => {
            const isExpanded = expandedIds.includes(post.id);
            const text = isExpanded ? post.body : post.body.slice(0, 100) + '...';

            return (
              <div
                key={post.id}
                className="border rounded-lg p-4 shadow hover:shadow-lg transition duration-300 bg-white dark:bg-gray-800"
              >
                <h4 className="font-bold mb-2 capitalize">{post.title}</h4>
                <p className="text-gray-700 dark:text-gray-200 mb-2">{text}</p>
                <button
                  onClick={() => toggleExpand(post.id)}
                  className="text-blue-600 dark:text-blue-400 font-semibold text-sm"
                >
                  {isExpanded ? 'Show Less' : 'Read More'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
};

export default ApiData;
