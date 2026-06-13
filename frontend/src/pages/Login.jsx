import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post(
        "/auth/login",
        {
          email,
          password
        }
      );

      localStorage.setItem(
        "token",
        res.data.token
      );
      localStorage.setItem(
  "email",
  email
);

      navigate("/dashboard");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Login Failed"
      );
    }
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500">

    <div className="bg-white w-full max-w-md p-10 rounded-xl shadow-2xl">

      <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">
        Login
      </h1>

      <p className="text-center text-gray-500 mb-8">
        Smart Expense Tracker
      </p>

      <form
        onSubmit={handleLogin}
        className="space-y-5"
      >

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full border-b-2 border-gray-300 p-3 outline-none"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full border-b-2 border-gray-300 p-3 outline-none"
          required
        />

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-white py-3 rounded-full font-semibold hover:scale-105 transition"
        >
          Login
        </button>

      </form>

      <p className="text-center text-gray-500 mt-6">

        Don't have an account?

        <Link
          to="/register"
          className="text-fuchsia-500 ml-2 font-semibold"
        >
          Register
        </Link>

      </p>

    </div>

  </div>
);
}

export default Login;