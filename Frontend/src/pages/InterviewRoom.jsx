import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import VideoCall, {
  PreCallCheck,
} from "../components/skillVerification/VideoCall";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { Loader2, AlertCircle, ArrowLeft } from "lucide-react";

export default function InterviewRoom() {
  const { requestId } = useParams();
  const navigate = useNavigate();
  const { user, api } = useAuth();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [preCallComplete, setPreCallComplete] = useState(false);
  const [roomId, setRoomId] = useState(null);

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const { data } = await api.get(
          `/skill-verification/request/${requestId}`,
        );
        setRequest(data.request);

        // Generate or use existing room ID
        const existingRoomId =
          data.request.roomId || `interview-${requestId}-${Date.now()}`;
        setRoomId(existingRoomId);

        // If interviewer, update room ID in backend
        if (user.role === "interviewer" && !data.request.roomId) {
          await api.post(`/skill-verification/schedule/${requestId}`, {
            date: data.request.scheduledDate,
            time: data.request.scheduledTime,
            roomId: existingRoomId,
          });
        }

        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load interview");
        setLoading(false);
      }
    };

    fetchRequest();
  }, [requestId, api, user.role]);

  const handleEndCall = async (result) => {
    if (result?.completed && user.role === "interviewer") {
      // Navigate to results submission
      navigate(`/interviewer?complete=${requestId}`);
    } else {
      // Go back to dashboard
      navigate(
        user.role === "interviewer"
          ? "/interviewer"
          : "/dashboard/skill-verification",
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-accent mx-auto mb-4" />
          <p className="text-text-light">Loading interview...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="border border-error/30 max-w-md text-center p-8">
          <div className="w-16 h-16 rounded-full bg-error/10 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-error" />
          </div>
          <h3 className="text-lg font-semibold text-text mb-2">Error</h3>
          <p className="text-text-light mb-6">{error}</p>
          <Button
            onClick={() => navigate(-1)}
            variant="secondary"
            icon={ArrowLeft}
          >
            Go Back
          </Button>
        </Card>
      </div>
    );
  }

  if (!preCallComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-surface">
        <div className="w-full max-w-lg">
          <PreCallCheck onReady={() => setPreCallComplete(true)} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ height: "100vh", width: "100vw", overflow: "hidden", position: "fixed", top: 0, left: 0 }}>
      <VideoCall
        roomId={roomId}
        userId={user._id}
        userName={user.name}
        onEndCall={handleEndCall}
        isInterviewer={user.role === "interviewer"}
        scheduledTime={request?.scheduledDate}
      />
    </div>
  );
}
