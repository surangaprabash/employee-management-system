export default function StatusBadge({ isActive }) {
  const colors = isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800";

  return (
    <span className={`rounded-full px-2 py-1 text-xs font-medium ${colors}`}>
      {isActive ? "Active" : "Deactivated"}
    </span>
  );
}