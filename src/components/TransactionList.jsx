import React from "react";
import TransactionItem from "./TransactionItem";

function TransactionList({
  transactions = [],
  deleteTransaction,
  editTransaction,
}) {
  return (
    <div className="card">
      <h2>📋 Transaction History</h2>

      {transactions.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        transactions
          .slice()
          .reverse()
          .map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              deleteTransaction={deleteTransaction}
              editTransaction={editTransaction}
            />
          ))
      )}
    </div>
  );
}

export default TransactionList;