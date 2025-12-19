


import { useState } from "react";
import { useBlog } from "../context/BlogContext";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AllBlogsPage() {
  const { blogs, saveBlog, savedIds } = useBlog(); 

  const activeBlogs = blogs.filter(b => !b.deleted); 

  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [page, setPage] = useState(1);
  const limit = 5;

  const categories = [...new Set(activeBlogs.map(b => b.category))];

  const filtered = activeBlogs.filter(b => {
    const s = b.title.toLowerCase().includes(search.toLowerCase());
    const c = filterCategory ? b.category === filterCategory : true;
    return s && c;
  });

  const totalPages = Math.ceil(filtered.length / limit);
  const start = (page - 1) * limit;
  const visible = filtered.slice(start, start + limit);

  return (
    <>
      <Navbar />

      <div className="bg-gray-600 min-h-screen">
        <div className="px-6 py-8 max-w-4xl mx-auto">
          <h1 className="text-3xl text-white text-center font-bold mb-4">Latest Blogs</h1>

        
          <div className="flex lg:gap-4 md:gap-4 mb-4 gap-2">
            <input
              type="text"
              placeholder="Search..."
              className="border rounded p-1 lg:p-2 md:p-2 flex-1 font-semibold bg-gray-200"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            />

            <select
              className="border p-1 lg:p-2 md:p-2 rounded bg-gray-200 font-semibold"
              value={filterCategory}
              onChange={(e) => { setFilterCategory(e.target.value); setPage(1); }}
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

  

        
{filtered.length === 0 ? (
  <p className="text-center text-white text-lg mt-10 font-semibold bg-red-500 py-3 rounded-md">
    😔 No Results Found
  </p>
) : (
  visible.map((b) => {
    const isSaved = savedIds.includes(b.id);
    return (
      <div key={b.id} className="bg-gray-400 rounded-xl shadow p-4 mb-4 hover:shadow-lg">
        <img src={b.image} className="w-full h-52 object-cover rounded mb-2" />

        <h2 className="text-xl font-bold">{b.title}</h2>
        <p className="text-white font-semibold text-sm mb-2">
          {b.author} • {new Date(b.publishDate).toLocaleDateString()}
        </p>

        <p className="text-gray-700 mb-3">
          {b.description.slice(0, 120)}...
        </p>

        <div className="flex items-center gap-2">
          <Link
            className="px-3 py-1 bg-blue-400 hover:bg-blue-500 text-white rounded"
            to={`/blog/${b.id}`}
          >
            Read More
          </Link>

          <button
            onClick={() => saveBlog(b.id)}
            disabled={isSaved}
            className={`px-3 py-1 rounded ${
              isSaved
                ? "bg-gray-500 cursor-not-allowed text-red-600 font-semibold"
                : "bg-green-400 hover:bg-green-500 text-white font-semibold"
            }`}
          >
            {isSaved ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    );
  })
)}


      
          {filtered.length > limit && (
            <div className="flex items-center gap-2 mt-4">
              <button
                className="px-3 py-1 bg-gray-400 rounded disabled:bg-gray-200"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                Prev
              </button>

              <span className="text-gray-900 font-bold">{page} / {totalPages}</span>

              <button
                className="px-3 py-1 bg-gray-400 rounded disabled:bg-gray-200"
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}
