// Deterministic demo-account seed data.
// Spread across the last ~45 days so the balance line chart has a full shape
// and the current month has enough signal for the dashboard + AI summary.

export const DEMO_EMAIL = "demo@fintrack.app";
export const DEMO_PASSWORD = "Demo1234";
export const DEMO_NAME = "Demo User";

type SeedRow = {
  user_id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  description: string;
  occurred_at: string;
};

export function generateDemoTransactions(userId: string): SeedRow[] {
  const today = new Date();
  const daysAgo = (n: number, hour = 12) => {
    const d = new Date(today);
    d.setDate(d.getDate() - n);
    d.setHours(hour, 0, 0, 0);
    return d.toISOString();
  };

  return [
    // ~6 weeks back — prior month
    { user_id: userId, type: "income", amount: 4800, category: "Salary", description: "Bi-monthly salary", occurred_at: daysAgo(45, 9) },
    { user_id: userId, type: "expense", amount: 1650, category: "Housing", description: "Rent — Apt #42", occurred_at: daysAgo(44, 8) },
    { user_id: userId, type: "expense", amount: 89.5, category: "Food", description: "Trader Joe's", occurred_at: daysAgo(42) },
    { user_id: userId, type: "expense", amount: 14.99, category: "Subscriptions", description: "Netflix", occurred_at: daysAgo(40) },
    { user_id: userId, type: "expense", amount: 52.3, category: "Transport", description: "Uber — Friday night", occurred_at: daysAgo(38, 22) },
    { user_id: userId, type: "expense", amount: 64, category: "Entertainment", description: "Movie + popcorn", occurred_at: daysAgo(36, 20) },
    { user_id: userId, type: "income", amount: 850, category: "Freelance", description: "Logo design project", occurred_at: daysAgo(34) },
    { user_id: userId, type: "expense", amount: 38.75, category: "Food", description: "Lunch with coworkers", occurred_at: daysAgo(32, 13) },
    { user_id: userId, type: "expense", amount: 120, category: "Utilities", description: "Electric + water", occurred_at: daysAgo(30) },
    { user_id: userId, type: "expense", amount: 24.5, category: "Food", description: "Coffee + pastry", occurred_at: daysAgo(28, 8) },
    { user_id: userId, type: "expense", amount: 95, category: "Shopping", description: "New jeans", occurred_at: daysAgo(26) },

    // Current month
    { user_id: userId, type: "income", amount: 4800, category: "Salary", description: "Bi-monthly salary", occurred_at: daysAgo(20, 9) },
    { user_id: userId, type: "expense", amount: 1650, category: "Housing", description: "Rent — Apt #42", occurred_at: daysAgo(19, 8) },
    { user_id: userId, type: "expense", amount: 45, category: "Entertainment", description: "Concert tickets", occurred_at: daysAgo(18, 20) },
    { user_id: userId, type: "expense", amount: 9.99, category: "Subscriptions", description: "Spotify", occurred_at: daysAgo(16) },
    { user_id: userId, type: "expense", amount: 78.2, category: "Food", description: "Whole Foods run", occurred_at: daysAgo(15, 17) },
    { user_id: userId, type: "expense", amount: 42, category: "Transport", description: "Gas station", occurred_at: daysAgo(14) },
    { user_id: userId, type: "expense", amount: 156.4, category: "Shopping", description: "New running shoes", occurred_at: daysAgo(12) },
    { user_id: userId, type: "expense", amount: 28, category: "Food", description: "Thai takeout", occurred_at: daysAgo(10, 19) },
    { user_id: userId, type: "expense", amount: 55, category: "Transport", description: "Uber to airport", occurred_at: daysAgo(8, 6) },
    { user_id: userId, type: "expense", amount: 18.75, category: "Food", description: "Brunch on Saturday", occurred_at: daysAgo(6, 11) },
    { user_id: userId, type: "expense", amount: 65, category: "Entertainment", description: "Museum + drinks", occurred_at: daysAgo(5, 19) },
    { user_id: userId, type: "expense", amount: 12.5, category: "Food", description: "Bagel & coffee", occurred_at: daysAgo(3, 8) },
    { user_id: userId, type: "expense", amount: 49.99, category: "Shopping", description: "Amazon order", occurred_at: daysAgo(2) },
    { user_id: userId, type: "income", amount: 450, category: "Freelance", description: "Website revision", occurred_at: daysAgo(1) },
    { user_id: userId, type: "expense", amount: 22, category: "Transport", description: "Metro pass", occurred_at: daysAgo(0, 8) },
  ];
}
