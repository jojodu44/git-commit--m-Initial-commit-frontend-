import React from "react";
import Pets from "./Pets.jsx";
import Messages from "./Messages.jsx";
import Reminders from "./Reminders.jsx";
import Subscriptions from "./Subscriptions.jsx";

export default function Dashboard() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Tableau de bord</h1>
      <Pets />
      <Messages />
      <Reminders />
      <Subscriptions />
    </div>
  );
}