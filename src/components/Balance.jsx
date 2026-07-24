import React from "react";
function Balance({ balance, income, expense }) {
  return (
    <div className="balance">

      <div className="card">
        <h3>Balance</h3>
        <h2>₹{balance}</h2>
      </div>

      <div className="card income">
        <h3>Income</h3>
        <h2>₹{income}</h2>
      </div>

      <div className="card expense">
        <h3>Expense</h3>
        <h2>₹{expense}</h2>
      </div>

    </div>
  );
}

export default Balance;