
// Notes:
// - assignedFlightId === null means the attendant is currently available.
// - checkedIn should only ever be true when assignedFlightId is not null.
//   This invariant is enforced in services/attendantService.js, not here —
//   this file only holds the raw data.
//
// This array is exported by reference (not cloned) so that the service
// layer can mutate individual attendant objects in place, simulating
// persistence for the lifetime of the app session. Services should return
// copies to consumers so components never accidentally hold a live
// reference to the "database".

export const attendants = [
  {
    id: 1,
    employeeId: "FA001",
    name: "Jane Doe",
    rank: "Senior Flight Attendant",
    checkedIn: true,
    assignedFlightId: 1,
  },
  {
    id: 2,
    employeeId: "FA002",
    name: "John Smith",
    rank: "Flight Attendant",
    checkedIn: false,
    assignedFlightId: 1,
  },
  {
    id: 3,
    employeeId: "FA003",
    name: "Amaka Obi",
    rank: "Flight Attendant",
    checkedIn: true,
    assignedFlightId: 2,
  },
  {
    id: 4,
    employeeId: "FA004",
    name: "Chinedu Okafor",
    rank: "Flight Attendant",
    checkedIn: false,
    assignedFlightId: null,
  },
  {
    id: 5,
    employeeId: "FA005",
    name: "Grace Eze",
    rank: "Senior Flight Attendant",
    checkedIn: false,
    assignedFlightId: 3,
  },
  {
    id: 6,
    employeeId: "FA006",
    name: "Ibrahim Musa",
    rank: "Flight Attendant",
    checkedIn: false,
    assignedFlightId: null,
  },
];
