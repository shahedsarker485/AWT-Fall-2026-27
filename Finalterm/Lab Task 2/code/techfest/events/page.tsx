"use client";

import { useState } from "react";
import { events, categories } from "../data";
import EventCard from "../components/EventCard";

export default function EventsPage() {
  const [selected, setSelected] = useState("All");

  const filteredEvents =
    selected === "All"
      ? events
      : events.filter((event) => event.category === selected);

  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold text-slate-800">Events</h1>

      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelected(category)}
            className={
              selected === category
                ? "rounded-full border border-blue-600 bg-blue-600 px-4 py-2 text-sm text-white"
                : "rounded-full border border-blue-600 bg-white px-4 py-2 text-sm text-blue-600 hover:bg-blue-50"
            }
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}