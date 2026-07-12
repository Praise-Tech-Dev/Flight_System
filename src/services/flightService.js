import api from "../api/mockApi";

/** GET /flights */
export async function fetchFlights() {
  const { data } = await api.get("/flights");
  return data;
}

/**
 * PUT /flights/assign
 * @param {number} attendantId
 * @param {number} flightId
 * @param {string} role - currentUser.role, sent so the API can enforce
 *   Rule 5 (only Admin can assign).
 */
export async function assignAttendant(attendantId, flightId, role) {
  const { data } = await api.put(
    "/flights/assign",
    { attendantId, flightId },
    { headers: { "X-User-Role": role } },
  );
  return data;
}
