import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import VideoCall, {
  PreCallCheck,
} from "../components/skillVerification/VideoCall";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import LoadingState from "../components/dashboard/LoadingState";
import { 
  Loader2, 
  AlertCircle, 
  ArrowLeft, 
  Video, 
  ShieldCheck, 
  Monitor, 
  Mic, 
  Camera,
  Info,
  ChevronRight
} from "lucide-react";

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

        // Deterministic roomId fallback: use requestId if not already set
        const finalRoomId = data.request.roomId || `room-${requestId}`;
        setRoomId(finalRoomId);

        // If interviewer joins and roomId wasn't set, persist it to the record
        if (user.role === "interviewer" && !data.request.roomId) {
          await api.post(`/skill-verification/schedule/${requestId}`, {
            date: data.request.scheduledDate || new Date().toISOString(),
            time: data.request.scheduledTime || new Date().toLocaleTimeString(),
            roomId: finalRoomId,
          });
        }

        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || "Internal failure synchronizing verification session.");
        setLoading(false);
      }
    };

    fetchRequest();
  }, [requestId, api, user.role]);

  const handleEndCall = async (result) => {
    if (result?.completed && user.role === "interviewer") {
      navigate(`/interviewer?complete=${requestId}`);
    } else {
      navigate(
        user.role === "interviewer"
          ? "/interviewer"
          : "/dashboard/skill-verification",
      );
    }
  };

  if (loading) {
    return <LoadingState message="Synchronizing secure verification hub..." fullScreen />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-surface-muted/30">
        <Card className="border-none shadow-2xl max-w-md text-center p-12 bg-white">
          <div className="w-16 h-16 rounded-2xl bg-danger-light text-danger flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-text mb-2 font-heading">Protocol Failure</h3>
          <p className="text-sm text-text-muted mb-8 leading-relaxed font-medium">{error}</p>
          <Button
            onClick={() => navigate(-1)}
            variant="secondary"
            icon={ArrowLeft}
            className="w-full"
          >
            Return to Dashboard
          </Button>
        </Card>
      </div>
    );
  }

  if (!preCallComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-surface-muted/30 animate-in fade-in duration-700">
        <div className="w-full max-w-xl space-y-8">
          <div className="text-center mb-8">
             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/10 border border-brand/5 mb-4">
                <ShieldCheck className="w-3.5 h-3.5 text-brand" />
                <span className="text-[10px] font-bold text-brand uppercase tracking-widest">Secure Verification Environment</span>
             </div>
             <h1 className="text-3xl font-bold text-text font-heading tracking-tight">System Calibration</h1>
             <p className="text-sm text-text-muted mt-2 font-medium">Calibrate your hardware for the verification ritual.</p>
          </div>
          
          <div className="bg-white rounded-3xl shadow-2xl border-none p-2 overflow-hidden">
             <PreCallCheck onReady={() => setPreCallComplete(true)} />
          </div>

          <div className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-border shadow-sm">
             <div className="w-10 h-10 rounded-xl bg-surface-muted flex items-center justify-center shrink-0">
                <Info className="w-5 h-5 text-text-dim" />
             </div>
             <div>
                <p className="text-xs font-bold text-text uppercase tracking-widest">Protocol Tip</p>
                <p className="text-[11px] text-text-muted leading-relaxed mt-0.5">Ensure a stable network connection and clear acoustic environment for high-fidelity evaluation.</p>
             </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[200] bg-black overflow-hidden select-none">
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
