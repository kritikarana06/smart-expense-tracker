import { useEffect, useState } from "react";
import api from "../services/api";

import Navbar from "../components/Navbar";
import CategoryPieChart from "../components/CategoryPieChart";
import TrendChart from "../components/TrendChart";
import RecentExpenses from "../components/RecentExpenses";
import BudgetStatus from "../components/BudgetStatus";

function Dashboard() {
  const [summary, setSummary] = useState({});
  const [categories, setCategories] = useState([]);
  const [trends, setTrends] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState({});

  useEffect(() => {
    fetchSummary();
    fetchCategories();
    fetchTrends();
    fetchExpenses();
    fetchBudget();
  }, []);

  const fetchSummary = async () => {
    try {
      const res = await api.get("/analytics/dashboard");
      setSummary(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await api.get("/analytics/category");
      setCategories(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchTrends = async () => {
    try {
      const res = await api.get("/analytics/trends");

      const formatted = res.data.map((item) => ({
        month: item.month,
        total: Number(item.total),
      }));

      setTrends(formatted);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchExpenses = async () => {
    try {
      const res = await api.get("/expenses");
      setExpenses(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchBudget = async () => {
    try {
      const currentDate = new Date();

      const month = currentDate.getMonth() + 1;
      const year = currentDate.getFullYear();

      const res = await api.get(
        `/budgets/status?month=${month}&year=${year}`
      );

      setBudget(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">

      <Navbar />

      <div className="p-8">

        {/* Heading */}
        <h1 className="text-5xl font-bold text-center mb-4 text-white">
          Smart Expense Dashboard
        </h1>

        <p className="text-center text-slate-300 mb-10 text-lg">
          Track your expenses and manage your budget effectively
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white rounded-2xl shadow-lg p-6 hover:scale-105 transition-all duration-300">
            <h3 className="text-white/80 text-lg">
              Total Expenses
            </h3>

            <p className="text-4xl font-bold mt-3">
              ₹{summary.totalExpenses || 0}
            </p>
          </div>

          <div className="bg-gradient-to-r from-emerald-500 to-emerald-700 text-white rounded-2xl shadow-lg p-6 hover:scale-105 transition-all duration-300">
            <h3 className="text-white/80 text-lg">
              Transactions
            </h3>

            <p className="text-4xl font-bold mt-3">
              {summary.totalTransactions || 0}
            </p>
          </div>

          <div className="bg-gradient-to-r from-orange-500 to-orange-700 text-white rounded-2xl shadow-lg p-6 hover:scale-105 transition-all duration-300">
            <h3 className="text-white/80 text-lg">
              Average Expense
            </h3>

            <p className="text-4xl font-bold mt-3">
              ₹{Number(
                summary.averageExpense || 0
              ).toFixed(2)}
            </p>
          </div>

        </div>

        {/* Budget Widget */}
        <div className="mt-10">
          <BudgetStatus budget={budget} />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">

          <CategoryPieChart
            data={categories}
          />

          <TrendChart
            data={trends}
          />

        </div>

        {/* Recent Expenses */}
        <div className="mt-10">
          <RecentExpenses
            expenses={expenses}
          />
        </div>

      </div>

    </div>
  );
}

export default Dashboard;