import { Alert, AlertTitle, Button } from "@mui/material";
import { Component, ErrorInfo, ReactNode, createRef } from "react";

interface AppErrorBoundaryProps {
  children: ReactNode;
  onReset?: () => void;
}

interface AppErrorBoundaryState {
  error: Error | null;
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
    _prevProps: AppErrorBoundaryProps,
    prevState: AppErrorBoundaryState
  ): void {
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
