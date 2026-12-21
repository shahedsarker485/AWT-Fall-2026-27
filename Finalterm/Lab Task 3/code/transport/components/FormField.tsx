type FormFieldProps = {
  label: string;
  error: string;
  children: React.ReactNode;
};

export function inputClass(hasError: boolean, isValid: boolean) {
  if (hasError) {
    return "w-full rounded-lg border border-red-500 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-red-300";
  }
  if (isValid) {
    return "w-full rounded-lg border border-green-500 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-green-300";
  }
  return "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500";
}

export default function FormField({ label, error, children }: FormFieldProps) {
  return (
    <div className="mb-4">
      <label className="mb-1 block text-sm font-medium text-gray-700">
        {label}
      </label>
      {children}
      {error !== "" && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}