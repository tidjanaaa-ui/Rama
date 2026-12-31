export function OrnateCorners() {
  const cornerPath = (
    <svg
      viewBox="0 0 64 64"
      className="w-10 h-10 sm:w-12 sm:h-12 text-[#6B4A26]/65"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 60V12C4 7.58 7.58 4 12 4H60" stroke="currentColor" strokeWidth="1.2" />
      <path d="M11 46V17C11 13.69 13.69 11 17 11H46" stroke="currentColor" strokeWidth="0.9" />
      <path
        d="M11 22C17 22 22 17 22 11"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="11" cy="11" r="2.2" fill="currentColor" />
      <circle cx="28" cy="11" r="1.1" fill="currentColor" />
      <circle cx="11" cy="28" r="1.1" fill="currentColor" />
    </svg>
  );

  return (
    <>
      <div className="pointer-events-none absolute top-3 left-3">{cornerPath}</div>
      <div className="pointer-events-none absolute top-3 right-3 scale-x-[-1]">{cornerPath}</div>
      <div className="pointer-events-none absolute bottom-3 left-3 scale-y-[-1]">{cornerPath}</div>
      <div className="pointer-events-none absolute bottom-3 right-3 scale-[-1]">{cornerPath}</div>
    </>
  );
}
