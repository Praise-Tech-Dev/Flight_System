import { LayoutDashboard, Users, Plane, TriangleAlert } from "lucide-react";

export const navigation = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Attendants",
    path: "/attendants",
    icon: Users,
  },
  {
    name: "Flights",
    path: "/flights",
    icon: Plane,
  },
  {
    name: "Incidents",
    path: "/incidents",
    icon: TriangleAlert,
  },
];
