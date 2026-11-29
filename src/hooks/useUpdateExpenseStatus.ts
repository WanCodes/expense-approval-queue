import { useMutation, useQueryClient } from "@tanstack/react-query";
import { approveExpense, rejectExpense } from "../api/expenses";
import { ExpenseDecision } from "../types/expense";

export interface UpdateExpenseStatusVars {
  id: number;
  status: ExpenseDecision;
}

export function useUpdateExpenseStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: UpdateExpenseStatusVars) =>
      status === "approved" ? approveExpense(id) : rejectExpense(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
    },
  });
}
