import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useBlog } from "../context/BlogContext";

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { blogs, updateBlog } = useBlog();

  const existing = blogs.find((b) => b.id == id);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    author: "",
    image: "",
    preview: "",
    publishDate: "",
    status: "",
  });

  const [error, setError] = useState("");
  const [unsaved, setUnsaved] = useState(false);

 
  useEffect(() => {
    if (!existing) return;
    setForm({
      title: existing.title,
      description: existing.description,
      category: existing.category,
      author: existing.author,
      image: existing.image,
      preview: existing.image,
      publishDate: existing.publishDate,
      status: existing.status,
    });
  }, [existing]);

  // Unsaved warning
  useEffect(() => {
    const handler = (e) => {
      if (unsaved) {
        e.preventDefault();
        e.returnValue = "You have unsaved changes!";
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [unsaved]);

  const handleChange = (e) => {
    setUnsaved(true);
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 
  const handleImage = (e) => {
    setUnsaved(true);
    const file = e.target.files[0];
    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      return setError("Only JPG or PNG allowed!");
    }
    if (file.size > 1024 * 1024) {
      return setError("Image must be less than 1MB!");
    }

    setError("");

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, preview: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!form.title || !form.description) {
      return setError("Title & Description required!");
    }

    const updated = {
      ...existing,
      ...form,
      image: form.preview,
    };

    updateBlog(existing.id, updated);
    setUnsaved(false);
    navigate("/your-blogs");
  };

  if (!existing) {
    return <p className="text-red-600">Blog not found!</p>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-xl font-bold mb-4">Edit Blog</h1>

      {error && <p className="bg-red-200 text-red-700 p-2 mb-2 rounded">{error}</p>}

      <form onSubmit={handleSave} className="space-y-4">

        <div>
          <label className="font-semibold">Title</label>
          <input
            className="border p-2 w-full rounded"
            name="title"
            value={form.title}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="font-semibold">Description</label>
          <textarea
            className="border p-2 rounded w-full h-24"
            name="description"
            value={form.description}
            onChange={handleChange}
          ></textarea>
        </div>

        <div>
          <label className="font-semibold">Category</label>
          <input
            className="border p-2 rounded w-full"
            name="category"
            value={form.category}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="font-semibold">Author</label>
          <input
            className="border p-2 rounded w-full"
            name="author"
            value={form.author}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="font-semibold block">Replace Image</label>
          <input type="file" accept="image/*" onChange={handleImage} />
          {form.preview && (
            <img
              src={form.preview}
              className="h-32 w-32 mt-2 rounded object-cover"
            />
          )}
        </div>

        <div>
          <label className="font-semibold">Publish Date</label>
          <input
            type="date"
            name="publishDate"
            className="border p-2 rounded"
            value={form.publishDate}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="font-semibold">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            <option value="Draft">Draft</option>
            <option value="Published">Published</option>
          </select>
        </div>

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          type="submit"
        >
          Update Blog
        </button>
      </form>
    </div>
  );
}
