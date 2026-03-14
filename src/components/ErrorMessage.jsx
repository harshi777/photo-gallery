const ErrorMessage = ({ message }) => (
  <div
    className="flex flex-col items-center justify-center py-24 gap-3"
    role="alert"
  >
    <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-7 h-7 text-red-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
        />
      </svg>
    </div>

    <p className="text-stone-800 font-semibold text-lg">Something went wrong</p>
    <p className="text-stone-500 text-sm max-w-sm text-center">{message}</p>
  </div>
);

export default ErrorMessage;
