type SeatsBarProps = {
  booked: number;
  seats: number;
};

export default function SeatsBar({ booked, seats }: SeatsBarProps) {
  const percent = (booked / seats) * 100;
  const isFull = booked >= seats;

  return (
    <div>
      <div className="h-2 w-full rounded-full bg-gray-200">
        <div
          className={`h-2 rounded-full ${isFull ? "bg-red-500" : "bg-blue-500"}`}
          style={{ width: `${percent}%` }}
        ></div>
      </div>
      <p className="mt-1 text-sm text-gray-600">
        {booked} / {seats} booked
      </p>
    </div>
  );
}