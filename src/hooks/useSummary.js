import { useMemo } from "react";
import { useData } from "../context/DataContext";

export function useSummary() {
  const { attendants, flights, incidents, loading, error } = useData();

  const summary = useMemo(() => {
    const totalAttendants = attendants.length;

    const totalFlights = flights.length;

    const checkedInAttendants = attendants.filter(
      (attendant) => attendant.checkedIn,
    ).length;

    const pendingCheckIn = attendants.filter(
      (attendant) => !attendant.checkedIn,
    ).length;

    const assignedAttendants = attendants.filter(
      (attendant) => attendant.assignedFlightId !== null,
    ).length;

    const availableAttendants = attendants.filter(
      (attendant) => attendant.assignedFlightId === null,
    ).length;

    const totalIncidents = incidents.length;

    return {
      totalAttendants,
      totalFlights,
      checkedInAttendants,
      pendingCheckIn,
      assignedAttendants,
      availableAttendants,
      totalIncidents,
    };
  }, [attendants, flights, incidents]);

  return {
    summary,
    loading,
    error,
  };
}
