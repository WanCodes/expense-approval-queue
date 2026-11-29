import { Expense } from "../types/expense";

export const mockExpenses: Expense[] = [
  {
    id: 1,
    amount: 12.99,
    employee_name: "Steve Kam",
    status: "pending",
    date: "2026-01-20T09:15:00.000Z",
    merchant: "Starbucks",
    category: "Meals",
  },
  {
    id: 2,
    amount: 22.99,
    employee_name: "John Smith",
    status: "pending",
    date: "2026-01-23T14:40:00.000Z",
    merchant: "Uber",
    category: "Travel",
  },
  {
    id: 3,
    amount: 32.99,
    employee_name: "Jane Doe",
    status: "approved",
    date: "2026-01-25T11:05:00.000Z",
    merchant: "Amazon",
    category: "Office Supplies",
  },
  {
    id: 4,
    amount: 42.99,
    employee_name: "Jim Beam",
    status: "rejected",
    date: "2026-01-27T18:30:00.000Z",
    merchant: "Hilton",
    category: "Lodging",
  },
];
