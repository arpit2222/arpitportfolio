// "A" built from a terminal caret (^) and a block cursor.
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M23 7H41L62 57H47L32 21L17 57H2Z" />
      <path d="M26 45H38V57H26Z" />
    </svg>
  );
}
