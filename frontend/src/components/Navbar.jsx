import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="bg-slate-950 text-white px-8 py-4 flex justify-between items-center shadow-lg">

      <h1 className="text-2xl font-bold">
        Smart Expense Tracker
      </h1>

      <div className="flex gap-6">

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/expenses">
          Expenses
        </Link>

        <Link to="/budget">
          Budget
        </Link>

        <Link to="/profile">
          Profile
        </Link>

        <button
          onClick={handleLogout}
          className="text-red-400 hover:text-red-500"
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;