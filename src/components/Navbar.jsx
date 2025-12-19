



import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useBlog } from "../context/BlogContext";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi"; 

export default function Navbar() {
  const { savedIds } = useBlog();
  const [isOpen, setIsOpen] = useState(false);

  const activeClass = "text-blue-300 font-bold";

  return (
    <nav className="bg-gray-900 shadow-md px-6 py-4">
      <div className="max-w-6xl flex justify-between items-center ">
       
        <div className="text-xl font-bold text-blue-600">
          <NavLink to="/" onClick={() => setIsOpen(false)}>
            <span className="text-red-600 text-3xl">UK</span> Blogs
          </NavLink>
        </div>

   
        <div className="hidden md:flex items-center gap-8 text-white font-medium text-[18px]">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `hover:text-blue-300 transition ${isActive ? activeClass : ""}`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `hover:text-blue-300 transition ${isActive ? activeClass : ""}`
            }
          >
            About
          </NavLink>

          <NavLink
            to="/blogs"
            className={({ isActive }) =>
              `hover:text-blue-300 transition ${isActive ? activeClass : ""}`
            }
          >
            All Blogs
          </NavLink>

          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `hover:text-blue-300 transition ${isActive ? activeClass : ""}`
            }
          >
            Admin
          </NavLink>

        

          <NavLink
  to="/saved"
  className={({ isActive }) =>
    `relative block hover:text-blue-300 transition ${isActive ? activeClass : ""}`
  }
>
  Saved Blogs
  <span className="absolute -top-2 -right-3 bg-red-500 text-white rounded-full text-xs px-1">
    {savedIds.length}
  </span>
</NavLink>

        </div>

       
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            {isOpen ? <HiOutlineX size={24} /> : <HiOutlineMenu size={24} />}
          </button>
        </div>
      </div>
    {/* for mobile device */}
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-3 px-2 pb-4">
          <NavLink
            to="/"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `block  hover:text-blue-300 transition ${isActive ? activeClass : "text-white"}`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `block  hover:text-blue-300 transition ${isActive ? activeClass : "text-white"}`
            }
          >
            About
          </NavLink>

          <NavLink
            to="/blogs"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `block  hover:text-blue-300 transition ${isActive ? activeClass : "text-white"}`
            }
          >
            All Blogs
          </NavLink>

          <NavLink
            to="/admin"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `block hover:text-blue-300 transition ${isActive ? activeClass : "text-white"}`
            }
          >
            Admin
          </NavLink>

         


          <NavLink
  to="/saved"
  onClick={() => setIsOpen(false)}
  className={({ isActive }) =>
    `relative block hover:text-blue-300 transition ${isActive ? activeClass : "text-white"}`
  }
>
  Saved Blogs
  <span className="absolute -top-2 -right-3 bg-red-500 text-white rounded-full text-xs px-1">
    {savedIds.length}
  </span>
</NavLink>

        </div>
      )}
    </nav>
  );
}

