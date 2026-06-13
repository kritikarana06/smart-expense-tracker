import api from "../services/api";

function RecentExpenses({
  expenses,
  fetchExpenses,
  setEditExpense
}) {

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) return;

    try {

      await api.delete(`/expenses/${id}`);

      alert("Expense deleted successfully");

      fetchExpenses();

    } catch (error) {
      console.log(error);

      alert("Failed to delete expense");
    }
  };

  return (
    <div className="bg-slate-800 rounded-2xl shadow-xl p-6 text-white mt-10">

      <h2 className="text-2xl font-semibold mb-6">
        Expense History
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b border-slate-600">

              <th className="text-left p-3">
                Category
              </th>

              <th className="text-left p-3">
                Amount
              </th>

              <th className="text-left p-3">
                Description
              </th>

              <th className="text-left p-3">
                Date
              </th>

              <th className="text-left p-3">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {expenses.map((expense) => (

              <tr
                key={expense.id}
                className="border-b border-slate-700 hover:bg-slate-700"
              >

                <td className="p-3">
                  {expense.category}
                </td>

                <td className="p-3 font-semibold text-emerald-400">
                  ₹{expense.amount}
                </td>

                <td className="p-3">
                  {expense.description}
                </td>

                <td className="p-3">
                  {new Date(
                    expense.expense_date
                  ).toLocaleDateString()}
                </td>

                <td className="p-3">

  <button
    onClick={() =>
      setEditExpense(expense)
    }
    className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded mr-2"
  >
    Edit
  </button>

  <button
    onClick={() =>
      handleDelete(expense.id)
    }
    className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
  >
    Delete
  </button>

</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default RecentExpenses;