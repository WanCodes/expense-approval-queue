import { faker } from "@faker-js/faker";
import { Factory } from "fishery";
import { Expense, ExpenseStatus } from "../../features/expenses/types/expense";

const STATUSES: ExpenseStatus[] = ["pending", "approved", "rejected"];
const CATEGORIES = ["Meals", "Travel", "Lodging", "Office Supplies", "Software"];

export const expenseFactory = Factory.define<Expense>(({ sequence }) => ({
  id: sequence,
  amount: Number(faker.finance.amount(5, 500, 2)),
  employee_name: faker.person.fullName(),
  status: faker.helpers.arrayElement(STATUSES),
  date: faker.date.recent(90).toISOString(),
  merchant: faker.company.name(),
  category: faker.helpers.arrayElement(CATEGORIES),
}));

export function buildPendingExpenses(count = 5): Expense[] {
  return expenseFactory.buildList(count, { status: "pending" });
}

export function buildMixedExpenses(count = 12): Expense[] {
  return expenseFactory.buildList(count);
}
