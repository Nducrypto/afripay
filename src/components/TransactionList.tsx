import type { Transaction, FilterType } from "../types";
import TransactionItem from "./TransactionItem";

interface TransactionListProps {
  transactions: Transaction[];
  filterType: FilterType;
  onDeleteTransaction: (id: string) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({
  transactions,
  filterType,
  onDeleteTransaction,
}) => {
  const filteredTransactions = transactions.filter((transaction) => {
    if (filterType === "all") return true;
    return transaction.type === filterType;
  });

  if (filteredTransactions.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">💸</div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">
          No transactions found
        </h3>
        <p className="text-gray-500">
          {filterType !== "all"
            ? `No ${filterType} transactions to display.`
            : "Start by adding your first transaction above."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {filteredTransactions.map((transaction) => (
        <TransactionItem
          key={transaction.id}
          transaction={transaction}
          onDelete={onDeleteTransaction}
        />
      ))}
    </div>
  );
};

export default TransactionList;
