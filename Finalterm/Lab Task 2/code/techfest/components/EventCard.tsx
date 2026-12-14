import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type EventCardProps = {
  event: {
    id: number;
    title: string;
    category: string;
    date: string;
    venue: string;
    seats: number;
    booked: number;
  };
};

export default function EventCard({ event }: EventCardProps) {
  const isFull = event.booked >= event.seats;

  return (
    <div className="rounded-xl border bg-white p-5 shadow hover:shadow-xl">
      <CategoryBadge category={event.category} />

      <h3 className="mt-3 text-lg font-bold text-slate-800">{event.title}</h3>
      <p className="mt-1 text-sm text-gray-600">Date: {event.date}</p>
      <p className="text-sm text-gray-600">Venue: {event.venue}</p>

      <div className="mt-4">
        <SeatsBar booked={event.booked} seats={event.seats} />
      </div>

      <button
        disabled={isFull}
        className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        {isFull ? "Sold out" : "Book"}
      </button>
    </div>
  );
}