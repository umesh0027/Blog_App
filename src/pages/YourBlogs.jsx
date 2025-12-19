

import { useState } from "react";
import { useBlog } from "../context/BlogContext";
import { Link } from "react-router-dom";
import ConfirmModal from "../components/ConfirmModal";

export default function YourBlogs() {
  const { blogs, softDeleteBlog } = useBlog();

  const [limit, setLimit] = useState(5);
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  const categories = [...new Set(blogs.map((b) => b.category).filter(Boolean))];

  const handleDelete = (id) => {
    setDeleteId(id);
    setModalOpen(true);
  };

  const filtered = blogs
    .filter((b) => !b.deleted)
    .filter((b) => {
      const matchSearch = b.title.toLowerCase().includes(search.toLowerCase());
      const matchCat = filterCategory ? b.category === filterCategory : true;
      const matchStatus = filterStatus ? b.status === filterStatus : true;
      return matchSearch && matchCat && matchStatus;
    });

  const totalPages = Math.ceil(filtered.length / limit);
  const start = (page - 1) * limit;
  const visible = filtered.slice(start, start + limit);

  return (
    <div className="bg-gray-200 p-4 sm:p-10 mx-2 sm:mx-4 my-4 rounded-xl shadow min-h-screen">
      <h1 className="text-xl font-bold mb-4">Your Blogs</h1>

     
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by title..."
          className="border p-2 rounded-md font-semibold flex-1 bg-gray-300"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <select
          value={filterCategory}
          onChange={(e) => {
            setFilterCategory(e.target.value);
            setPage(1);
          }}
          className="border p-2 rounded-md bg-gray-400 hover:bg-gray-300 font-semibold"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          value={filterStatus}
          onChange={(e) => {
            setFilterStatus(e.target.value);
            setPage(1);
          }}
          className="border p-2 font-semibold rounded-md bg-gray-400 hover:bg-gray-300"
        >
          <option value="">All Status</option>
          <option value="Published">Published</option>
          <option value="Draft">Draft</option>
        </select>
      </div>

  
      <div className="flex flex-col sm:flex-row justify-between gap-2 mb-4 items-start sm:items-center">
        <p className="font-semibold text-sm sm:text-base">
          Showing {filtered.length} result(s)
          {filterCategory && ` in ${filterCategory}`}
        </p>

        <select
          value={limit}
          onChange={(e) => {
            setLimit(Number(e.target.value));
            setPage(1);
          }}
          className="border p-2 font-semibold rounded-md bg-gray-400 hover:bg-gray-300"
        >
          <option value={5}>5 per page</option>
          <option value={10}>10 per page</option>
        </select>
      </div>

   
      {filtered.length === 0 ? (
        <p className="text-gray-600 text-center py-6">No results found.</p>
      ) : (
        <>
      
          <table className="hidden md:table w-full border text-sm text-center">
            <thead>
              <tr className="bg-gray-300 border-b">
                <th className="p-2">Image</th>
                <th className="p-2">Title</th>
                <th className="p-2">Author</th>
                <th className="p-2">Category</th>
                <th className="p-2">Status</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>

            <tbody>
              {visible.map((b) => (
                <tr key={b.id} className="border-b">
                  <td className="p-2">
                    <img src={b.image} className="h-12 w-12 object-cover rounded" />
                  </td>
                  <td className="p-2 font-semibold">{b.title}</td>
                  <td className="p-2">{b.author || "-"}</td>
                  <td className="p-2">{b.category || "-"}</td>
                  <td className="p-2">{b.status}</td>
                  <td className="p-2 space-x-2">
                    <Link
                      to={`/edit/${b.id}`}
                      className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => !b.permanent && handleDelete(b.id)}
                      disabled={b.permanent}
                      className={`px-3 py-1 rounded text-white 
                        ${b.permanent 
                        ? "bg-red-300 cursor-not-allowed" 
                        : "bg-red-500 hover:bg-red-600"
                        }`}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        
          <div className="md:hidden space-y-4">
            {visible.map((b) => (
              <div key={b.id} className="bg-white p-3 rounded shadow">
                <img src={b.image} className="h-40 w-full object-cover rounded" />

                <h2 className="text-lg font-bold mt-2">{b.title}</h2>
                <p className="text-gray-500 text-sm">
                  {b.author || "Unknown"} • {b.category || "-"}
                </p>
                <p className="text-sm font-semibold">{b.status}</p>

                <div className="flex gap-2 mt-3">
                  <Link
                    to={`/edit/${b.id}`}
                    className="flex-1 text-center bg-green-500 text-white py-1 rounded hover:bg-green-600"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => !b.permanent && handleDelete(b.id)}
                    disabled={b.permanent}
                    className={`flex-1 py-1 rounded text-white text-center
                      ${b.permanent 
                      ? "bg-red-300 cursor-not-allowed" 
                      : "bg-red-500 hover:bg-red-600"
                      }`}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {filtered.length > limit && (
        <div className="flex justify-center gap-2 mt-6">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-3 py-1 bg-gray-400 rounded disabled:bg-gray-300"
          >
            Prev
          </button>

          <span className="px-3 py-1 font-semibold">
            {page} / {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1 bg-gray-400 rounded disabled:bg-gray-300"
          >
            Next
          </button>
        </div>
      )}

  
      <ConfirmModal
        open={modalOpen}
        title="Delete Blog?"
        message="This will move the blog to Trash."
        onCancel={() => setModalOpen(false)}
        onConfirm={() => {
          softDeleteBlog(deleteId);
          setModalOpen(false);
        }}
      />
    </div>
  );
}
