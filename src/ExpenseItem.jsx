import { useState } from "react";
import ExpenseList from "./ExpenseList";

const ExpenseItem = ({ expense, onDelete }) => {

  if (expense.length === 0) {
    return (
      <>
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-2">Expenses</h2>

          <ul className="space-y-2 max-h-48 overflow-y-auto">
            <h1 className="text-2xl text-center capitalize">
              no items available
            </h1>
          </ul>
        </div>
      </>
    );
  }
  const total = expense.reduce(
    (acc, item) => acc + Number(item.price),
    0
  );
  return (
    <>
      <div className="mt-6">
        <h2 className="text-lg font-semibold mb-2">Expenses</h2>

        <ul className="space-y-2 max-h-48 overflow-y-auto">
          {expense &&
            expense.map((value) => (
              <ExpenseList product={value} onDelete={onDelete} />
            ))}
        </ul>

        <div className="mt-4 text-right font-bold text-lg">Total: ${parseFloat(total).toFixed(2)}</div>
      </div>
    </>
  );
};
export default ExpenseItem;
