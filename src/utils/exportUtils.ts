import { utils, writeFile } from "xlsx";
import type { Transaction, FilterType } from "../types";

export const exportToCSV = (
  transactions: Transaction[],
  filterType: FilterType
): void => {
  try {
    const filteredTransactions = filterTransactions(transactions, filterType);

    // Add BOM (Byte Order Mark) for UTF-8 to help with Excel compatibility
    const BOM = "\uFEFF";

    const headers = ["ID", "Description", "Amount", "Type", "Date"];
    const csvContent = [
      headers.join(","),
      ...filteredTransactions.map((transaction) =>
        [
          transaction.id,
          `"${transaction.description.replace(/"/g, '""')}"`,
          transaction.amount.toFixed(2),
          transaction.type,
          transaction.date,
        ].join(",")
      ),
    ].join("\r\n"); // Use \r\n for Windows compatibility

    const blob = new Blob([BOM + csvContent], {
      type: "text/csv; charset=utf-8",
    });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");

    if (typeof link.download !== "undefined") {
      const timestamp = new Date().toISOString().split("T")[0];
      link.download = `transactions-${filterType}-${timestamp}.csv`;
      link.href = url;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      window.open(url);
    }

    setTimeout(() => {
      window.URL.revokeObjectURL(url);
    }, 100);
  } catch (error) {
    alert("Failed to export CSV. Please try again.");
  }
};
export const exportToXLSX = (
  transactions: Transaction[],
  filterType: FilterType
): void => {
  const filteredTransactions = filterTransactions(transactions, filterType);

  const worksheetData = filteredTransactions.map((transaction) => ({
    ID: transaction.id,
    Description: transaction.description,
    Amount: transaction.amount,
    Type: transaction.type.toUpperCase(),
    Date: formatDateForExcel(transaction.date),
    "Amount Type": transaction.type === "credit" ? "INFLOW" : "OUTFLOW",
  }));

  const worksheet = utils.json_to_sheet(worksheetData);

  // Set column widths for better readability
  const columnWidths = [
    { wch: 15 },
    { wch: 30 },
    { wch: 15 },
    { wch: 10 },
    { wch: 12 },
    { wch: 12 },
  ];
  worksheet["!cols"] = columnWidths;

  // Add header style (bold)
  const range = utils.decode_range(worksheet["!ref"] || "A1:F1");
  for (let C = range.s.c; C <= range.e.c; ++C) {
    const address = utils.encode_cell({ r: range.s.r, c: C });
    if (!worksheet[address]) continue;
    worksheet[address].s = {
      font: { bold: true },
      fill: { fgColor: { rgb: "E6E6FA" } },
    };
  }

  // Add number formatting for amount column
  const amountColIndex = 2; // Column C (0-based index)
  for (let R = range.s.r + 1; R <= range.e.r; ++R) {
    const address = utils.encode_cell({ r: R, c: amountColIndex });
    if (worksheet[address]) {
      worksheet[address].z = "#,##0.00";

      // Color code amounts based on type
      const typeAddress = utils.encode_cell({ r: R, c: 5 }); // Amount Type column
      if (worksheet[typeAddress]?.v === "INFLOW") {
        worksheet[address].s = { font: { color: { rgb: "008000" } } };
      } else {
        worksheet[address].s = { font: { color: { rgb: "FF0000" } } };
      }
    }
  }

  const workbook = utils.book_new();
  utils.book_append_sheet(workbook, worksheet, "Transactions");

  addSummarySheet(workbook, filteredTransactions);

  const timestamp = new Date().toISOString().split("T")[0];
  const filename = `transactions-${filterType}-${timestamp}.xlsx`;

  writeFile(workbook, filename);
};

const addSummarySheet = (workbook: any, transactions: Transaction[]): void => {
  const summaryData = calculateSummary(transactions);

  const summaryWorksheet = utils.aoa_to_sheet([
    ["TRANSACTION SUMMARY", "", "", ""],
    ["", "", "", ""],
    ["Total Transactions:", transactions.length, "", ""],
    [
      "Credit Transactions:",
      transactions.filter((t) => t.type === "credit").length,
      "",
      "",
    ],
    [
      "Debit Transactions:",
      transactions.filter((t) => t.type === "debit").length,
      "",
      "",
    ],
    ["", "", "", ""],
    ["TOTAL INFLOW:", `$${summaryData.inflow.toFixed(2)}`, "", ""],
    ["TOTAL OUTFLOW:", `$${summaryData.outflow.toFixed(2)}`, "", ""],
    ["NET BALANCE:", `$${summaryData.balance.toFixed(2)}`, "", ""],
    ["", "", "", ""],
    ["Generated on:", new Date().toLocaleDateString(), "", ""],
    ["Generated at:", new Date().toLocaleTimeString(), "", ""],
  ]);

  summaryWorksheet["A1"].s = {
    font: { bold: true, sz: 16 },
    alignment: { horizontal: "center" },
  };

  // Merge title cells
  if (!summaryWorksheet["!merges"]) summaryWorksheet["!merges"] = [];
  summaryWorksheet["!merges"].push({ s: { r: 0, c: 0 }, e: { r: 0, c: 3 } });

  // Summary headers styling
  for (let R = 2; R <= 8; R++) {
    const address = utils.encode_cell({ r: R, c: 0 });
    if (summaryWorksheet[address]) {
      summaryWorksheet[address].s = { font: { bold: true } };
    }
  }

  // Amount styling
  [6, 7, 8].forEach((row) => {
    const address = utils.encode_cell({ r: row, c: 1 });
    if (summaryWorksheet[address]) {
      const isPositive = row === 6 || (row === 8 && summaryData.balance >= 0);
      summaryWorksheet[address].s = {
        font: {
          bold: true,
          color: { rgb: isPositive ? "008000" : "FF0000" },
        },
      };
    }
  });

  summaryWorksheet["!cols"] = [
    { wch: 20 },
    { wch: 15 },
    { wch: 10 },
    { wch: 10 },
  ];

  utils.book_append_sheet(workbook, summaryWorksheet, "Summary");
};

const calculateSummary = (
  transactions: Transaction[]
): { inflow: number; outflow: number; balance: number } => {
  return transactions.reduce(
    (acc, transaction) => {
      if (transaction.type === "credit") {
        acc.inflow += transaction.amount;
      } else {
        acc.outflow += transaction.amount;
      }
      acc.balance = acc.inflow - acc.outflow;
      return acc;
    },
    { inflow: 0, outflow: 0, balance: 0 }
  );
};

const formatDateForExcel = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const filterTransactions = (
  transactions: Transaction[],
  filterType: FilterType
): Transaction[] => {
  switch (filterType) {
    case "credit":
      return transactions.filter((t) => t.type === "credit");
    case "debit":
      return transactions.filter((t) => t.type === "debit");
    default:
      return transactions;
  }
};
