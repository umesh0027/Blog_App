import { useState, useEffect } from "react";
import { useBlog } from "../context/BlogContext";
import { useNavigate } from "react-router-dom";


export default function CreateBlog() {
  const { addBlog } = useBlog();
  const navigate = useNavigate();
  


  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    author: "",
    image: null,
    preview: "",
    publishDate: "",
    status: "Draft",
  });

  const [error, setError] = useState("");
  const [unsaved, setUnsaved] = useState(false);

  // Warn before closing if unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (!unsaved) return;
      e.preventDefault();
      e.returnValue = "You have unsaved changes!";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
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
    setForm({ ...form, image: file });

    
    const reader = new FileReader();
    reader.onload = () => setForm((prev) => ({ ...prev, preview: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.description) {
      setError("Title & Description required!");
      return;
    }

    const newBlog = {
      id: Date.now(),
      ...form,
      image: form.preview,
    };

    addBlog(newBlog);
    setUnsaved(false);
    navigate("/your-blogs");
  };

  return (
    <>
 
    <div className="lg:max-w-3xl max-h-xl mx-auto bg-gray-200 p-8 mt-10 rounded-xl shadow">
      <h1 className="text-xl font-bold mb-4">Create Blog</h1>

      {error && <p className="bg-red-200 text-red-700 p-2 mb-3 rounded">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">

       
        <div>
          <label className="font-semibold">Title</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            placeholder="Enter blog title"
          />
        </div>

    
        <div>
          <label className="font-semibold">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="w-full border p-2 rounded h-24"
            placeholder="Write something..."
          />
        </div>

     
        <div>
          <label className="font-semibold">Category</label>
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            placeholder="Tech, Travel, Food, etc"
          />
        </div>

      
        <div>
          <label className="font-semibold">Author</label>
          <input
            name="author"
            value={form.author}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            placeholder="Author name"
          />
        </div>

       
        <div className="space-x-4">
          <label className="font-semibold">Image</label>
          <input type="file" accept="image/*" onChange={handleImage} />
          {form.preview && (
            <img
              src={form.preview}
              alt="preview"
              className="h-32 w-32 mt-2 rounded object-cover"
            />
          )}
        </div>

       
        <div className="space-x-4">
          <label className="font-semibold">Publish Date</label>
          <input
            type="date"
            name="publishDate"
            value={form.publishDate}
            onChange={handleChange}
            className="border p-2 rounded-xl"
          />
        </div>

      
        <div className="space-x-4">
          <label className="font-semibold">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="border p-2 rounded-xl bg-gray-300"
          >
            <option value="Draft">Draft</option>
            <option value="Published">Published</option>
          </select>
        </div>

        <button
          className="bg-green-400 text-white px-4 py-2 rounded hover:bg-green-700"
          type="submit"
        >
          Save Blog
        </button>
      </form>
    </div>

      </>
  );
}
