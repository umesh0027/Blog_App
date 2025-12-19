
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 ">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-10">
        
       
        <div>
          <h2 className="text-xl font-bold text-blue-600 mb-3"><span className="text-red-600 text-3xl">UK</span>Blogs</h2>
          <p className="text-sm leading-6">
            A place to share stories, insights, and creative thoughts.  
            Read. Write. Inspire.
          </p>
        </div>

   
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-x-2 text-sm">
            <Link to="/" className="hover:text-white cursor-pointer">Home</Link>
            <Link to="/about" className="hover:text-white cursor-pointer">About</Link>
            <Link to="/blogs" className="hover:text-white cursor-pointer">All Blogs</Link>
           
            
          </ul>
        </div>

       
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Subscribe</h3>
          <p className="text-sm mb-3">Get latest posts directly in your inbox.</p>
          <div className="flex">
            <input
              type="email"
              className="w-full px-3 py-2 rounded-l bg-gray-800 text-gray-200 focus:outline-none"
              placeholder="Enter email"
            />
            <button className="bg-blue-400 px-4 py-2 rounded-r text-white hover:bg-blue-600">
              Go
            </button>
          </div>
        </div>

      </div>

  
      <div className="text-center py-4 border-t border-gray-700 text-sm">
        © {new Date().getFullYear()} UK Blogs — All Rights Reserved.
      </div>
    </footer>
  );
}
