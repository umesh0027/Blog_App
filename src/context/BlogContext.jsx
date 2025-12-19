


import { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";
import defaultBlogs from "../data/defaultBlogs";

const BlogContext = createContext();
export const useBlog = () => useContext(BlogContext);

export const BlogProvider = ({ children }) => {
 
  const storedBlogs = JSON.parse(localStorage.getItem("blogs") || "[]");
  const storedDeleted = JSON.parse(localStorage.getItem("deletedBlogs") || "[]");

  const mergedBlogs =
    storedBlogs.length > 0
      ? storedBlogs
      : defaultBlogs.map((b) => ({ ...b, permanent: true }));

  const [blogs, setBlogs] = useState(mergedBlogs);
  const [deletedBlogs, setDeletedBlogs] = useState(storedDeleted);

 
  useEffect(() => {
    const now = Date.now();
    const sevenDays = 7 * 24 * 60 * 60 * 1000; 

    const remaining = deletedBlogs.filter((b) => {
      return now - b.deletedAt < sevenDays;
    });

    const removedCount = deletedBlogs.length - remaining.length;

    if (removedCount > 0) {
      toast.error(`${removedCount} blog auto-purged from Trash 🗑`);
    }

    setDeletedBlogs(remaining);
  }, []);

 
  useEffect(() => {
    const activeBlogs = blogs.filter((b) => !b.deleted);
    localStorage.setItem("blogs", JSON.stringify(activeBlogs));
  }, [blogs]);

 
  useEffect(() => {
    localStorage.setItem("deletedBlogs", JSON.stringify(deletedBlogs));
  }, [deletedBlogs]);


  const addBlog = (blog) => {
    setBlogs((prev) => [...prev, { ...blog, permanent: false }]);
    toast.success("Blog Created!");
  };


  const updateBlog = (id, updated) => {
  setBlogs((prev) =>
    prev.map((b) => (b.id === id ? updated : b))
  );
  toast.success("Blog Updated!");
};


  const softDeleteBlog = (id) => {
    const blog = blogs.find((b) => b.id === id);

   
    if (blog?.permanent) {
      toast("Permanent blogs cannot be deleted ");
      return;
    }

    
    setBlogs((prev) =>
      prev.map((b) => (b.id === id ? { ...b, deleted: true } : b))
    );

  
    setDeletedBlogs((prev) => [
      ...prev,
      { ...blog, deletedAt: Date.now() },
    ]);

    toast("Moved to Trash ");
  };

  const restoreBlog = (id) => {
    const restored = deletedBlogs.find((b) => b.id === id);
    if (!restored) return;

    setDeletedBlogs((prev) => prev.filter((b) => b.id !== id));
    setBlogs((prev) => [...prev, { ...restored, deleted: false }]);

    toast.success("Blog Restored!");
  };

  const purgeBlog = (id) => {
    setDeletedBlogs((prev) => prev.filter((b) => b.id !== id));
    toast.error("Blog Permanently Deleted");
  };



  const [savedIds, setSavedIds] = useState(
  JSON.parse(localStorage.getItem("savedBlogs") || "[]")
);


const saveBlog = (id) => {
  if (!savedIds.includes(id)) {
    const updated = [...savedIds, id];
    setSavedIds(updated);
    localStorage.setItem("savedBlogs", JSON.stringify(updated));
    toast.success("Blog Saved ✅");
  } else {
    toast("Already Saved");
  }
};

const unsaveBlog = (id) => {
  const updated = savedIds.filter((sid) => sid !== id);
  setSavedIds(updated);
  localStorage.setItem("savedBlogs", JSON.stringify(updated));
  toast("Removed from saved ❌");
};

  return (
    <BlogContext.Provider
      value={{
        blogs,
        deletedBlogs,
        addBlog,
        updateBlog,
        softDeleteBlog,
        restoreBlog,
        purgeBlog,
        saveBlog,
      unsaveBlog,
      savedIds, 
      }}
    >
      {children}
    </BlogContext.Provider>
  );
};
