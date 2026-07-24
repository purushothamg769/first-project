import React from "react";
import Navbar from "../components/Navbar";
import Dashboard from "../components/Dashboard";
import AddTransaction from "../components/AddTransaction";
import TransactionList from "../components/TransactionList";
import Summary from "../components/Summary";
import PieChart from "../components/PieChart";
import RecentActivity from "../components/RecentActivity";
import ThemeToggle from "../components/ThemeToggle";
import ExportCSV from "../components/ExportCSV";

function Home({
  transactions,
  addTransaction,
  deleteTransaction,
  editTransaction,
  income,
  expense,
  balance,
  darkMode,
  setDarkMode,
}) {
  return (
    <div className="container">
      <Navbar />

      <ThemeToggle
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Dashboard
        balance={balance}
        income={income}
        expense={expense}
      />

      <Summary
        income={income}
        expense={expense}
        balance={balance}
      />

      <PieChart
        income={income}
        expense={expense}
      />

      <AddTransaction
        addTransaction={addTransaction}
      />

      <ExportCSV
        transactions={transactions}
      />

      <RecentActivity
        transactions={transactions}
      />

      <TransactionList
        transactions={transactions}
        deleteTransaction={deleteTransaction}
        editTransaction={editTransaction}
      />
    </div>
  );
}

export default Home;