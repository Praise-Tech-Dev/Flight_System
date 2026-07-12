import { useState } from "react";
import { createIncident } from "../services/incidentService";
import { useUser } from "./useUser";
import { useData } from "../context/DataContext";

export function useIncidents() {
  const { currentUser } = useUser();

  const { incidents, loading, error, refreshIncidents } = useData();

  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState("");

  /**
   * Create a new incident.
   * Returns true on success, false on failure.
   */
  const submitIncident = async (incidentData) => {
    setActionLoading(true);
    setActionError("");

    try {
      await createIncident(incidentData, currentUser.role);

      // Reload the shared incidents data
      await refreshIncidents();

      return true;
    } catch (err) {
      setActionError(
        err?.response?.data?.message ??
          err.message ??
          "Unable to create incident.",
      );

      return false;
    } finally {
      setActionLoading(false);
    }
  };

  return {
    incidents,

    loading,
    error,

    actionLoading,
    actionError,

    refreshIncidents,

    submitIncident,
  };
}
