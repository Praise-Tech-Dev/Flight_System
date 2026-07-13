import { useMemo, useState } from "react";

import Badge from "../../components/shared/Badge";
import Button from "../../components/shared/Button";
import Input from "../../components/shared/Input";
import Modal from "../../components/shared/Modal";
import Select from "../../components/shared/Select";
import Table from "../../components/shared/Table";
import { permissions } from "../../constants/permissions";
import { useAttendants } from "../../hooks/useAttendants";
import { useFlights } from "../../hooks/useFlights";
import { useUser } from "../../hooks/useUser";
import { getFlightStatusVariant } from "../../utils/badgeVariant";
import { validateAssignment } from "../../utils/validator";

export default function Flights() {
  const { flights, loading, error, assignFlight, actionLoading, actionError } =
    useFlights();
  const { attendants } = useAttendants();
  const { currentUser } = useUser();

  const [search, setSearch] = useState("");
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [attendantId, setAttendantId] = useState("");
  const [formError, setFormError] = useState("");

  const canAssign = permissions[currentUser.role]?.assignFlight ?? false;

  const availableAttendants = useMemo(
    () => attendants.filter((attendant) => attendant.assignedFlightId === null),
    [attendants],
  );

  const filteredFlights = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return flights;

    return flights.filter(
      (flight) =>
        flight.flightNumber.toLowerCase().includes(query) ||
        flight.destination.toLowerCase().includes(query) ||
        flight.status.toLowerCase().includes(query),
    );
  }, [flights, search]);

  const openAssignModal = (flight) => {
    setSelectedFlight(flight);
    setAttendantId("");
    setFormError("");
  };

  const closeAssignModal = () => {
    if (actionLoading) return;

    setSelectedFlight(null);
    setAttendantId("");
    setFormError("");
  };

  const handleAssign = async () => {
    const validationMessage = validateAssignment({
      flightId: selectedFlight?.id,
      attendantId,
    });

    if (validationMessage) {
      setFormError(validationMessage);
      return;
    }

    const assigned = await assignFlight(Number(attendantId), selectedFlight.id);

    if (assigned) {
      closeAssignModal();
    }
  };

  const columns = [
    {
      key: "flightNumber",
      title: "Flight",
      render: (flight) => (
        <span className="font-semibold text-slate-800">
          {flight.flightNumber}
        </span>
      ),
    },
    { key: "destination", title: "Destination" },
    { key: "departureTime", title: "Departure" },
    {
      key: "assignedAttendants",
      title: "Assigned",
      render: (flight) => `${flight.assignedAttendants.length} attendant${
        flight.assignedAttendants.length === 1 ? "" : "s"
      }`,
    },
    {
      key: "status",
      title: "Status",
      render: (flight) => (
        <Badge variant={getFlightStatusVariant(flight.status)}>
          {flight.status}
        </Badge>
      ),
    },
    ...(canAssign
      ? [
          {
            key: "action",
            title: "Action",
            render: (flight) => (
              <Button size="sm" onClick={() => openAssignModal(flight)}>
                Assign
              </Button>
            ),
          },
        ]
      : []),
  ];

  if (loading) {
    return <p className="text-sm text-slate-500">Loading flights...</p>;
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {error}
      </div>
    );
  }

  const attendantOptions = availableAttendants.map((attendant) => ({
    value: String(attendant.id),
    label: `${attendant.name} (${attendant.employeeId})`,
  }));

  return (
    <div className="mx-auto space-y-6">
      <div>
        {/* <div>
          <h1 className="text-2xl font-bold text-slate-900">Flights</h1>
          <p className="mt-1 text-sm text-slate-500">
            Assign available attendants to scheduled flights
          </p>
        </div> */}
      </div>

      <Input
        name="flight-search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search flights..."
        className="w-full sm:max-w-sm"
        aria-label="Search flights"
      />

      <Table
        columns={columns}
        data={filteredFlights}
        emptyMessage="No flights match your search."
      />

      <Modal
        isOpen={Boolean(selectedFlight)}
        onClose={closeAssignModal}
        title="Assign Attendant"
        subtitle="Only unassigned attendants are available for selection."
        onSubmit={handleAssign}
        submitText="Assign Attendant"
        loading={actionLoading}
      >
        <Input
          label="Flight"
          name="flight"
          value={
            selectedFlight
              ? `${selectedFlight.flightNumber} — ${selectedFlight.destination}`
              : ""
          }
          disabled
          required
        />

        <Select
          label="Attendant"
          name="attendant"
          value={attendantId}
          onChange={(event) => {
            setAttendantId(event.target.value);
            setFormError("");
          }}
          options={attendantOptions}
          placeholder={
            availableAttendants.length
              ? "Select an available attendant"
              : "No attendants are available"
          }
          disabled={availableAttendants.length === 0}
          error={formError}
          required
        />

        <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
          An attendant can only be assigned to one flight at a time.
        </p>

        {actionError && <p className="text-sm text-red-600">{actionError}</p>}
      </Modal>
    </div>
  );
}
