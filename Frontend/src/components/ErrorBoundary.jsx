import { Component } from "react";
import Card from "./ui/Card";
import Button from "./ui/Button";
import { AlertCircle, RefreshCw } from "lucide-react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  // eslint-disable-next-line no-unused-vars
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
    this.setState({ error, errorInfo });
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-surface">
          <Card className="border border-error/30 max-w-lg w-full p-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-error/10 flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-error" />
              </div>
              <h2 className="text-xl font-bold text-text mb-2">
                Something went wrong
              </h2>
              <p className="text-text-light mb-6">
                We apologize for the inconvenience. An unexpected error has
                occurred.
              </p>

              {this.state.error && (
                <div className="bg-surface-secondary rounded-lg p-4 mb-6 text-left overflow-auto max-h-40">
                  <p className="text-sm font-mono text-error mb-2">
                    {this.state.error.toString()}
                  </p>
                  {this.state.errorInfo && (
                    <pre className="text-xs text-text-lighter">
                      {this.state.errorInfo.componentStack}
                    </pre>
                  )}
                </div>
              )}

              <div className="flex gap-3 justify-center">
                <Button
                  onClick={this.handleReload}
                  variant="primary"
                  icon={RefreshCw}
                >
                  Reload Page
                </Button>
                <Button onClick={this.handleGoHome} variant="secondary">
                  Go Home
                </Button>
              </div>
            </div>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
