import React, { useState } from "react";

function TransactionItem({
  transaction,
  deleteTransaction,
  editTransaction,
}) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(transaction.title);
  const [amount, setAmount] = useState(transaction.amount);

  const saveEdit = () => {
    editTransaction({
      ...transaction,
      title,
      amount: Number(amount),
    });

    setEditing(false);
  };

  return (
    <div
      className="transaction-item"
      style={{
        borderLeft:
          transaction.type === "income"
            ? "5px solid green"
            : "5px solid red",
      }}
    >
      {editing ? (
        <>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button onClick={saveEdit}>💾 Save</button>
        </>
      ) : (
        <>
          <div>
            <h3>{transaction.title}</h3>

            <p>{transaction.category}</p>

            <small>{transaction.date}</small>
          </div>

          <div>
            <h3>₹ {transaction.amount}</h3>

            <button onClick={() => setEditing(true)}>
              ✏️ Edit
            </button>

            <button
              onClick={() =>
                deleteTransaction(transaction.id)
              }
            >
              🗑 Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TransactionItem;