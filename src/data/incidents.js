// data/incidents.js
//
// Mock dataset: Incidents
//
// Notes:
// - Every incident references an attendantId and a flightId (Rule 4).
// - No "title" field — description is enough.
// - Exported by reference so services/incidentService.js can push new
//   incidents onto this array, simulating persistence for the session.

export const incidents = [
  {
    id: 1,
    attendantId: 1,
    flightId: 1,
    severity: "Low",
    description:
      "Passenger reported a minor spill in the aisle; cleaned up without delay.",
    createdAt: "2026-07-01T08:15:00.000Z",
  },
  {
    id: 2,
    attendantId: 3,
    flightId: 2,
    severity: "Medium",
    description:
      "Overhead bin latch was loose and had to be secured before takeoff.",
    createdAt: "2026-07-02T10:40:00.000Z",
  },
  {
    id: 3,
    attendantId: 5,
    flightId: 3,
    severity: "High",
    description:
      "Passenger experienced a medical episode mid-flight; first aid was administered.",
    createdAt: "2026-07-03T13:05:00.000Z",
  },
];
