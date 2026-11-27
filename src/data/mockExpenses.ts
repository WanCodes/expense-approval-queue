import { Expense } from "../types/expense";

export const mockExpenses: Expense[] = [
  {
    id: 1,
    amount: 12.99,
    employee_name: "Steve Kam",
    status: "pending",
    date: "20-01-2026",
    merchant: "Starbucks",
    category: "Meals",
  },
  {
    id: 2,
    amount: 22.99,
    employee_name: "John Smith",
    status: "pending",
    date: "23-01-2026",
    merchant: "Uber",
    category: "Travel",
  },
  {
    id: 3,
    amount: 32.99,
    employee_name: "Jane Doe",
    status: "approved",
    date: "25-01-2026",
    merchant: "Amazon",
    category: "Office Supplies",
  },
  {
    id: 4,
    amount: 42.99,
    employee_name: "Jim Beam",
    status: "rejected",
    date: "27-01-2026",
    merchant: "Hilton",
    category: "Lodging",
  },
];
