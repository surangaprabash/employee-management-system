export default function FormInput({ label, ...inputProps }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input
        {...inputProps}
        className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2"
      />
    </label>
  );
}