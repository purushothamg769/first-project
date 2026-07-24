import React from "react";

function Summary({
  transactions = [],
  income = 0,
  expense = 0,
  balance = 0,
}) {
  return (
    <div className="card">
      <h2>📊 Summary</h2>

      <p>Total Transactions: {transactions.length}</p>

      <p>💰 Balance: ₹{balance}</p>

      <p style={{ color: "green" }}>
        📈 Income: ₹{income}
      </p>

      <p style={{ color: "red" }}>
        📉 Expense: ₹{expense}
      </p>
    </div>
  );
}

export default Summary;