


import { useParams, useNavigate } from "react-router-dom";
import { useBlog } from "../context/BlogContext";
import { MdArrowBackIos } from "react-icons/md";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
export default function BlogDetails() {
  const { id } = useParams();
  const { blogs } = useBlog();
  const navigate = useNavigate();

  const blog = blogs.find(b => b.id === Number(id));

  if (!blog) return <p className="text-center mt-10 text-gray-500">Blog not found</p>;

 

  return (

    <>
    
   <Navbar/>
   <div className="bg-gray-600">

  
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto">
     <button onClick={()=>navigate(-1)} className='bg-blue-400 hover:bg-blue-600 px-6 py-3 border-2 border-white text-white mt-4 my-2 rounded-xl flex gap-1 justify-center items-center ' >
       
       <MdArrowBackIos />Back
             </button>

      <img
        src={blog.image}
        alt={blog.title}
        className="rounded mb-6 shadow-md"
      />

      <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-3">{blog.title}</h1>

      <p className="text-gray-300 text-sm sm:text-base mb-4">
        {blog.author || "Unknown"} : {new Date(blog.publishDate).toLocaleDateString()}
      </p>

      {blog.category && (
        <span className="px-4 py-2 bg-blue-800 text-white rounded-md text-xs sm:text-sm mb-4 inline-block">
          {blog.category}
        </span>
      )}

      <p className="text-white text-sm sm:text-base md:text-lg leading-relaxed md:leading-loose mt-4">
        {blog.description}
      </p>
    </div>
     </div>

    <Footer/>

     </>
  );
}
