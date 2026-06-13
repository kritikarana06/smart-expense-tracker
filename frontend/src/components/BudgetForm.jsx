import { useState } from "react";
import api from "../services/api";

function BudgetForm({ fetchBudget }) {

  const currentDate = new Date();

  const [formData, setFormData] = useState({
    month: currentDate.getMonth() + 1,
    year: currentDate.getFullYear(),
    budgetLimit: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await api.post(
        "/budgets",
        formData
      );

      alert("Budget Saved Successfully");

      fetchBudget();

      setFormData({
        ...formData,
        budgetLimit: ""
      });

    } catch (error) {
      console.log(error);
      alert("Failed to save budget");
    }
  };

  return (
    <div className="bg-slate-800 rounded-2xl shadow-xl p-6 text-white">

      <h2 className="text-2xl font-bold mb-6">
        Set Monthly Budget
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <input
          type="number"
          name="budgetLimit"
          placeholder="Enter Budget Amount"
          value={formData.budgetLimit}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-slate-700 outline-none"
          required
        />

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-white py-3 rounded-lg font-semibold"
        >
          Save Budget
        </button>

      </form>

    </div>
  );
}

export default BudgetForm;