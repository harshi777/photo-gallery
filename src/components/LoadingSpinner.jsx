const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center py-24 gap-4">
    <div
      className="w-12 h-12 rounded-full border-4 border-stone-200 border-t-stone-700 animate-spin"
      aria-label="Loading photos"
    />
    <p className="text-stone-500 text-sm font-body tracking-wide">
      Loading photos…
    </p>
  </div>
);

export default LoadingSpinner;
