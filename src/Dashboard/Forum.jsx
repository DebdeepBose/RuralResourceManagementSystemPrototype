// src/components/Dashboard/Forum.jsx
import { useState } from "react";

export default function Forum() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    author: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setPosts([{ ...form, date: new Date().toLocaleDateString() }, ...posts]);
    setForm({ title: "", description: "", author: "" });
  };

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <h1 className="text-3xl font-bold text-green-800 mb-6">
        Community / Discussion Forum
      </h1>

      {/* Post Form */}
      <div className="bg-white rounded-xl shadow p-6 mb-10 max-w-2xl">
        <h2 className="text-xl font-semibold text-green-700 mb-4">
          Add a New Post
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Post Title"
            value={form.title}
            onChange={handleChange}
            className="p-2 border rounded-lg w-full focus:ring-2 focus:ring-green-400"
            required
          />
          <textarea
            name="description"
            placeholder="Description / Question"
            value={form.description}
            onChange={handleChange}
            className="p-2 border rounded-lg w-full focus:ring-2 focus:ring-green-400"
            rows={3}
            required
          ></textarea>
          <input
            type="text"
            name="author"
            placeholder="Your Name"
            value={form.author}
            onChange={handleChange}
            className="p-2 border rounded-lg w-full focus:ring-2 focus:ring-green-400"
          />
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-medium"
          >
            Post
          </button>
        </form>
      </div>

      {/* Posts List */}
      <div className="space-y-4 max-w-3xl">
        {posts.length === 0 ? (
          <p className="text-gray-600">No posts yet. Be the first to share!</p>
        ) : (
          posts.map((post, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow p-6">
              <h3 className="text-lg font-semibold text-green-700">{post.title}</h3>
              <p className="text-gray-700 mt-1">{post.description}</p>
              <p className="text-sm text-gray-500 mt-2">
                By {post.author || "Anonymous"} on {post.date}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
