import React from "react";

function Dashboard({ balance, income, expense }) {
  return (
    <div className="dashboard">

      <div className="card">
        <h2>💵 Balance</h2>
        <h1>₹ {balance}</h1>
      </div>

      <div className="card income">
        <h2>📈 Income</h2>
        <h1>₹ {income}</h1>
      </div>

      <div className="card expense">
        <h2>📉 Expense</h2>
        <h1>₹ {expense}</h1>
      </div>

    </div>
  );
}

export default Dashboard;