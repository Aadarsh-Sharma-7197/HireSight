import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../context/AuthContext";

export function useSkillVerification() {
  const { api } = useAuth();
  const [requests, setRequests] = useState([]);
  const [badges, setBadges] = useState([]);
  const [availableBadges, setAvailableBadges] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Get student's verification requests
  const fetchMyRequests = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/skill-verification/my-requests");
      setRequests(data.requests);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch requests");
    } finally {
      setLoading(false);
    }
  }, [api]);

  // Get student's earned badges
  const fetchMyBadges = useCallback(async () => {
    try {
      const { data } = await api.get("/skill-verification/my-badges");
      setBadges(data.badges);
    } catch (err) {
      console.error("Failed to fetch badges:", err);
    }
  }, [api]);

  // Get available badges
  const fetchAvailableBadges = useCallback(async () => {
    try {
      const { data } = await api.get("/skill-verification/badges");
      setAvailableBadges(data.badges);
    } catch (err) {
      console.error("Failed to fetch available badges:", err);
    }
  }, [api]);

  // Create a new verification request
  const createRequest = async (requestData) => {
    try {
      const { data } = await api.post(
        "/skill-verification/request",
        requestData,
      );
      await fetchMyRequests();
      return { success: true, data };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.message || "Failed to create request",
      };
    }
  };

  // Cancel a request
  const cancelRequest = async (requestId) => {
    try {
      await api.patch(`/skill-verification/cancel/${requestId}`);
      await fetchMyRequests();
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.message || "Failed to cancel request",
      };
    }
  };

  // Get request by ID
  const getRequestById = async (requestId) => {
    try {
      const { data } = await api.get(
        `/skill-verification/request/${requestId}`,
      );
      return { success: true, request: data.request };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.message || "Failed to fetch request",
      };
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchMyRequests();
    fetchMyBadges();
    fetchAvailableBadges();
  }, [fetchMyRequests, fetchMyBadges, fetchAvailableBadges]);

  return {
    requests,
    badges,
    availableBadges,
    loading,
    error,
    createRequest,
    cancelRequest,
    getRequestById,
    refreshRequests: fetchMyRequests,
  };
}

// Hook for interviewer functionality
export function useInterviewerVerification() {
  const { api } = useAuth();
  const [pendingRequests, setPendingRequests] = useState([]);
  const [assignedRequests, setAssignedRequests] = useState([]);
  const [stats, setStats] = useState(null);
  const [availableBadges, setAvailableBadges] = useState([]);
  const [loading, setLoading] = useState(false);

  // Get pending requests
  const fetchPendingRequests = useCallback(
    async (filters = {}) => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (filters.domain) params.append("domain", filters.domain);
        if (filters.skills) params.append("skills", filters.skills.join(","));

        const { data } = await api.get(`/skill-verification/pending?${params}`);
        setPendingRequests(data.requests);
      } catch (err) {
        console.error("Failed to fetch pending requests:", err);
      } finally {
        setLoading(false);
      }
    },
    [api],
  );

  // Get assigned requests
  const fetchAssignedRequests = useCallback(
    async (status = null) => {
      setLoading(true);
      try {
        const params = status ? `?status=${status}` : "";
        const { data } = await api.get(`/skill-verification/assigned${params}`);
        setAssignedRequests(data.requests);
      } catch (err) {
        console.error("Failed to fetch assigned requests:", err);
      } finally {
        setLoading(false);
      }
    },
    [api],
  );

  // Get dashboard stats
  const fetchDashboardStats = useCallback(async () => {
    try {
      const { data } = await api.get("/skill-verification/dashboard-stats");
      setStats(data.stats);
    } catch (err) {
      console.error("Failed to fetch stats:", err);
    }
  }, [api]);

  // Get available badges for assignment
  const fetchAvailableBadges = useCallback(async () => {
    try {
      const { data } = await api.get("/skill-verification/badges");
      setAvailableBadges(data.badges);
    } catch (err) {
      console.error("Failed to fetch available badges:", err);
    }
  }, [api]);

  // Accept a request
  const acceptRequest = async (requestId) => {
    try {
      await api.post(`/skill-verification/accept/${requestId}`);
      await fetchPendingRequests();
      await fetchAssignedRequests();
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.message || "Failed to accept request",
      };
    }
  };

  // Decline a request
  const declineRequest = async (requestId, reason) => {
    try {
      await api.post(`/skill-verification/decline/${requestId}`, { reason });
      await fetchPendingRequests();
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.message || "Failed to decline request",
      };
    }
  };

  // Schedule interview
  const scheduleInterview = async (requestId, scheduleData) => {
    try {
      await api.post(`/skill-verification/schedule/${requestId}`, scheduleData);
      await fetchAssignedRequests();
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.message || "Failed to schedule interview",
      };
    }
  };

  // Start interview
  const startInterview = async (requestId) => {
    try {
      await api.post(`/skill-verification/start/${requestId}`);
      await fetchAssignedRequests();
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.message || "Failed to start interview",
      };
    }
  };

  // Complete interview
  const completeInterview = async (requestId, resultData) => {
    try {
      await api.post(`/skill-verification/complete/${requestId}`, resultData);
      await fetchAssignedRequests();
      await fetchDashboardStats();
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.message || "Failed to complete interview",
      };
    }
  };

  return {
    pendingRequests,
    assignedRequests,
    stats,
    availableBadges,
    loading,
    fetchPendingRequests,
    fetchAssignedRequests,
    fetchDashboardStats,
    fetchAvailableBadges,
    acceptRequest,
    declineRequest,
    scheduleInterview,
    startInterview,
    completeInterview,
  };
}
