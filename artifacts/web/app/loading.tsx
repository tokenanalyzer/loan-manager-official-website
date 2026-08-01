export default function Loading() {
  return (
    <div
      className="grad-depth min-h-screen-safe grid place-items-center"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">Loading</span>
      <span aria-hidden className="block h-px w-40 overflow-hidden bg-white/15">
        <span className="indeterminate block h-full w-1/3 grad-signal" />
      </span>
    </div>
  );
}
