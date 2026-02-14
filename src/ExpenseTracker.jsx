import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import ExpenseItem from "./ExpenseItem";
import ExpenseForm from "./ExpenseForm";

function ExpenseTracker() {
  const [expenses, setExpenses] = useState(function () {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);
  const AddExpense = (expense) => {
    toast.success("saved in localStorage", {
      autoClose: 1000,
    });
    setExpenses((prev) => [...prev, expense]);
  };

  const DeleteItem = (id) => {
    setExpenses(expenses.filter((item, index) => item.id != id));
  };
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-2xl font-bold text-center mb-6">Expense Tracker</h1>

        {/* Form Section */}
        {}
        <ExpenseForm onAddExpense={AddExpense} />

        {/* Expense List Section */}
        <ExpenseItem expense={expenses} onDelete={DeleteItem} />
      </div>
    </div>
  );
}

export default ExpenseTracker;
