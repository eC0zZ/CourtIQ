
function ErrorMessage({
  message = 'Something went wrong.',
  onRetry
}) {
  return (
    <div
      className="rounded-xl border border-red-500/20 bg-red-500/5 p-5"
      role="alert"
    >
      <h3 className="font-semibold text-red-400">
        Error
      </h3>

      <p className="mt-2 text-sm text-gray-400">
        {message}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 rounded-lg bg-[#F97316] px-4 py-2 text-sm font-medium text-white transition hover:bg-orange-600"
        >
          Try again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
