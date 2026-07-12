export function validateCheckIn(attendant) {
  if (!attendant) {
    return "Select an attendant before updating check-in status.";
  }

  if (!attendant.assignedFlightId) {
    return "An attendant must be assigned to a flight before checking in.";
  }

  if (attendant.checkedIn) {
    return "This attendant has already checked in.";
  }

  return "";
}

export function validateAssignment({ flightId, attendantId } = {}) {
  if (!flightId) {
    return "Select a flight before assigning an attendant.";
  }

  if (!attendantId) {
    return "Select an available attendant before assigning.";
  }

  return "";
}

export function validateIncident(
  { attendantId, flightId, severity, description } = {},
) {
  const errors = {};
  const validSeverities = ["High", "Medium", "Low"];

  if (!attendantId) errors.attendantId = "Select an attendant.";
  if (!flightId) errors.flightId = "Select a flight.";
  if (!validSeverities.includes(severity)) {
    errors.severity = "Select a valid incident severity.";
  }
  if (!description?.trim()) {
    errors.description = "Describe the incident before submitting.";
  }

  return errors;
}
