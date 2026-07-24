import React, { useState } from "react";

function AddTransaction({ addTransaction }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !amount) {
      alert("Please fill all fields");
      return;
    }

    addTransaction({
      title,
      amount: Number(amount),
      type,
      category,
      date: new Date().toLocaleDateString(),
    });

    setTitle("");
    setAmount("");
    setType("expense");
    setCategory("Food");
  };

  return (
    <div className="card">
      <h2>➕ Add Transaction</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Transaction Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="expense">📉 Expense</option>
          <option value="income">📈 Income</option>
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>🍔 Food</option>
          <option>🚗 Travel</option>
          <option>🛒 Shopping</option>
          <option>🏠 Rent</option>
          <option>💼 Salary</option>
          <option>🎁 Other</option>
        </select>

        <button type="submit">
          Add Transaction
        </button>
      </form>
    </div>
  );
}

export default AddTransaction;