import { useState } from "react";
import CourseModal from "./CourseModal";

export default function CourseList({ courses }) {
  const [sortKey, setSortKey] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const perPage = 3;

  const categories = ["All", ...new Set(courses.map((c) => c.category))];

  let displayedCourses = [...courses];

  // Search
  displayedCourses = displayedCourses.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  // Filter
  if (filterCategory !== "All") {
    displayedCourses = displayedCourses.filter(
      (c) => c.category === filterCategory
    );
  }

  // Sort
  if (sortKey === "rating")
    displayedCourses.sort((a, b) => b.rating - a.rating);
  if (sortKey === "price")
    displayedCourses.sort(
      (a, b) => parseFloat(a.price.slice(1)) - parseFloat(b.price.slice(1))
    );
  if (sortKey === "duration")
    displayedCourses.sort(
      (a, b) => parseFloat(a.duration) - parseFloat(b.duration)
    );

  // Pagination
  const totalPages = Math.ceil(displayedCourses.length / perPage);
  const paginated = displayedCourses.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  return (
    <div className="my-8 fade-in">
      {/* Search + Filters */}
      <div className="flex flex-col md:flex-row justify-between mb-4 gap-3">
        <input
          type="text"
          placeholder="Search courses..."
          className="p-2 border rounded w-full md:w-1/3"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          value={filterCategory}
          onChange={(e) => {
            setFilterCategory(e.target.value);
            setCurrentPage(1);
          }}
          className="border p-2 rounded"
        >
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <select
          value={sortKey}
          onChange={(e) => setSortKey(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Sort</option>
          <option value="rating">Rating</option>
          <option value="price">Price</option>
          <option value="duration">Duration</option>
        </select>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {paginated.map((course) => (
          <div
            key={course.courseId}
            onClick={() => setSelectedCourse(course)}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-4 hover:shadow-2xl hover:scale-105 transition cursor-pointer"
          >
            <img
              src={course.image}
              className="w-full h-40 object-cover rounded mb-4"
            />
            <h3 className="text-xl font-bold">{course.title}</h3>
            <p className="text-gray-600 dark:text-gray-300">⭐ {course.rating}</p>
            <p className="text-gray-500 dark:text-gray-400">{course.category}</p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-2 mt-6">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            onClick={() => setCurrentPage(p)}
            className={`px-3 py-1 rounded ${
              currentPage === p
                ? "bg-blue-600 text-white"
                : "bg-gray-300 dark:bg-gray-700"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Modal */}
      {selectedCourse && (
        <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
      )}
    </div>
  );
}
