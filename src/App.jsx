import React, { useState, useEffect } from "react";
import Home from "./pages/Home";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([
      ...transactions,
      {
        id: Date.now(),
        ...transaction,
      },
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((item) => item.id !== id));
  };

  const editTransaction = (updated) => {
    setTransactions(
      transactions.map((item) =>
        item.id === updated.id ? updated : item
      )
    );
  };

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + Number(b.amount), 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + Number(b.amount), 0);

  return (
    <Home
      transactions={transactions}
      addTransaction={addTransaction}
      deleteTransaction={deleteTransaction}
      editTransaction={editTransaction}
      income={income}
      expense={expense}
      balance={income - expense}
      darkMode={darkMode}
      setDarkMode={setDarkMode}
    />
  );
}

export default App;