import { useState } from "react";
import { useBlog } from "../context/BlogContext";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import HomeSlider from "../components/Slider";
import Footer from "../components/Footer";

export default function Home() {
  
  return (

    <>
    <Navbar/>

   
    <div className="bg-gray-600"> 
      <div className="w-full bg-gradient-to-r from-gray-700 to-black-200 py-16 px-4 flex flex-col items-center text-center">
  <h1 className="text-white font-extrabold text-3xl sm:text-4xl md:text-5xl max-w-3xl leading-tight">
    Discover fresh blogs, stories, and ideas every day.
  </h1>

  <p className="text-white/90 mt-4 text-base sm:text-lg md:text-xl max-w-2xl">
    Explore trending articles across categories you love.
  </p>

  <Link to="/blogs" className="mt-8 bg-blue-400 text-white font-semibold px-6 py-3 rounded-full shadow hover:shadow-lg hover:scale-105 transition-all duration-300">
    Start Reading
  </Link>
</div>

       <div className="py-10 w-full ">
        <HomeSlider/>
       </div>

        <div className=" flex justify-center py-6  ">
          <Link
        to="/blogs"
        className="inline-block bg-blue-400 text-white px-6 py-2 rounded-md font-semibold shadow hover:bg-blue-600 transition "
      >
        View All Blogs →
      </Link>
        </div>
  

    <Footer/>

    </div>
    </>
  );
}
