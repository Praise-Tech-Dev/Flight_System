// data/flights.js
//
// Mock dataset: Flights
//
// Notes:
// - assignedAttendants holds attendant ids currently on that flight and
//   should stay in sync with each attendant's assignedFlightId. This is
//   maintained by services/flightService.js when an assignment is made.
// - Exported by reference so the service layer can mutate it directly,
//   simulating persistence for the app session.

export const flights = [
  {
    id: 1,
    flightNumber: "NG102",
    destination: "Abuja",
    departureTime: "09:30",
    assignedAttendants: [1, 2],
    status: "Scheduled",
  },
  {
    id: 2,
    flightNumber: "NG205",
    destination: "Lagos",
    departureTime: "11:15",
    assignedAttendants: [3],
    status: "Departed",
  },
  {
    id: 3,
    flightNumber: "NG310",
    destination: "Kano",
    departureTime: "14:00",
    assignedAttendants: [5],
    status: "Boarding",
  },
  {
    id: 4,
    flightNumber: "NG415",
    destination: "Port Harcourt",
    departureTime: "17:45",
    assignedAttendants: [],
    status: "Scheduled",
  },
];
