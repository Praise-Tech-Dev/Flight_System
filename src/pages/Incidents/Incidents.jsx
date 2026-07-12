import { Plus } from "lucide-react";
import { useMemo, useState } from "react";

import Badge from "../../components/shared/Badge";
import Button from "../../components/shared/Button";
import Input from "../../components/shared/Input";
import Modal from "../../components/shared/Modal";
import Select from "../../components/shared/Select";
import Table from "../../components/shared/Table";
import { useAttendants } from "../../hooks/useAttendants";
import { useFlights } from "../../hooks/useFlights";
import { useIncidents } from "../../hooks/useIncidents";
import { useUser } from "../../hooks/useUser";
import { getSeverityVariant } from "../../utils/badgeVariant";
import { formatDate } from "../../utils/formDate";
import { validateIncident } from "../../utils/validator";

const initialForm = {
  attendantId: "",
  flightId: "",
  severity: "",
  description: "",
};

export default function Incidents() {
  const {
    incidents,
    loading,
    error,
    submitIncident,
    actionLoading,
    actionError,
  } = useIncidents();
  const { attendants } = useAttendants();
  const { flights } = useFlights();
  const { hasPermission } = useUser();

  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [formErrors, setFormErrors] = useState({});

  const canCreateIncident = hasPermission("createIncident");

  const attendantsById = useMemo(
    () =>
      attendants.reduce((lookup, attendant) => {
        lookup[attendant.id] = attendant;
        return lookup;
      }, {}),
    [attendants],
  );

  const flightsById = useMemo(
    () =>
      flights.reduce((lookup, flight) => {
        lookup[flight.id] = flight;
        return lookup;
      }, {}),
    [flights],
  );

  const filteredIncidents = useMemo(() => {
    const query = search.trim().toLowerCase();

    return [...incidents]
      .filter((incident) => {
        const attendant = attendantsById[incident.attendantId];
        const flight = flightsById[incident.flightId];
        const matchesSearch =
          !query ||
          incident.description.toLowerCase().includes(query) ||
          attendant?.name.toLowerCase().includes(query) ||
          flight?.flightNumber.toLowerCase().includes(query);
        const matchesSeverity =
          severityFilter === "all" || incident.severity === severityFilter;
        const matchesDate = !dateFilter || incident.createdAt.slice(0, 10) === dateFilter;

        return matchesSearch && matchesSeverity && matchesDate;
      })
      .sort((first, second) => new Date(second.createdAt) - new Date(first.createdAt));
  }, [attendantsById, dateFilter, flightsById, incidents, search, severityFilter]);

  const openModal = () => {
    setForm(initialForm);
    setFormErrors({});
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (actionLoading) return;

    setIsModalOpen(false);
    setFormErrors({});
  };

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setFormErrors((current) => ({ ...current, [field]: "" }));
  };

  const handleSubmit = async () => {
    const errors = validateIncident(form);

    if (Object.keys(errors).length) {
      setFormErrors(errors);
      return;
    }

    const created = await submitIncident({
      attendantId: Number(form.attendantId),
      flightId: Number(form.flightId),
      severity: form.severity,
      description: form.description.trim(),
    });

    if (created) closeModal();
  };

  const columns = [
    {
      key: "severity",
      title: "Severity",
      render: (incident) => (
        <Badge variant={getSeverityVariant(incident.severity)}>
          {incident.severity}
        </Badge>
      ),
    },
    {
      key: "flight",
      title: "Flight",
      render: (incident) => flightsById[incident.flightId]?.flightNumber ?? "—",
    },
    {
      key: "attendant",
      title: "Attendant",
      render: (incident) => attendantsById[incident.attendantId]?.name ?? "—",
    },
    {
      key: "description",
      title: "Description",
      render: (incident) => (
        <span className="block max-w-xs truncate">{incident.description}</span>
      ),
    },
    {
      key: "createdAt",
      title: "Date",
      render: (incident) => formatDate(incident.createdAt),
    },
  ];

  if (loading) {
    return (
    <p className="text-sm text-slate-500">Loading incidents...</p>
    )
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {error}
      </div>
    );
  }

  return (
    <div className="mx-auto space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        

        {canCreateIncident && (
          <Button
            onClick={openModal}
            icon={<Plus size={18} />}
            className="w-full sm:w-auto"
          >
            New Incident
          </Button>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Input
          name="incident-search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search incidents..."
          aria-label="Search incidents"
        />
        <Select
          name="severity-filter"
          value={severityFilter}
          onChange={(event) => setSeverityFilter(event.target.value)}
          options={[
            { value: "all", label: "All severities" },
            { value: "High", label: "High" },
            { value: "Medium", label: "Medium" },
            { value: "Low", label: "Low" },
          ]}
          aria-label="Filter incidents by severity"
        />
        <Input
          name="incident-date"
          type="date"
          value={dateFilter}
          onChange={(event) => setDateFilter(event.target.value)}
          aria-label="Filter incidents by date"
        />
      </div>

      <Table
        columns={columns}
        data={filteredIncidents}
        emptyMessage="No incidents match your filters."
      />

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title="Report Incident"
        subtitle="Record an incident for the operations team."
        onSubmit={handleSubmit}
        submitText="Submit Report"
        loading={actionLoading}
      >
        <Select
          label="Attendant"
          name="attendantId"
          value={form.attendantId}
          onChange={(event) => updateField("attendantId", event.target.value)}
          options={attendants.map((attendant) => ({
            value: String(attendant.id),
            label: `${attendant.name} (${attendant.employeeId})`,
          }))}
          placeholder="Select attendant"
          error={formErrors.attendantId}
          required
        />
        <Select
          label="Flight"
          name="flightId"
          value={form.flightId}
          onChange={(event) => updateField("flightId", event.target.value)}
          options={flights.map((flight) => ({
            value: String(flight.id),
            label: `${flight.flightNumber} — ${flight.destination}`,
          }))}
          placeholder="Select flight"
          error={formErrors.flightId}
          required
        />
        <Select
          label="Severity"
          name="severity"
          value={form.severity}
          onChange={(event) => updateField("severity", event.target.value)}
          options={[
            { value: "High", label: "High" },
            { value: "Medium", label: "Medium" },
            { value: "Low", label: "Low" },
          ]}
          placeholder="Select severity"
          error={formErrors.severity}
          required
        />
        <div>
          <label
            htmlFor="description"
            className="text-sm font-medium text-slate-700"
          >
            Description <span className="ml-1 text-red-500">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={(event) => updateField("description", event.target.value)}
            placeholder="Describe the incident..."
            rows={4}
            className={`mt-1.5 w-full resize-y rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors ${
              formErrors.description
                ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                : "border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20"
            }`}
          />
          {formErrors.description && (
            <p className="mt-1 text-xs text-red-500">
              {formErrors.description}
            </p>
          )}
        </div>

        {actionError && <p className="text-sm text-red-600">{actionError}</p>}
      </Modal>
    </div>
  );
}
