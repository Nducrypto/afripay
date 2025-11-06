import { useState } from "react";

interface ExportButtonProps {
  onExport: (format: "csv" | "xlsx") => Promise<void> | void;
  format: "csv" | "xlsx";
  label: string;
}

const ExportButton: React.FC<ExportButtonProps> = ({
  onExport,
  format,
  label,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    setIsLoading(true);
    try {
      await onExport(format);
    } catch (error) {
      console.error("Export failed:", error);
      alert("Export failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={`px-4 py-2 text-white rounded-md focus:outline-none focus:ring-2 text-sm transition-colors flex items-center gap-2 ${
        format === "csv"
          ? "bg-green-600 hover:bg-green-700 focus:ring-green-500"
          : "bg-green-700 hover:bg-green-800 focus:ring-green-600"
      } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      {isLoading ? (
        <>
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          Exporting...
        </>
      ) : (
        <>
          <FileIcon format={format} />
          {label}
        </>
      )}
    </button>
  );
};

const FileIcon: React.FC<{ format: "csv" | "xlsx" }> = ({ format }) => {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      {format === "csv" ? (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      ) : (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      )}
    </svg>
  );
};

export default ExportButton;
