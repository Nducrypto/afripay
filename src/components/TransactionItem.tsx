import type { Transaction } from "../types";

interface TransactionItemProps {
  transaction: Transaction;
  onDelete: (id: string) => void;
}

const TransactionItem: React.FC<TransactionItemProps> = ({
  transaction,
  onDelete,
}) => {
  const isCredit = transaction.type === "credit";

  const handleDelete = () => {
    if (
      window.confirm(
        `Are you sure you want to delete "${transaction.description}"?`
      )
    ) {
      onDelete(transaction.id);
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow border hover:shadow-md transition-all duration-200 group">
      <div className="flex items-center justify-between">
        {/* Left side - Description and Date */}
        <div className="flex items-center space-x-4 flex-1 min-w-0">
          {/* Icon based on transaction type */}
          <div
            className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
              isCredit
                ? "bg-green-100 text-green-600"
                : "bg-red-100 text-red-600"
            }`}
          >
            {isCredit ? (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            )}
          </div>

          {/* Text content */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">
              {transaction.description}
            </h3>
            <div className="flex items-center space-x-2 mt-1">
              <p className="text-sm text-gray-500">
                {new Date(transaction.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
              <span
                className={`inline-block px-2 py-1 text-xs rounded-full font-medium ${
                  isCredit
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {transaction.type.charAt(0).toUpperCase() +
                  transaction.type.slice(1)}
              </span>
            </div>
          </div>
        </div>

        {/* Right side - Amount and Actions */}
        <div className="flex items-center space-x-4 ml-4">
          {/* Amount */}
          <div className="text-right">
            <p
              className={`text-lg font-bold ${
                isCredit ? "text-green-600" : "text-red-600"
              }`}
            >
              {isCredit ? "+" : "-"}${transaction.amount.toFixed(2)}
            </p>
          </div>

          {/* Delete Button - Shows on hover */}
          <button
            onClick={handleDelete}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full"
            title="Delete transaction"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionItem;
