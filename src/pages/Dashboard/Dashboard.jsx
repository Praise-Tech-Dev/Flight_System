import {
  CheckCircle2,
  ClipboardList,
  Plane,
  TriangleAlert,
  Users,
} from "lucide-react";

import SummaryCard from "../../components/dashboard/SummaryCard";
import Badge from "../../components/shared/Badge";
import Card from "../../components/shared/Card";
import Table from "../../components/shared/Table";
import { useAttendants } from "../../hooks/useAttendants";
import { useFlights } from "../../hooks/useFlights";
import { useIncidents } from "../../hooks/useIncidents";
import { useSummary } from "../../hooks/useSummary";
import {
  getFlightStatusVariant,
  getSeverityVariant,
} from "../../utils/badgeVariant";

const formatIncidentDate = (date) =>
  new Intl.DateTimeFormat("en-NG", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));

const todayLabel = new Intl.DateTimeFormat("en-NG", {
  weekday: "long",
  day: "numeric",
  month: "long",
}).format(new Date());

export default function Dashboard() {
  const { summary, loading: summaryLoading, error: summaryError } = useSummary();
  const { flights, loading: flightsLoading } = useFlights();
  const { incidents, loading: incidentsLoading } = useIncidents();
  const { attendants } = useAttendants();

  const attendantById = attendants.reduce((lookup, attendant) => {
    lookup[attendant.id] = attendant;
    return lookup;
  }, {});

  const flightById = flights.reduce((lookup, flight) => {
    lookup[flight.id] = flight;
    return lookup;
  }, {});

  const todayFlights = flights.slice(0, 4);

  const recentIncidents = [...incidents]
    .sort((first, second) => new Date(second.createdAt) - new Date(first.createdAt))
    .slice(0, 3);

  const flightColumns = [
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
      render: (flight) =>
        `${flight.assignedAttendants.length} attendant${
          flight.assignedAttendants.length === 1 ? "" : "s"
        }`,
    },
    {
      key: "status",
      title: "Status",
      // render: () => (
      //   <Badge variant={getFlightStatusVariant("Scheduled")}>Scheduled</Badge>
      // ),
      render: (flight) => (
        <Badge variant={getFlightStatusVariant(flight.status)}>{flight.status}</Badge>
      ),
    },
  ];

  const incidentColumns = [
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
      render: (incident) => flightById[incident.flightId]?.flightNumber ?? "—",
    },
    {
      key: "attendant",
      title: "Attendant",
      render: (incident) => attendantById[incident.attendantId]?.name ?? "—",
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
      title: "Reported",
      render: (incident) => formatIncidentDate(incident.createdAt),
    },
  ];

  if (summaryLoading) {
    return <p className="text-sm text-slate-500">Loading dashboard...</p>;
  }

  if (summaryError) {
    return <p className="text-sm text-red-600">{summaryError}</p>;
  }

  const quickSummary = [
    {
      label: "Checked In",
      value: summary.checkedInAttendants,
      color: "text-emerald-600",
    },
    {
      label: "Pending Check-In",
      value: summary.pendingCheckIn,
      color: "text-amber-600",
    },
    {
      label: "Available",
      value: summary.availableAttendants,
      color: "text-blue-600",
    },
    {
      label: "On Duty",
      value: summary.assignedAttendants,
      color: "text-primary",
    },
  ];

  return (
    <div className="mx-auto space-y-6">
      

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Attendants"
          value={summary.totalAttendants}
          description="All flight attendants"
          icon={Users}
          color="bg-blue-600"
        />
        <SummaryCard
          title="Total Flights"
          value={summary.totalFlights}
          description="Scheduled flights"
          icon={Plane}
          color="bg-emerald-600"
        />
        <SummaryCard
          title="Checked In"
          value={summary.checkedInAttendants}
          description="Attendants ready for duty"
          icon={CheckCircle2}
          color="bg-amber-500"
        />
        <SummaryCard
          title="Total Incidents"
          value={summary.totalIncidents}
          description="Reported incidents"
          icon={TriangleAlert}
          color="bg-red-500"
        />
      </section>

      <section>
        <Card
          title="Today's Flights"
          subtitle="Scheduled flights and assigned crew"
          icon={<Plane size={22} />}
          className="overflow-x-auto"
        >
          <Table
            columns={flightColumns}
            data={todayFlights}
            loading={flightsLoading}
            emptyMessage="No flights scheduled for today."
          />
        </Card>
      </section>

      <section>
        <Card
          title="Recent Incidents"
          subtitle="Latest reported operational incidents"
          icon={<ClipboardList size={22} />}
        >
          <Table
            columns={incidentColumns}
            data={recentIncidents}
            loading={incidentsLoading}
            emptyMessage="No incidents have been reported."
          />
        </Card>
      </section>

      <section>
        <Card title="Quick Summary">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {quickSummary.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-slate-100 bg-slate-50 p-4"
              >
                <p className="text-sm font-medium text-slate-500">
                  {item.label}
                </p>
                <p className={`mt-2 text-2xl font-bold ${item.color}`}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
