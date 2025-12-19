import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
export default function About() {
  return (

    <>
   <Navbar/>
    <div className="w-full bg-gray-400 text-gray-800">
     
      <section className="w-full bg-gradient-to-r from-gray-600 to-black-600 py-20 px-6 text-center text-white">
        <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl">
          About Our Blog Platform
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-sm sm:text-base md:text-lg text-white/90">
          A place for knowledge, creativity, inspiration, and powerful content.
        </p>
      </section>

    
      <section className="max-w-6xl mx-auto py-16 px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Our Mission
          </h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            We aim to bring readers closer to fresh perspectives, creative
            stories, and informative blogs. Our platform supports writers,
            creators, and curious minds by sharing meaningful content across
            multiple categories.
          </p>
        </div>

        <div className="bg-white shadow-md rounded-xl p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-700">
            Why We Exist?
          </h3>
          <ul className="mt-3 list-disc list-inside text-gray-600 space-y-2">
            <li>To share knowledge and learning</li>
            <li>To empower creative expression</li>
            <li>To help people explore new ideas</li>
            <li>To build a community around reading</li>
          </ul>
        </div>
      </section>

     
      <section className="bg-gray-300 py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            What Makes Us Unique
          </h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Fresh content curation, trending topics, creative writing ideas,
            and a clean user experience.
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 shadow rounded-xl p-6 border border-gray-100 hover:shadow-lg transition">
              <h3 className="font-semibold text-lg text-gray-700">
                Quality Content
              </h3>
              <p className="mt-2 text-gray-600 text-sm">
                We ensure meaningful content that adds value to readers.
              </p>
            </div>

            <div className="bg-gray-50 shadow rounded-xl p-6 border border-gray-100 hover:shadow-lg transition">
              <h3 className="font-semibold text-lg text-gray-700">
                Smooth Experience
              </h3>
              <p className="mt-2 text-gray-600 text-sm">
                Our UI is clean, modern, and delightful across all devices.
              </p>
            </div>

            <div className="bg-gray-50 shadow rounded-xl p-6 border border-gray-100 hover:shadow-lg transition">
              <h3 className="font-semibold text-lg text-gray-700">
                Always Growing
              </h3>
              <p className="mt-2 text-gray-600 text-sm">
                We’re evolving ideas, tech, and creativity every day.
              </p>
            </div>
          </div>
        </div>
      </section>

   <Footer/>
    </div>


     </>
  );
}
