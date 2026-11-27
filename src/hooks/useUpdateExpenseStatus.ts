import { useMutation, useQueryClient } from "@tanstack/react-query";
import { approveExpense, rejectExpense } from "../api/expenses";
import { ExpenseStatus } from "../types/expense";

type DecisionStatus = Extract<ExpenseStatus, "approved" | "rejected">;

interface UpdateExpenseStatusVars {
  id: number;
  status: DecisionStatus;
}

export function useUpdateExpenseStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: UpdateExpenseStatusVars) =>
      status === "approved" ? approveExpense(id) : rejectExpense(id),
    throwOnError: true,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
    },
  });
}
