function BudgetStatus({ budget }) {

  const percentage =
    budget?.percentage || 0;

  const getStatusColor = () => {

    if (budget?.status === "Exceeded") {
      return "text-red-400";
    }

    if (budget?.status === "Warning") {
      return "text-yellow-400";
    }

    return "text-green-400";
  };

  const getProgressColor = () => {

    if (percentage >= 100) {
      return "bg-red-500";
    }

    if (percentage >= 80) {
      return "bg-yellow-500";
    }

    return "bg-emerald-500";
  };

  return (
    <div className="bg-slate-800 rounded-2xl shadow-xl p-8 text-white">

      <h2 className="text-3xl font-bold mb-8">
        Budget Overview
      </h2>

      {/* Summary Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

        <div className="bg-slate-700 rounded-xl p-5">
          <p className="text-slate-300">
            Monthly Budget
          </p>

          <h3 className="text-3xl font-bold mt-2">
            ₹{budget?.budget || 0}
          </h3>
        </div>

        <div className="bg-slate-700 rounded-xl p-5">
          <p className="text-slate-300">
            Amount Spent
          </p>

          <h3 className="text-3xl font-bold mt-2 text-red-400">
            ₹{budget?.spent || 0}
          </h3>
        </div>

        <div className="bg-slate-700 rounded-xl p-5">
          <p className="text-slate-300">
            Remaining
          </p>

          <h3 className="text-3xl font-bold mt-2 text-emerald-400">
            ₹{budget?.remaining || 0}
          </h3>
        </div>

        <div className="bg-slate-700 rounded-xl p-5">
          <p className="text-slate-300">
            Status
          </p>

          <h3
            className={`text-3xl font-bold mt-2 ${getStatusColor()}`}
          >
            {budget?.status || "Healthy"}
          </h3>
        </div>

      </div>

      {/* Progress Section */}

      <div className="bg-slate-700 rounded-xl p-6">

        <div className="flex justify-between mb-3">

          <span className="font-semibold">
            Budget Usage
          </span>

          <span className="font-bold">
            {percentage}%
          </span>

        </div>

        <div className="w-full bg-slate-600 rounded-full h-5">

          <div
            className={`${getProgressColor()} h-5 rounded-full transition-all duration-500`}
            style={{
              width: `${Math.min(
                percentage,
                100
              )}%`
            }}
          />

        </div>

      </div>

      {/* Insights */}

      <div className="mt-8 bg-slate-700 rounded-xl p-5">

        <h3 className="text-xl font-semibold mb-3">
          Budget Insights
        </h3>

        {budget?.status === "Healthy" && (
          <p className="text-emerald-400">
            ✓ Great! You still have ₹
            {budget?.remaining || 0}
            {" "}remaining this month.
          </p>
        )}

        {budget?.status === "Warning" && (
          <p className="text-yellow-400">
            ⚠ You have already used
            {" "}
            {percentage}% of your budget.
          </p>
        )}

        {budget?.status === "Exceeded" && (
          <p className="text-red-400">
            🚨 Budget exceeded.
            Reduce spending this month.
          </p>
        )}

      </div>

    </div>
  );
}

export default BudgetStatus;