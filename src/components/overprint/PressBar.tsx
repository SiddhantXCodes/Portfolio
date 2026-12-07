/** The printer's running head: registration target, ink key and sheet number. */
export default function PressBar() {
  return (
    <div className="pressbar">
      <div className="wrap in">
        <span className="reg">
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <circle cx="7" cy="7" r="5.2" fill="none" stroke="#151310" strokeWidth="1" />
            <circle cx="7" cy="7" r="2.1" fill="#151310" />
            <path d="M7 0v3M7 11v3M0 7h3M11 7h3" stroke="#151310" strokeWidth="1" />
          </svg>
          Press proof · run 001
        </span>
        <span>Portfolio · 2026</span>
      </div>
    </div>
  );
}
