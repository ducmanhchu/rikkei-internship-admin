import React from "react";

type ErrorBoundaryProps = React.PropsWithChildren<{ readonly fallback: React.ReactNode | ((error: unknown) => React.ReactNode) }>;
type ErrorBoundaryState = { hasError: boolean, error: unknown };

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false, error: undefined };
    }

    static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
        return { hasError: true, error };
    }

    render(): React.ReactNode {
        if (this.state.hasError) {
            return typeof this.props.fallback == "function" ? this.props.fallback(this.state.error) : this.props.fallback;
        }

        return this.props.children;
    }
}