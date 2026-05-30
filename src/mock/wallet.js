export const mockWallet = {
  balance: 2845.50,
  currency: "NGN",
  fuel_points: 1240,
  cards_on_file: ["VISA", "MC"],
};

export const mockTransactions = [
  {
    id: "txn-001",
    type: "topup",           // topup | fuel_payment | withdrawal
    label: "Top Up via Visa •••• 4242",
    amount: 500.00,
    status: "COMPLETED",     // COMPLETED | PENDING | FAILED
    created_at: "2025-03-04T10:45:00Z",
  },
  {
    id: "txn-002",
    type: "fuel_payment",
    label: "Fuel Payment - Shell",
    amount: -78.45,
    status: "COMPLETED",
    created_at: "2025-03-03T18:12:00Z",
  },
  {
    id: "txn-003",
    type: "withdrawal",
    label: "Wallet Withdrawal",
    amount: -120.00,
    status: "PENDING",
    created_at: "2023-10-24T00:00:00Z",
  },
];