


import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const activeClass = "text-blue-300 bg-gray-600 font-semibold";

  return (
    <div>
    
      <div className="hidden md:block w-64 bg-gray-900 text-white p-4  space-y-3 min-h-screen">
        <NavLink
          to="/admin"
          className={({ isActive }) =>
            `block p-2 mt-16 rounded  hover:text-blue-300 hover:bg-gray-700 transition ${
              isActive ? activeClass : ""
            }`
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/create"
          className={({ isActive }) =>
            `block p-2 rounded hover:text-blue-300 hover:bg-gray-700 transition ${
              isActive ? activeClass : ""
            }`
          }
        >
          Create Blog
        </NavLink>

        <NavLink
          to="/your-blogs"
          className={({ isActive }) =>
            `block p-2 rounded hover:text-blue-300 hover:bg-gray-700 transition ${
              isActive ? activeClass : ""
            }`
          }
        >
          Your Blogs
        </NavLink>

        <NavLink
          to="/trash"
          className={({ isActive }) =>
            `block p-2 rounded hover:text-blue-300 hover:bg-gray-700 transition ${
              isActive ? activeClass : ""
            }`
          }
        >
          Trash
        </NavLink>
      </div>

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-gray-900 text-white flex justify-around py-2 border-t border-gray-700 z-50">
        <NavLink
          to="/admin"
          className={({ isActive }) =>
            `text-sm px-2 py-1 rounded-md ${isActive ? activeClass : ""}`
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/create"
          className={({ isActive }) =>
            `text-sm px-2 py-1 rounded-md ${isActive ? activeClass : ""}`
          }
        >
          Create
        </NavLink>

        <NavLink
          to="/your-blogs"
          className={({ isActive }) =>
            `text-sm px-2 py-1 rounded-md ${isActive ? activeClass : ""}`
          }
        >
          Your Blogs
        </NavLink>

        <NavLink
          to="/trash"
          className={({ isActive }) =>
            `text-sm px-2 py-1 rounded-md ${isActive ? activeClass : ""}`
          }
        >
          Trash
        </NavLink>
      </div>
    </div>
  );
}
