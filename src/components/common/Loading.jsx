
function Loading({ message = 'Loading...' }) {
  return (
    <div
      className="flex min-h-40 items-center justify-center gap-3"
      role="status"
    >
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-gray-600 border-t-[#F97316]" />

      <p className="text-sm text-gray-400">
        {message}
      </p>
    </div>
  );
}

export default Loading;
