export default function CourseModal({ course, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center p-4">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl max-w-lg w-full shadow-2xl fade-in">
        <h2 className="text-2xl font-bold mb-3">{course.title}</h2>
        <img src={course.image} className="w-full h-48 object-cover rounded mb-3" />

        <p><strong>Instructor:</strong> {course.instructor}</p>
        <p><strong>Duration:</strong> {course.duration} hours</p>
        <p><strong>Rating:</strong> ⭐ {course.rating}</p>
        <p><strong>Category:</strong> {course.category}</p>
        <p><strong>Price:</strong> {course.price}</p>
        <p><strong>Enrolled:</strong> {course.enrolled}</p>

        <button
          className="mt-4 w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
}
