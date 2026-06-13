
import { useState, useEffect } from "react";
import api from "../services/api";

function AddExpense({
  editExpense,
  fetchExpenses,
  clearEdit
}) {
 const [formData, setFormData] = useState({
  amount: "",
  category: "",
  description: "",
  expense_date: ""
});

useEffect(() => {
  if (editExpense) {
    setFormData({
      amount: editExpense.amount,
      category: editExpense.category,
      description: editExpense.description,
      expense_date:
        editExpense.expense_date
          ?.split("T")[0]
    });
  }
}, [editExpense]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {

    if (editExpense) {

      await api.put(
        `/expenses/${editExpense.id}`,
        formData
      );

      alert("Expense updated");

      clearEdit();

    } else {

      await api.post(
        "/expenses",
        formData
      );

      alert("Expense added");
    }

    fetchExpenses();

    setFormData({
      amount: "",
      category: "",
      description: "",
      expense_date: ""
    });

  } catch (error) {

    console.log(error);

    alert("Operation failed");
  }
};

  return (
    <div className="bg-slate-800 rounded-2xl shadow-xl p-6 text-white">

      <h2 className="text-2xl font-bold mb-6">
        Add Expense
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={formData.amount}
          onChange={handleChange}
          className="p-3 rounded-lg bg-slate-700 outline-none"
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          className="p-3 rounded-lg bg-slate-700 outline-none"
          required
        />

        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="p-3 rounded-lg bg-slate-700 outline-none"
        />

        <input
          type="date"
          name="expense_date"
          value={formData.expense_date}
          onChange={handleChange}
          className="p-3 rounded-lg bg-slate-700 outline-none"
          required
        />

        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 p-3 rounded-lg font-semibold transition"
        >
          {editExpense
 ? "Update Expense"
 : "Add Expense"}
        </button>

      </form>

    </div>
  );
}

export default AddExpense;