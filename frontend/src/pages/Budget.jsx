import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import BudgetStatus from "../components/BudgetStatus";
import BudgetForm from "../components/BudgetForm";
import api from "../services/api";

function Budget() {

  const [budget, setBudget] =
    useState({});

  useEffect(() => {
    fetchBudget();
  }, []);

  const fetchBudget = async () => {

    try {

      const currentDate =
        new Date();

      const month =
        currentDate.getMonth() + 1;

      const year =
        currentDate.getFullYear();

      const res = await api.get(
        `/budgets/status?month=${month}&year=${year}`
      );

      setBudget(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div className="min-h-screen bg-slate-900">

      <Navbar />

      <div className="p-8 max-w-5xl mx-auto">

        <BudgetForm
          fetchBudget={fetchBudget}
        />

        <BudgetStatus
          budget={budget}
        />

      </div>

    </div>
  );
}

export default Budget;