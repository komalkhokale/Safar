export default function Spinner() {
  return (
    <div
      className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-current border-r-transparent align-[-0.125em] text-blue-600"
      role="status"
      aria-label="Loading"
    />
  );
}
