export type Transaction = {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: "income" | "expense";
  merchant: string;
  status: "completed" | "pending";
};

export const mockTransactions: Transaction[] = [
  { id: "tx-001", date: "2026-04-01T14:32:00Z", amount: 120.50, category: "Groceries", type: "expense", merchant: "Whole Foods Market", status: "completed" },
  { id: "tx-002", date: "2026-04-01T09:15:00Z", amount: 3200.00, category: "Salary", type: "income", merchant: "Stripe Inc.", status: "completed" },
  { id: "tx-003", date: "2026-03-31T18:45:00Z", amount: 45.00, category: "Entertainment", type: "expense", merchant: "Netflix Standard", status: "completed" },
  { id: "tx-004", date: "2026-03-30T12:00:00Z", amount: 8.50, category: "Food & Dining", type: "expense", merchant: "Starbucks", status: "completed" },
  { id: "tx-005", date: "2026-03-29T20:10:00Z", amount: 154.20, category: "Shopping", type: "expense", merchant: "Amazon.com", status: "completed" },
  { id: "tx-006", date: "2026-03-28T10:05:00Z", amount: 250.00, category: "Freelance", type: "income", merchant: "Acme Corp Design", status: "completed" },
  { id: "tx-007", date: "2026-03-27T16:20:00Z", amount: 1200.00, category: "Housing", type: "expense", merchant: "Avalon Apartments", status: "pending" },
  { id: "tx-008", date: "2026-03-26T22:30:00Z", amount: 34.99, category: "Transport", type: "expense", merchant: "Uber Rides", status: "completed" },
];
