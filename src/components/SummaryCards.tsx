import type { Transaction } from "../types";

interface SummaryCardsProps {
  transactions: Transaction[];
}

interface SummaryCard {
  title: string;
  amount: number;
  color: string;
  bgColor: string;
  icon: string;
}

const SummaryCards: React.FC<SummaryCardsProps> = ({ transactions }) => {
  const totals = transactions.reduce(
    (acc, transaction) => {
      if (transaction.type === "credit") {
        acc.inflow += transaction.amount;
      } else {
        acc.outflow += transaction.amount;
      }
      return acc;
    },
    { inflow: 0, outflow: 0 }
  );

  const balance = totals.inflow - totals.outflow;

  const cards: SummaryCard[] = [
    {
      title: "Total Inflow",
      amount: totals.inflow,
      color: "text-green-600",
      bgColor: "bg-green-50",
      icon: "↑",
    },
    {
      title: "Total Outflow",
      amount: totals.outflow,
      color: "text-red-600",
      bgColor: "bg-red-50",
      icon: "↓",
    },
    {
      title: "Net Balance",
      amount: balance,
      color: balance >= 0 ? "text-blue-600" : "text-orange-600",
      bgColor: "bg-blue-50",
      icon: balance >= 0 ? "↗" : "↘",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`${card.bgColor} p-4 rounded-lg shadow border`}
        >
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-medium text-gray-600">
                {card.title}
              </h3>
              <p className={`text-2xl font-bold ${card.color} mt-1`}>
                ${card.amount.toFixed(2)}
              </p>
            </div>
            <span className={`text-2xl ${card.color}`}>{card.icon}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
