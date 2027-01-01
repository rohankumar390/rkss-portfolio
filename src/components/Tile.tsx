/** The petal-sided tile from the RKSS logo. Fills its positioned parent. */
export default function Tile({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={`absolute inset-0 h-full w-full ${className}`}
    >
      <path
        d="M0 0Q50 24 100 0Q76 50 100 100Q50 76 0 100Q24 50 0 0Z"
        fill="currentColor"
      />
    </svg>
  );
}
