import api from "../api/mockAPI";

/** GET /attendants */
export async function fetchAttendants() {
  const { data } = await api.get("/attendants");
  return data;
}

/**
 * PUT /attendants/checkin
 * @param {number} attendantId
 * @param {string} role - currentUser.role, sent so the API can enforce
 *   Rule 6 (admin & operations can check in).
 */
export async function checkInAttendant(attendantId, role) {
  const { data } = await api.put(
    "/attendants/checkin",
    { attendantId },
    { headers: { "X-User-Role": role } },
  );
  return data;
}
