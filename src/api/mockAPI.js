// Mock API — a real axios instance, with axios-mock-adapter intercepting
// requests instead of hitting a real server. Services below call this
// exactly like they would a real backend (api.get/put/post), so swapping
// this file out for a real baseURL later requires zero changes anywhere
// else in the app.
//
// npm install axios axios-mock-adapter

import axios from "axios";
import MockAdapter from "axios-mock-adapter";
import { attendants } from "../data/attendants";
import { flights } from "../data/flights";
import { incidents } from "../data/incidents";
import { permissions } from "../constants/permissions";

export const api = axios.create({ baseURL: "/api" });

const mock = new MockAdapter(api, { delayResponse: 400 });

// In-memory copies so requests mutate state, not the original mock
// data modules (keeps a reset simple: re-import fresh on reload).
let _attendants = attendants.map((a) => ({ ...a }));
let _flights = flights.map((f) => ({
  ...f,
  assignedAttendants: [...f.assignedAttendants],
}));
let _incidents = incidents.map((i) => ({ ...i }));

function nextId(collection) {
  return collection.length === 0
    ? 1
    : Math.max(...collection.map((item) => item.id)) + 1;
}

function getRole(headers) {
  return headers?.["X-User-Role"] ?? headers?.["x-user-role"];
}
function can(role, action) {
  return Boolean(permissions[role]?.[action]);
}

function forbidden(action) {
  return [403, { message: `You are not authorized to ${action}.` }];
}

// ---- GET /attendants -------------------------------------------------

mock.onGet("/attendants").reply(() => [200, _attendants]);

// ---- GET /flights ------------------------------------------------------

mock.onGet("/flights").reply(() => [200, _flights]);

// ---- GET /incidents ------------------------------------------------------

mock.onGet("/incidents").reply(() => [200, _incidents]);

// ---- PUT /attendants/checkin ------------------------------------------

mock.onPut("/attendants/checkin").reply((config) => {
  const role = getRole(config.headers);
  const { attendantId } = JSON.parse(config.data);

  if (!can(role, "checkIn")) return forbidden("check in attendants");

  const attendant = _attendants.find((a) => a.id === attendantId);
  if (!attendant) return [404, { message: "Attendant not found." }];

  // Rule 2: must have an assigned flight before checking in.
  if (!attendant.assignedFlightId) {
    return [409, { message: "Attendant has no assigned flight." }];
  }
  // Rule 3: cannot check in more than once.
  if (attendant.checkedIn) {
    return [409, { message: "Attendant is already checked in." }];
  }

  attendant.checkedIn = true;
  return [200, { ...attendant }];
});

// ---- PUT /flights/assign ------------------------------------------------

mock.onPut("/flights/assign").reply((config) => {
  const role = getRole(config.headers);
  const { attendantId, flightId } = JSON.parse(config.data);

  // Rule 5: only Admin users can assign attendants to flights.
  if (!can(role, "assignFlight")) return forbidden("assign attendants");

  const attendant = _attendants.find((a) => a.id === attendantId);
  const flight = _flights.find((f) => f.id === flightId);
  if (!attendant) return [404, { message: "Attendant not found." }];
  if (!flight) return [404, { message: "Flight not found." }];

  // Rule 1: only attendants not already assigned can be assigned.
  if (attendant.assignedFlightId !== null) {
    return [409, { message: "Attendant is already assigned to a flight." }];
  }

  attendant.assignedFlightId = flightId;
  if (!flight.assignedAttendants.includes(attendantId)) {
    flight.assignedAttendants.push(attendantId);
  }

  return [
    200,
    {
      attendant: { ...attendant },
      flight: { ...flight, assignedAttendants: [...flight.assignedAttendants] },
    },
  ];
});

// ---- POST /incidents ------------------------------------------------------

mock.onPost("/incidents").reply((config) => {
  const role = getRole(config.headers);
    
  const payload = JSON.parse(config.data);
  const { attendantId, flightId, severity, description } = payload;

  if (!can(role, "createIncident")) return forbidden("submit incidents");

  // Rule 4 + section 12: attendant, flight, severity, description required.
  if (!attendantId || !flightId || !severity || !description?.trim()) {
    return [
      400,
      {
        message:
          "Attendant, flight, severity and description are all required.",
      },
    ];
  }

  const incident = {
    id: nextId(_incidents),
    attendantId,
    flightId,
    severity,
    description: description.trim(),
    createdAt: new Date().toISOString(),
  };

  _incidents.push(incident);
  return [201, { ...incident }];
});

export default api;
