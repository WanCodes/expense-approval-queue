import { useMutation, useQueryClient } from "@tanstack/react-query";
import { approveExpense, rejectExpense } from "../api/expenses";
import { Expense, ExpenseDecision, PaginatedExpenses } from "../types/expense";

export interface UpdateExpenseStatusVars {
  id: number;
  status: ExpenseDecision;
}

function patchExpenseInPage(
  current: PaginatedExpenses | undefined,
  expense: Expense
): PaginatedExpenses | undefined {
  if (!current) {
    return current;
  }

  const index = current.data.findIndex((item) => item.id === expense.id);
  if (index === -1) {
    return current;
  }

  const data = [...current.data];
  data[index] = expense;
  return { ...current, data };
}

function applyExpenseToCaches(
  queryClient: ReturnType<typeof useQueryClient>,
  expense: Expense
) {
  queryClient.setQueriesData<PaginatedExpenses>(
    { queryKey: ["expenses"] },
    (current: PaginatedExpenses | undefined) =>
      patchExpenseInPage(current, expense)
  );
}

export function useUpdateExpenseStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: UpdateExpenseStatusVars) =>
      status === "approved" ? approveExpense(id) : rejectExpense(id),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: ["expenses"] });

      const previous = queryClient.getQueriesData<PaginatedExpenses>({
        queryKey: ["expenses"],
      });

      queryClient.setQueriesData<PaginatedExpenses>(
        { queryKey: ["expenses"] },
        (current: PaginatedExpenses | undefined) => {
          if (!current) {
            return current;
          }

          const index = current.data.findIndex((item) => item.id === id);
          if (index === -1) {
            return current;
          }

          const data = [...current.data];
          data[index] = { ...data[index], status };
          return { ...current, data };
        }
      );

      return { previous };
    },
    onError: (_error, _variables, context) => {
      context?.previous.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });
    },
    onSuccess: (updatedExpense) => {
      applyExpenseToCaches(queryClient, updatedExpense);
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ["expenses"] });
    },
  });
}
