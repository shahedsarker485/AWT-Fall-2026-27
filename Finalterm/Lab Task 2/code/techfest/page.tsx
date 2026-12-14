import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function HomePage() {
  const totalEvents = events.length;
  const totalSeats = events.reduce((sum, e) => sum + e.seats, 0);
  const totalBooked = events.reduce((sum, e) => sum + e.booked, 0);

  const featuredEvents = events.slice(0, 3);

  return (
    <div>
      <div className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-10 text-white">
        <h1 className="text-4xl font-bold md:text-5xl">AIUB Tech Fest 2026</h1>
        <p className="mt-3 text-lg">
          Coding, workshops and project showcases in three exciting days.
        </p>
        <Link
          href="/techfest/register"
          className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-gray-100"
        >
          Register now
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border bg-white p-6 text-center shadow">
          <p className="text-3xl font-bold text-blue-600">{totalEvents}</p>
          <p className="text-gray-600">Events</p>
        </div>
        <div className="rounded-xl border bg-white p-6 text-center shadow">
          <p className="text-3xl font-bold text-blue-600">{totalSeats}</p>
          <p className="text-gray-600">Total seats</p>
        </div>
        <div className="rounded-xl border bg-white p-6 text-center shadow">
          <p className="text-3xl font-bold text-blue-600">{totalBooked}</p>
          <p className="text-gray-600">Seats booked</p>
        </div>
      </div>

      <h2 className="mt-10 mb-4 text-2xl font-bold text-slate-800">
        Featured events
      </h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featuredEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}