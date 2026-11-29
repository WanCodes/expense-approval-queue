import { Alert, AlertTitle, Button } from "@mui/material";
import { Component, ErrorInfo, ReactNode, createRef } from "react";

interface AppErrorBoundaryProps {
  children: ReactNode;
  onReset?: () => void;
  /** When these values change, clear any captured error without remounting children. */
  resetKeys?: ReadonlyArray<string | number>;
}

interface AppErrorBoundaryState {
  error: Error | null;
}

function didResetKeysChange(
  prevKeys: ReadonlyArray<string | number> | undefined,
  nextKeys: ReadonlyArray<string | number> | undefined
): boolean {
  if (prevKeys === nextKeys) {
    return false;
  }
  if (!prevKeys || !nextKeys || prevKeys.length !== nextKeys.length) {
    return true;
  }
  return prevKeys.some((key, index) => key !== nextKeys[index]);
}

export class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = { error: null };
  private alertRef = createRef<HTMLDivElement>();

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Expense queue error boundary caught:", error, info);
  }

  componentDidUpdate(
    prevProps: AppErrorBoundaryProps,
    prevState: AppErrorBoundaryState
  ): void {
    if (
      this.state.error &&
      didResetKeysChange(prevProps.resetKeys, this.props.resetKeys)
    ) {
      this.props.onReset?.();
      this.setState({ error: null });
      return;
    }

    if (!prevState.error && this.state.error) {
      this.alertRef.current?.focus();
    }
  }

  private handleReset = (): void => {
    this.props.onReset?.();
    this.setState({ error: null });
  };

  render() {
    const { error } = this.state;

    if (error) {
      return (
        <Alert
          ref={this.alertRef}
          severity="error"
          variant="outlined"
          tabIndex={-1}
          action={
            <Button color="inherit" size="small" onClick={this.handleReset}>
              Try again
            </Button>
          }
          sx={{ alignItems: "center", outline: "none" }}
        >
          <AlertTitle>Something went wrong</AlertTitle>
          {error.message || "An unexpected error occurred."}
        </Alert>
      );
    }

    return this.props.children;
  }
}
