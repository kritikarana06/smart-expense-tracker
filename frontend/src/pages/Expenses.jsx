import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import AddExpense from "../components/AddExpense";
import RecentExpenses from "../components/RecentExpenses";
import api from "../services/api";

function Expenses() {
  const [expenses, setExpenses] = useState([]);
const [editExpense, setEditExpense] = useState(null);

const [search, setSearch] = useState("");
const [category, setCategory] = useState("");
  useEffect(() => {
  fetchExpenses();
}, [search, category]);

  const fetchExpenses = async () => {
  try {

    const res = await api.get(
      `/expenses?search=${search}&category=${category}`
    );

    setExpenses(res.data);

  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="min-h-screen bg-slate-900">

      <Navbar />

      <div className="p-8">

        <AddExpense
  editExpense={editExpense}
  fetchExpenses={fetchExpenses}
  clearEdit={() => setEditExpense(null)}
/>
<div className="bg-slate-800 rounded-2xl p-6 mt-8 mb-8">

  <h2 className="text-2xl font-bold text-white mb-4">
    Search & Filter
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

    <input
      type="text"
      placeholder="Search Description..."
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
      className="p-3 rounded-lg bg-slate-700 text-white outline-none"
    />

    <select
      value={category}
      onChange={(e) =>
        setCategory(e.target.value)
      }
      className="p-3 rounded-lg bg-slate-700 text-white outline-none"
    >
      <option value="">
        All Categories
      </option>

      <option value="Food">
        Food
      </option>

      <option value="Travel">
        Travel
      </option>

      <option value="Shopping">
        Shopping
      </option>

      <option value="Bills">
        Bills
      </option>

      <option value="Entertainment">
        Entertainment
      </option>

    </select>

  </div>

</div>
        <RecentExpenses
  expenses={expenses}
  fetchExpenses={fetchExpenses}
  setEditExpense={setEditExpense}
/>

      </div>

    </div>
  );
}

export default Expenses;