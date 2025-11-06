import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import type { Transaction } from "../types";

interface TransactionFormProps {
  onAddTransaction: (transaction: Transaction) => void;
  onClose?: () => void;
}

interface FormData {
  description: string;
  amount: string;
  type: "credit" | "debit";
}

const TransactionForm: React.FC<TransactionFormProps> = ({
  onAddTransaction,
  onClose,
}) => {
  const [formData, setFormData] = useState<FormData>({
    description: "",
    amount: "",
    type: "credit",
  });
  console.log("formData: ", formData);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.description.trim() || !formData.amount) {
      alert("Please fill in all fields");
      return;
    }

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      description: formData.description.trim(),
      amount: parseFloat(formData.amount),
      type: formData.type,
      date: new Date().toISOString().split("T")[0],
    };

    onAddTransaction(newTransaction);
    setFormData({ description: "", amount: "", type: "credit" });
    if (onClose) onClose();
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-4">Add New Transaction</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Description
          </label>
          <input
            type="text"
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full text-black px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter description"
            required
          />
        </div>

        <div>
          <label
            htmlFor="amount"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Amount
          </label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            className="w-full text-black px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="0.00"
            step="0.01"
            min="0"
            required
          />
        </div>

        <div>
          <label
            htmlFor="type"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Type
          </label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full text-black px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="credit">Credit</option>
            <option value="debit">Debit</option>
          </select>
        </div>

        <div className="flex gap-2 pt-2">
          <button
            type="submit"
            className="flex-1 bg-red-300 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          >
            Add Transaction
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="flex-1 text-white bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TransactionForm;
