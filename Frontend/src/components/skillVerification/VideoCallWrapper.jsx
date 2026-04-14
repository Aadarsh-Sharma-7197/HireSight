import { useState, useEffect } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import { Loader2, AlertCircle } from "lucide-react";

// Lazy load the VideoCall component to avoid initialization issues
export default function VideoCallWrapper(props) {
  const [VideoCallComponent, setVideoCallComponent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadComponent = async () => {
      try {
        const module = await import("./VideoCall.jsx");
        setVideoCallComponent(() => module.default);
        setLoading(false);
      } catch (err) {
        console.error("Failed to load VideoCall component:", err);
        setError("Failed to load video call component. Please try again.");
        setLoading(false);
      }
    };

    loadComponent();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-accent mx-auto mb-4" />
          <p className="text-text-light">Loading video call...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen flex items-center justify-center p-4">
        <Card className="border border-error/30 max-w-md text-center p-8">
          <div className="w-16 h-16 rounded-full bg-error/10 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-error" />
          </div>
          <h3 className="text-lg font-semibold text-text mb-2">Error</h3>
          <p className="text-text-light mb-6">{error}</p>
          <Button onClick={props.onEndCall} variant="secondary">
            Go Back
          </Button>
        </Card>
      </div>
    );
  }

  if (!VideoCallComponent) {
    return null;
  }

  return <VideoCallComponent {...props} />;
}
