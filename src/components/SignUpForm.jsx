import { useState } from "react";

export default function SignUpForm() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setMessage("Please fill all fields");
      return;
    }
    setMessage(`Thanks ${formData.name}, you are registered!`);
    setFormData({ name: "", email: "" });
  };

  return (
    <div className="mt-12 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl max-w-md mx-auto fade-in">
      <h2 className="text-3xl font-bold text-center text-blue-600 dark:text-blue-400 mb-4">
        Sign Up for Courses
      </h2>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
          className="w-full p-3 border rounded dark:bg-gray-700 dark:text-white"
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          className="w-full p-3 border rounded dark:bg-gray-700 dark:text-white"
        />

        <button className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700">
          Register
        </button>
      </form>

      {message && <p className="mt-3 text-green-600">{message}</p>}
    </div>
  );
}
