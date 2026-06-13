import Navbar from "../components/Navbar";

function Profile() {

  const email =
    localStorage.getItem("email") || "User";

  return (
    <div className="min-h-screen bg-slate-900">

      <Navbar />

      <div className="max-w-5xl mx-auto p-8">

        <h1 className="text-5xl font-bold text-white mb-10">
          My Profile
        </h1>

        <div className="bg-slate-800 rounded-2xl shadow-xl p-10">

          {/* User Info */}

          <div className="flex items-center gap-6 mb-10">

            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 flex items-center justify-center text-white text-4xl font-bold">
              {email.charAt(0).toUpperCase()}
            </div>

            <div>

              <h2 className="text-3xl font-bold text-white">
                Expense Tracker User
              </h2>

              <p className="text-slate-400 text-lg mt-1">
                {email}
              </p>

              <p className="text-slate-500 mt-1">
                Member Since 2026
              </p>

            </div>

          </div>

          {/* Stats Cards */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

            <div className="bg-slate-700 rounded-xl p-6">

              <p className="text-slate-400">
                Account Status
              </p>

              <h3 className="text-2xl font-bold text-green-400 mt-2">
                Active
              </h3>

            </div>

            <div className="bg-slate-700 rounded-xl p-6">

              <p className="text-slate-400">
                Authentication
              </p>

              <h3 className="text-2xl font-bold text-cyan-400 mt-2">
                JWT Protected
              </h3>

            </div>

            <div className="bg-slate-700 rounded-xl p-6">

              <p className="text-slate-400">
                Application
              </p>

              <h3 className="text-2xl font-bold text-fuchsia-400 mt-2">
                Smart Expense Tracker
              </h3>

            </div>

          </div>

          {/* About */}

          <div className="bg-slate-700 rounded-xl p-6">

            <h3 className="text-2xl font-semibold text-white mb-4">
              About
            </h3>

            <p className="text-slate-300 leading-relaxed">
              Smart Expense Tracker helps users manage
              daily expenses, monitor monthly budgets,
              analyze spending trends, and visualize
              financial data through interactive charts
              and dashboards.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;