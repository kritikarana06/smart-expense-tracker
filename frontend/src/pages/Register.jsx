import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await api.post(
        "/auth/register",
        formData
      );

      alert("Registration Successful");

      navigate("/");

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Registration Failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 flex items-center justify-center p-4">

      <div className="bg-white p-10 rounded-xl shadow-2xl w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Register
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Smart Expense Tracker
        </p>

        <form
          onSubmit={handleRegister}
          className="space-y-5"
        >

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-800 outline-none focus:ring-2 focus:ring-fuchsia-400"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-800 outline-none focus:ring-2 focus:ring-fuchsia-400"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-800 outline-none focus:ring-2 focus:ring-fuchsia-400"
            required
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-white py-3 rounded-full font-semibold hover:scale-105 transition duration-300"
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-gray-500 mt-6">

          Already have an account?

          <Link
            to="/"
            className="text-fuchsia-500 ml-2 font-semibold hover:text-fuchsia-600"
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Register;