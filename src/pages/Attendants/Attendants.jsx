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
import { getCheckInVariant } from "../../utils/badgeVariant";
import { validateCheckIn } from "../../utils/validator";

const PAGE_SIZE = 5;

function getAttendantStatus(attendant) {
  if (attendant.checkedIn) return "Checked In";
  if (attendant.assignedFlightId) return "Pending";
  return "Available";
}

export default function Attendants() {
  const { attendants, loading, error, checkIn, actionLoading, actionError } =
    useAttendants();
  const { flights } = useFlights();
  const { currentUser } = useUser();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [selectedAttendant, setSelectedAttendant] = useState(null);
  const [formError, setFormError] = useState("");

  const canCheckIn = permissions[currentUser.role]?.checkIn ?? false;

  const flightsById = useMemo(
    () =>
      flights.reduce((lookup, flight) => {
        lookup[flight.id] = flight;
        return lookup;
      }, {}),
    [flights],
  );

  const filteredAttendants = useMemo(() => {
    const query = search.trim().toLowerCase();

    return attendants.filter((attendant) => {
      const status = getAttendantStatus(attendant);
      const matchesSearch =
        !query ||
        attendant.name.toLowerCase().includes(query) ||
        attendant.employeeId.toLowerCase().includes(query) ||
        attendant.rank.toLowerCase().includes(query);
      const matchesStatus = statusFilter === "all" || status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [attendants, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredAttendants.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedAttendants = filteredAttendants.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const openCheckInModal = (attendant) => {
    setSelectedAttendant(attendant);
    setFormError(validateCheckIn(attendant));
  };

  const closeCheckInModal = () => {
    if (actionLoading) return;

    setSelectedAttendant(null);
    setFormError("");
  };

  const handleCheckIn = async () => {
    const validationMessage = validateCheckIn(selectedAttendant);

    if (validationMessage) {
      setFormError(validationMessage);
      return;
    }

    const wasCheckedIn = await checkIn(selectedAttendant.id);

    if (wasCheckedIn) {
      closeCheckInModal();
    }
  };

  const resetPage = () => setPage(1);

  const columns = [
    {
      key: "name",
      title: "Name",
      render: (attendant) => (
        <span className="font-semibold text-slate-800">{attendant.name}</span>
      ),
    },
    { key: "employeeId", title: "Employee ID" },
    { key: "rank", title: "Rank" },
    {
      key: "assignedFlightId",
      title: "Assigned Flight",
      render: (attendant) => {
        const flight = flightsById[attendant.assignedFlightId];

        return flight ? flight.flightNumber : "—";
      },
    },
    {
      key: "status",
      title: "Status",
      render: (attendant) => {
        const status = getAttendantStatus(attendant);
        const variant =
          status === "Available" ? "info" : getCheckInVariant(attendant.checkedIn);

        return <Badge variant={variant}>{status}</Badge>;
      },
    },
    {
      key: "action",
      title: "Action",
      render: (attendant) => {
        const validationMessage = validateCheckIn(attendant);
        const disabled = !canCheckIn || Boolean(validationMessage);

        return (
          <Button
            size="sm"
            onClick={() => openCheckInModal(attendant)}
            disabled={disabled}
            title={
              !canCheckIn
                ? "Your role cannot update check-in status."
                : validationMessage
            }
          >
            {attendant.checkedIn ? "Checked In" : "Check In"}
          </Button>
        );
      },
    },
  ];

  if (loading) {
    return <p className="text-sm text-slate-500">Loading attendants...</p>;
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {error}
      </div>
    );
  }

  const selectedFlight = selectedAttendant
    ? flightsById[selectedAttendant.assignedFlightId]
    : null;

  return (
    <div className="mx-auto space-y-6">
      

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <Input
          name="attendant-search"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            resetPage();
          }}
          placeholder="Search attendants..."
          className="w-full sm:max-w-sm"
          aria-label="Search attendants"
        />

        <Select
          name="status-filter"
          value={statusFilter}
          onChange={(event) => {
            setStatusFilter(event.target.value);
            resetPage();
          }}
          options={[
            { value: "all", label: "All statuses" },
            { value: "Checked In", label: "Checked In" },
            { value: "Pending", label: "Pending" },
            { value: "Available", label: "Available" },
          ]}
          className="w-full sm:w-48"
          aria-label="Filter attendants by status"
        />
      </div>

      <Table
        columns={columns}
        data={paginatedAttendants}
        emptyMessage="No attendants match your search or filter."
      />

      <div className="flex flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Showing {filteredAttendants.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}
          -{Math.min(currentPage * PAGE_SIZE, filteredAttendants.length)} of {filteredAttendants.length} attendants
        </p>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => setPage((current) => current - 1)}
          >
            Previous
          </Button>
          <span className="min-w-20 text-center">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => setPage((current) => current + 1)}
          >
            Next
          </Button>
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedAttendant)}
        onClose={closeCheckInModal}
        title="Update Check-In"
        subtitle="Confirm the attendant's duty check-in status."
        onSubmit={handleCheckIn}
        submitText="Confirm Check-In"
        loading={actionLoading}
      >
        <Input
          label="Attendant"
          name="attendant"
          value={
            selectedAttendant
              ? `${selectedAttendant.name} (${selectedAttendant.employeeId})`
              : ""
          }
          disabled
        />
        <Input
          label="Assigned Flight"
          name="assigned-flight"
          value={
            selectedFlight
              ? `${selectedFlight.flightNumber} — ${selectedFlight.destination}`
              : "No flight assigned"
          }
          disabled
        />
        <Input
          label="Current Status"
          name="current-status"
          value={
            selectedAttendant ? getAttendantStatus(selectedAttendant) : ""
          }
          disabled
        />
        <Input
          label="New Status"
          name="new-status"
          value="Checked In"
          disabled
        />

        {(formError || actionError) && (
          <p className="text-sm text-red-600">{formError || actionError}</p>
        )}
      </Modal>
    </div>
  );
}
