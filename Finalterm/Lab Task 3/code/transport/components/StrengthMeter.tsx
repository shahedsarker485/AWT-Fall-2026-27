import { getStrength } from "../validate";

type StrengthMeterProps = {
  password: string;
};

export default function StrengthMeter({ password }: StrengthMeterProps) {
  const score = getStrength(password);

  let barClass = "h-2 w-1/3 rounded-full bg-red-500";
  let label = "Weak";

  if (score === 2) {
    barClass = "h-2 w-2/3 rounded-full bg-yellow-400";
    label = "Medium";
  }
  if (score === 3) {
    barClass = "h-2 w-full rounded-full bg-green-500";
    label = "Strong";
  }

  return (
    <div className="mb-4">
      <div className="h-2 w-full rounded-full bg-gray-200">
        <div className={barClass}></div>
      </div>
      <p className="mt-1 text-sm text-gray-600">Password strength: {label}</p>
    </div>
  );
}