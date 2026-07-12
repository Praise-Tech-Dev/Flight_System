export function getAvailabilityVariant(available) {
  return available ? "success" : "danger";
}

export function getCheckInVariant(checkedIn) {
  return checkedIn ? "success" : "warning";
}

export function getFlightStatusVariant(status) {
  switch (status) {
    case "Scheduled":
      return "info";

    case "Boarding":
      return "warning";

    case "Departed":
      return "default";

    default:
      return "default";
  }
}

export function getSeverityVariant(severity) {
  switch (severity) {
    case "High":
      return "danger";

    case "Medium":
      return "warning";

    case "Low":
      return "success";

    default:
      return "default";
  }
}
