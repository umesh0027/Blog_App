import { Routes, Route } from "react-router-dom";
import AdminLayout from "./layout/AdminLayout";
import Dashboard from "./pages/AdminDashboard";
import CreateBlog from "./pages/CreateBlog";
import YourBlogs from "./pages/YourBlogs";
import EditBlog from "./pages/EditBlog";
import TrashPage from "./pages/TrashPage";
import Home from "./pages/Home";
import BlogDetails from "./pages/BlogDetails";
import Navbar from "./components/Navbar";

import AllBlogsPage from "./pages/AllBlogsPage";
import About from "./pages/About";
import SavedBlogsPage from "./pages/SavedBlogs";
export default function App() {
  return (
   
    <Routes>
      

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blogs" element={<AllBlogsPage />} />
        <Route path="/saved" element={<SavedBlogsPage />} />

        <Route path="/blog/:id" element={<BlogDetails />} />



      <Route element={<AdminLayout />}>
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/create" element={<CreateBlog />} />
        <Route path="/your-blogs" element={<YourBlogs />} />
        <Route path="/edit/:id" element={<EditBlog />} />
        <Route path="/trash" element={<TrashPage />} />
      



      </Route>
    </Routes>
  );
}
