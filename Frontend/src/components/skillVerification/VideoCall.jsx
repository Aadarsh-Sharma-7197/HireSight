import { useEffect, useRef, useState } from "react";
import {
  PhoneOff,
  Mic,
  MicOff,
  Video,
  VideoOff,
} from "lucide-react";
import Button from "../ui/Button";
import Card from "../ui/Card";

// Get ZegoCloud credentials from environment
const APP_ID = import.meta.env.VITE_ZEGO_APP_ID;
const SERVER_SECRET = import.meta.env.VITE_ZEGO_SERVER_SECRET;

export default function VideoCall({
  roomId,
  userId,
  userName,
  onEndCall,
  isInterviewer = false,
  scheduledTime,
}) {
  const videoContainerRef = useRef(null);
  const zpRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    let timer;
    let ZegoUIKitPrebuilt = null;
    let isMounted = true;

    const initZego = async () => {
      try {
        // Dynamically import ZegoCloud
        const zegoModule = await import("@zegocloud/zego-uikit-prebuilt");

        if (!isMounted) return;

        ZegoUIKitPrebuilt = zegoModule.ZegoUIKitPrebuilt;

        if (!APP_ID || !SERVER_SECRET) {
          throw new Error(
            "ZegoCloud credentials not configured. Please set VITE_ZEGO_APP_ID and VITE_ZEGO_SERVER_SECRET environment variables.",
          );
        }

        // Generate Kit Token
        const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
          parseInt(APP_ID),
          SERVER_SECRET,
          roomId,
          userId,
          userName,
          720, // Token expiry in minutes
        );

        // Create instance
        const zp = ZegoUIKitPrebuilt.create(kitToken);
        zpRef.current = zp;

        // Join room
        zp.joinRoom({
          container: videoContainerRef.current,
          sharedLinks: [
            {
              name: "Copy Link",
              url: `${window.location.origin}/interview/${roomId}`,
            },
          ],
          scenario: {
            mode: ZegoUIKitPrebuilt.OneONoneCall,
          },
          showScreenSharingButton: true,
          showTurnOffRemoteCameraButton: false,
          showTurnOffRemoteMicrophoneButton: false,
          showRemoveUserButton: false,
          showLayoutButton: false,
          showNonVideoUser: true,
          showUserList: false,
          lowerLeftNotification: {
            showUserJoinAndLeave: true,
            showTextChat: true,
          },
          branding: {
            logoURL: "/favicon.svg",
          },
          onJoinRoom: () => {
            if (!isMounted) return;
            // Start call duration timer
            timer = setInterval(() => {
              if (isMounted) {
                setCallDuration((prev) => prev + 1);
              }
            }, 1000);
          },
          onLeaveRoom: () => {
            if (timer) clearInterval(timer);
            onEndCall?.();
          },
          onError: (err) => {
            console.error("ZegoCloud Error:", err);
            if (isMounted) {
              setError(
                "Failed to initialize video call: " +
                  (err.message || "Unknown error"),
              );
              setIsLoading(false);
            }
          },
        });

        // Hide loading overlay so the user can see ZegoCloud's pre-join UI
        if (isMounted) {
          setIsLoading(false);
        }
      } catch (err) {
        console.error("Video Call Init Error:", err);
        if (isMounted) {
          setError(err.message || "Failed to initialize video call");
          setIsLoading(false);
        }
      }
    };

    initZego();

    return () => {
      isMounted = false;
      if (timer) clearInterval(timer);
      if (zpRef.current) {
        try {
          zpRef.current.destroy();
        } catch (e) {
          console.error("Error destroying Zego instance:", e);
        }
      }
    };
  }, [roomId, userId, userName, onEndCall]);

  // Format duration
  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Toggle mute
  const toggleMute = () => {
    if (
      zpRef.current &&
      zpRef.current.turnMicrophoneOn &&
      zpRef.current.turnMicrophoneOff
    ) {
      if (isMuted) {
        zpRef.current.turnMicrophoneOn();
      } else {
        zpRef.current.turnMicrophoneOff();
      }
      setIsMuted(!isMuted);
    }
  };

  // Toggle video
  const toggleVideo = () => {
    if (
      zpRef.current &&
      zpRef.current.turnCameraOn &&
      zpRef.current.turnCameraOff
    ) {
      if (isVideoOff) {
        zpRef.current.turnCameraOn();
      } else {
        zpRef.current.turnCameraOff();
      }
      setIsVideoOff(!isVideoOff);
    }
  };

  // Toggle screen share
  const toggleScreenShare = () => {
    if (
      zpRef.current &&
      zpRef.current.startScreenSharing &&
      zpRef.current.stopScreenSharing
    ) {
      if (isScreenSharing) {
        zpRef.current.stopScreenSharing();
      } else {
        zpRef.current.startScreenSharing();
      }
      setIsScreenSharing(!isScreenSharing);
    }
  };

  // End call
  const handleEndCall = () => {
    if (zpRef.current) {
      zpRef.current.destroy();
    }
    onEndCall?.();
  };

  if (error) {
    const isCredentialError = error.includes(
      "ZegoCloud credentials not configured",
    );

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-6">
        <Card className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-2xl max-w-lg w-full overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-red-500 to-rose-600 p-6 text-center">
            <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur flex items-center justify-center mx-auto mb-4">
              <PhoneOff className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">
              {isCredentialError
                ? "Video Call Setup Required"
                : "Connection Error"}
            </h2>
          </div>

          <div className="p-8">
            {isCredentialError ? (
              <div className="space-y-6">
                <div className="text-center">
                  <p className="text-slate-600 dark:text-slate-300 mb-4">
                    Video calling is not yet configured. To enable video
                    interviews, you need to set up ZegoCloud credentials.
                  </p>
                </div>

                <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-5">
                  <h4 className="font-semibold text-amber-800 dark:text-amber-400 mb-3 flex items-center gap-2">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Quick Setup Guide
                  </h4>
                  <ol className="text-sm text-amber-700 dark:text-amber-300 space-y-2 list-decimal list-inside">
                    <li>
                      Create a free account at{" "}
                      <a
                        href="https://console.zegocloud.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-medium"
                      >
                        ZegoCloud Console
                      </a>
                    </li>
                    <li>Create a new "Video Call" project</li>
                    <li>Copy your App ID and Server Secret</li>
                    <li>
                      Add them to your{" "}
                      <code className="bg-amber-100 dark:bg-amber-900/40 px-1.5 py-0.5 rounded">
                        .env
                      </code>{" "}
                      file
                    </li>
                    <li>Restart the frontend server</li>
                  </ol>
                </div>

                <div className="bg-slate-100 dark:bg-slate-700/50 rounded-lg p-4 font-mono text-xs text-slate-600 dark:text-slate-400">
                  <p className="mb-1"># Add to Frontend/.env</p>
                  <p className="text-green-600 dark:text-green-400">
                    VITE_ZEGO_APP_ID=your_app_id
                  </p>
                  <p className="text-green-600 dark:text-green-400">
                    VITE_ZEGO_SERVER_SECRET=your_secret
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-slate-600 dark:text-slate-300 text-center">
                {error}
              </p>
            )}

            <div className="mt-8 flex gap-3">
              <Button
                onClick={onEndCall}
                variant="secondary"
                className="flex-1"
              >
                Go Back
              </Button>
              {isCredentialError && (
                <Button
                  onClick={() =>
                    window.open("https://console.zegocloud.com", "_blank")
                  }
                  variant="primary"
                  className="flex-1"
                >
                  Get Started
                </Button>
              )}
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="relative h-full flex flex-col" style={{ height: "100vh", overflow: "hidden" }}>
      {/* Loading State */}
      {isLoading && (
        <div className="absolute inset-0 bg-surface flex items-center justify-center z-10">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Video className="w-8 h-8 text-accent" />
            </div>
            <p className="text-text font-medium">Initializing video call...</p>
            <p className="text-text-light text-sm mt-1">
              Please allow camera and microphone access
            </p>
          </div>
        </div>
      )}

      {/* Video Container — fills entire viewport, ZegoCloud renders its own controls */}
      <div
        ref={videoContainerRef}
        style={{ width: "100%", height: "100%" }}
      />


    </div>
  );
}

// Pre-call check component
export function PreCallCheck({ onReady }) {
  const [hasCamera, setHasCamera] = useState(false);
  const [hasMic, setHasMic] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const checkDevices = async () => {
      try {
        // Request camera and microphone access
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

        setHasCamera(true);
        setHasMic(true);

        // Show preview
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Device check error:", err);
        setHasCamera(false);
        setHasMic(false);
      }
    };

    checkDevices();

    return () => {
      // Cleanup stream
      const currentVideoRef = videoRef.current;
      if (currentVideoRef && currentVideoRef.srcObject) {
        currentVideoRef.srcObject.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <Card className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-2xl w-full overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 p-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
        <div className="relative">
          <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Video className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">
            Pre-Call Check
          </h2>
          <p className="text-white/80 text-lg">
            Let&apos;s ensure your equipment is ready
          </p>
        </div>
      </div>

      <div className="p-8">
        {/* Video Preview */}
        <div className="relative aspect-video bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 rounded-2xl overflow-hidden mb-8 shadow-inner border border-slate-200 dark:border-slate-600">
          {hasCamera ? (
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-slate-300 dark:bg-slate-600 flex items-center justify-center mb-4">
                <VideoOff className="w-12 h-12 text-slate-500 dark:text-slate-400" />
              </div>
              <p className="text-slate-500 dark:text-slate-400 font-medium">
                Camera not available
              </p>
            </div>
          )}

          {/* Status Indicators */}
          <div className="absolute bottom-6 left-6 flex gap-3">
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium shadow-lg backdrop-blur ${
                hasCamera
                  ? "bg-green-500 text-white"
                  : "bg-red-500 text-white"
              }`}
            >
              {hasCamera ? (
                <Video className="w-4 h-4" />
              ) : (
                <VideoOff className="w-4 h-4" />
              )}
              Camera {hasCamera ? "Ready" : "Not Found"}
            </div>
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium shadow-lg backdrop-blur ${
                hasMic ? "bg-green-500 text-white" : "bg-red-500 text-white"
              }`}
            >
              {hasMic ? (
                <Mic className="w-4 h-4" />
              ) : (
                <MicOff className="w-4 h-4" />
              )}
              Mic {hasMic ? "Ready" : "Not Found"}
            </div>
          </div>
        </div>

        {/* Instructions */}
        {!hasCamera || !hasMic ? (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 mb-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-800/50 flex items-center justify-center shrink-0">
                <svg
                  className="w-6 h-6 text-red-600 dark:text-red-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-red-800 dark:text-red-400 mb-1">
                  Permission Required
                </h4>
                <p className="text-red-700 dark:text-red-300">
                  Please allow camera and microphone access in your browser
                  settings to continue with the interview.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6 mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-800/50 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-green-600 dark:text-green-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-green-800 dark:text-green-400 mb-1">
                  All Set!
                </h4>
                <p className="text-green-700 dark:text-green-300">
                  Your camera and microphone are working properly. You&apos;re
                  ready to join the interview.
                </p>
              </div>
            </div>
          </div>
        )}

        <Button
          onClick={onReady}
          variant="primary"
          className="w-full py-4 text-lg font-semibold shadow-lg"
          disabled={!hasCamera || !hasMic}
        >
          {hasCamera && hasMic ? (
            <>
              <Video className="w-5 h-5 mr-2" />
              Join Interview
            </>
          ) : (
            "Enable Camera & Mic to Continue"
          )}
        </Button>
      </div>
    </Card>
  );
}
