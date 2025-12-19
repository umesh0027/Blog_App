



export default function Dashboard() {
  return (
    <div className="px-4 py-6 sm:px-8 lg:px-16">
      <h1 className="text-2xl sm:text-3xl font-semibold text-white text-center py-4 leading-snug">
        Welcome to the{" "}
        <span className="text-red-600 text-4xl font-bold">UK</span>
        <span className="text-2xl font-bold text-blue-600">Blogs</span>{" "}
        Admin Panel
      </h1>

      <div className="max-w-2xl mx-auto space-y-4 text-center">
        <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
          Manage your articles, edit content, organize categories, and keep your publishing workflow smooth and efficient.
        </p>

        <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
          Create new posts, update existing blogs, preview images, and maintain full control of your content — all in one place.
        </p>
      </div>
    </div>
  );
}


