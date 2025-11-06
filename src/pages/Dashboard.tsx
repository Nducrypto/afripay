import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { exportToCSV, exportToXLSX } from "../utils/exportUtils";
import type { Transaction, FilterType } from "../types";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import SummaryCards from "../components/SummaryCards";
import FilterBar from "../components/FilterBar";

const TransactionDashboard: React.FC = () => {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>(
    "transactions",
    []
  );
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [showForm, setShowForm] = useState<boolean>(false);

  const addTransaction = (newTransaction: Transaction): void => {
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id: string): void => {
    setTransactions((prev) =>
      prev.filter((transaction) => transaction.id !== id)
    );
  };

  const handleExport = (format: "csv" | "xlsx"): void => {
    if (format === "csv") {
      exportToCSV(transactions, filterType);
    } else if (format === "xlsx") {
      exportToXLSX(transactions, filterType);
    }
  };

  const filteredTransactions = transactions.filter((transaction) => {
    if (filterType === "all") return true;
    return transaction.type === filterType;
  });

  return (
    <div className="bg-white py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Transactions
          </h1>
          <p className="text-gray-600">
            Manage your income and expenses effectively
          </p>
        </div>

        <div className="text-center mb-8">
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium transition-colors shadow-sm"
          >
            + Add New Transaction
          </button>
        </div>

        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="max-w-md w-full">
              <TransactionForm
                onAddTransaction={addTransaction}
                onClose={() => setShowForm(false)}
              />
            </div>
          </div>
        )}

        <SummaryCards transactions={transactions} />

        <FilterBar
          filterType={filterType}
          onFilterChange={setFilterType}
          onExport={handleExport}
          transactionCount={filteredTransactions.length}
        />

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Transactions
          </h2>
          <TransactionList
            transactions={transactions}
            filterType={filterType}
            onDeleteTransaction={deleteTransaction}
          />
        </div>
      </div>
    </div>
  );
};

export default TransactionDashboard;
