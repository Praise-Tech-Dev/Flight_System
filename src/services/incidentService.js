import api from "../api/mockApi";

/** GET /incidents */
export async function fetchIncidents() {
  const { data } = await api.get("/incidents");
  return data;
}

/**
 * POST /incidents
 * @param {{ attendantId: number, flightId: number, severity: string, description: string }} payload
 * @param {string} role - currentUser.role, sent so the API can enforce
 *   Rule 6 (admin & operations can submit incidents).
 */
export async function createIncident(payload, role) {
  const { data } = await api.post("/incidents", payload, {
    headers: { "X-User-Role": role },
  });
  return data;
}
