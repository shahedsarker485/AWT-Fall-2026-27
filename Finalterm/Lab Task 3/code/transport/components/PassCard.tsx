type PassCardProps = {
  name: string;
  studentId: string;
  route: string;
  slot: string;
  months: number;
  onReset: () => void;
};

export default function PassCard({
  name,
  studentId,
  route,
  slot,
  months,
  onReset,
}: PassCardProps) {
  const fee = months * 1500;

  return (
    <div className="rounded-2xl bg-green-50 p-6 text-green-900">
      <h2 className="mb-4 text-2xl font-bold">Application successful</h2>
      <p className="mb-1">Name: {name}</p>
      <p className="mb-1">Student ID: {studentId}</p>
      <p className="mb-1">Route: {route}</p>
      <p className="mb-1">Pickup slot: {slot}</p>
      <p className="mb-1">Months: {months}</p>
      <p className="mt-3 text-lg font-bold">Total fee: {fee} Tk</p>
      <button
        onClick={onReset}
        className="mt-5 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Apply again
      </button>
    </div>
  );
}