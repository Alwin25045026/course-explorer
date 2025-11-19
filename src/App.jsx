import { useEffect, useState } from "react";
import CourseList from "./components/CourseList";
import SignUpForm from "./components/SignUpForm";

function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    fetch("/courses.json")
      .then((res) => res.json())
      .then((data) => {
        setCourses(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching courses:", err);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <h2 className="text-center mt-20 text-xl font-semibold">
        Loading courses...
      </h2>
    );

  return (
    <div className={dark ? "dark bg-gray-900 text-white" : "bg-gray-100"}>
      {/* Hero Section */}
      <header className="hero-bg text-white py-12 relative">
        <div className="container mx-auto flex justify-between items-center px-4">
          <h1 className="text-5xl font-extrabold text-blue-700 w-full text-center">
            Course Explorer
          </h1>
          {/* Top-right Navigation */}
          <nav className="absolute right-6 top-6 space-x-4 text-lg">
           <a href="#" className="hover:underline">Login</a>
           <a href="#" className="hover:underline">Contact</a>
            <a href="#" className="hover:underline">Cart</a>
           </nav>

          {/* Dark Mode Button */}
          <button
            onClick={() => setDark(!dark)}
            className="bg-black/50 px-1 py-1 rounded text-white font-semibold hover:bg-black/70"
          >
            {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        <div className="marquee mt-6 text-xl font-semibold">
          <span>Welcome to Course Explorer — Upgrade Your Skills Today!</span>
        </div>
      </header>

      {/* Main Section */}
      <main className="container mx-auto p-6 fade-in">
        <CourseList courses={courses} />
        <SignUpForm />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-4 mt-auto">
        © {new Date().getFullYear()} Course Explorer — All rights reserved.
      </footer>
    </div>
  );
}

export default App;
