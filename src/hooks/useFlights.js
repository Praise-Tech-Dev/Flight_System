import { useState } from "react";
import { assignAttendant } from "../services/flightService";
import { useUser } from "./useUser";
import { useData } from "../context/DataContext";

export function useFlights() {
  const { currentUser } = useUser();

  const { flights, loading, error, refreshFlights, refreshAttendants } =
    useData();

  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState("");

  /**
   * Assign an attendant to a flight.
   * Returns true on success, false on failure.
   */
  const assignFlight = async (attendantId, flightId) => {
    setActionLoading(true);
    setActionError("");

    try {
      await assignAttendant(attendantId, flightId, currentUser.role);

      // Assignment affects both attendants and flights.
      await Promise.all([refreshFlights(), refreshAttendants()]);

      return true;
    } catch (err) {
      setActionError(
        err?.response?.data?.message ??
          err.message ??
          "Unable to assign attendant.",
      );

      return false;
    } finally {
      setActionLoading(false);
    }
  };

  return {
    flights,

    loading,
    error,

    actionLoading,
    actionError,

    refreshFlights,

    assignFlight,
  };
}
