

import { useEffect, useState } from "react";
import { useBlog } from "../context/BlogContext";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function SavedBlogsPage() {
  const { blogs, savedIds, unsaveBlog } = useBlog();
  const [savedBlogs, setSavedBlogs] = useState([]);

  useEffect(() => {
    setSavedBlogs(blogs.filter((b) => savedIds.includes(b.id)));
  }, [blogs, savedIds]);

  const handleUnsave = (id) => {
    unsaveBlog(id);
  };

  return (
    <>
      <Navbar />
      <div className="bg-gray-600 min-h-screen py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl text-white sm:text-3xl font-bold mb-6 text-center sm:text-left">
            Your Saved Blogs ({savedBlogs.length})
          </h1>

          {savedBlogs.length === 0 && (
            <p className="text-gray-300 font-semibold text-center text-xl">
              No saved blogs yet 🙂.
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedBlogs.map((b) => (
              <div
                key={b.id}
                className="bg-white border rounded-lg shadow hover:shadow-lg transition overflow-hidden flex flex-col"
              >
                <img
                  src={b.image}
                  alt={b.title}
                  className="w-full h-48 sm:h-56 md:h-64 object-cover"
                />

                <div className="p-4 flex-1 flex flex-col">
                  <h2 className="text-lg sm:text-xl font-bold mb-2 line-clamp-2">
                    {b.title}
                  </h2>

                  <p className="text-gray-500 text-sm mb-2">
                    {b.author} • {new Date(b.publishDate).toLocaleDateString()}
                  </p>

                  <p className="text-gray-700 text-sm mb-4 line-clamp-3 flex-1">
                    {b.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    <Link
                      to={`/blog/${b.id}`}
                      className="px-3 py-1 bg-blue-400 hover:bg-blue-500 text-white rounded transition"
                    >
                      Read More
                    </Link>

                    <button
                      onClick={() => handleUnsave(b.id)}
                      className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded transition"
                    >
                      Unsave
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
