import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { fetchAttendants } from "../services/attendantService";
import { fetchFlights } from "../services/flightService";
import { fetchIncidents } from "../services/incidentService";

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [attendants, setAttendants] = useState([]);
  const [flights, setFlights] = useState([]);
  const [incidents, setIncidents] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /**
   * Refresh attendants
   */
  const refreshAttendants = async () => {
    try {
      const data = await fetchAttendants();
      setAttendants(data);
      setError("");
      return data;
    } catch (err) {
      const message =
        err?.response?.data?.message ??
        err.message ??
        "Failed to load attendants.";

      setError(message);
      throw err;
    }
  };

  /**
   * Refresh flights
   */
  const refreshFlights = async () => {
    try {
      const data = await fetchFlights();
      setFlights(data);
      setError("");
      return data;
    } catch (err) {
      const message =
        err?.response?.data?.message ??
        err.message ??
        "Failed to load flights.";

      setError(message);
      throw err;
    }
  };

  /**
   * Refresh incidents
   */
  const refreshIncidents = async () => {
    try {
      const data = await fetchIncidents();
      setIncidents(data);
      setError("");
      return data;
    } catch (err) {
      const message =
        err?.response?.data?.message ??
        err.message ??
        "Failed to load incidents.";

      setError(message);
      throw err;
    }
  };

  /**
   * Initial application load
   */
  useEffect(() => {
    let ignore = false;

    async function initialize() {
      setLoading(true);

      try {
        const [attendantData, flightData, incidentData] = await Promise.all([
          fetchAttendants(),
          fetchFlights(),
          fetchIncidents(),
        ]);

        if (ignore) return;

        setAttendants(attendantData);
        setFlights(flightData);
        setIncidents(incidentData);

        setError("");
      } catch (err) {
        if (!ignore) {
          setError(
            err?.response?.data?.message ??
              err.message ??
              "Unable to load application data.",
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    initialize();

    return () => {
      ignore = true;
    };
  }, []);

  const value = useMemo(
    () => ({
      attendants,
      flights,
      incidents,

      loading,
      error,

      refreshAttendants,
      refreshFlights,
      refreshIncidents,

      setAttendants,
      setFlights,
      setIncidents,
    }),
    [attendants, flights, incidents, loading, error],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);

  if (!context) {
    throw new Error("useData must be used inside DataProvider");
  }

  return context;
}
