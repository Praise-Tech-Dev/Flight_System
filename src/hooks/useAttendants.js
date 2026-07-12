import { useState } from "react";
import { checkInAttendant } from "../services/attendantService";
import { useUser } from "./useUser";
import { useData } from "../context/DataContext";

export function useAttendants() {
  const { currentUser } = useUser();

  const { attendants, loading, error, refreshAttendants } = useData();

  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState("");

  /**
   * Check an attendant in.
   * Returns true on success, false on failure.
   */
  const checkIn = async (attendantId) => {
    setActionLoading(true);
    setActionError("");

    try {
      await checkInAttendant(attendantId, currentUser.role);

      // Reload the shared attendants data
      await refreshAttendants();

      return true;
    } catch (err) {
      setActionError(
        err?.response?.data?.message ??
          err.message ??
          "Unable to check in attendant.",
      );

      return false;
    } finally {
      setActionLoading(false);
    }
  };

  return {
    attendants,

    loading,
    error,

    actionLoading,
    actionError,

    refreshAttendants,

    checkIn,
  };
}
