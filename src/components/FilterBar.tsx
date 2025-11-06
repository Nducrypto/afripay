import { useLocalStorage } from "../hooks/useLocalStorage";
import type { FilterType, Transaction } from "../types";
import ExportButton from "./ExportButton";

interface FilterBarProps {
  filterType: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onExport: (format: "csv" | "xlsx") => void;
  transactionCount: number;
}

interface FilterOption {
  key: FilterType;
  label: string;
}

const FilterBar: React.FC<FilterBarProps> = ({
  filterType,
  onFilterChange,
  onExport,
  transactionCount,
}) => {
  const [transactions] = useLocalStorage<Transaction[]>("transactions", []);
  const filters: FilterOption[] = [
    { key: "all", label: "All Transactions" },
    { key: "credit", label: "Credits Only" },
    { key: "debit", label: "Debits Only" },
  ];

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.key}
            onClick={() => onFilterChange(filter.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filterType === filter.key
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {filter.label}
          </button>
        ))}
        <span className="px-3 py-2 text-sm text-gray-500">
          {transactionCount} transactions
        </span>
      </div>

      <div className="flex gap-2">
        {transactions?.length > 0 && (
          <ExportButton onExport={onExport} format="csv" label="Export CSV" />
        )}
        {transactions?.length > 0 && (
          <ExportButton
            onExport={onExport}
            format="xlsx"
            label="Export Excel"
          />
        )}{" "}
      </div>
    </div>
  );
};

export default FilterBar;
