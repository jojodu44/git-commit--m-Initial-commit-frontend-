import React from "react";
import HealthRecords from "../components/HealthRecords";
import Documents from "../components/Documents";
import Appointments from "../components/Appointments";
import Reminders from "../components/Reminders";
import Subscriptions from "../components/Subscriptions";

export default function Dashboard() {
  return (
    <div className="p-10 space-y-6">
      <h2 className="text-2xl font-bold">Dashboard</h2>
      <p>Tableau de bord de l'utilisateur.</p>

      <HealthRecords />
      <Documents />
      <Appointments />
      <Reminders />
      <Subscriptions />
    </div>
  );
}