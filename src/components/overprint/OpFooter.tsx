/** Imprint line. */
export default function OpFooter() {
  return (
    <footer className="opfoot">
      <div className="wrap">
        <div className="colophon-line">
          <span>
            © {new Date().getFullYear()} <b>Siddhant Mishra</b>
          </span>
          <span>Overprint · Vol. 2026</span>
          <span>
            <b>Jhansi · India</b>
          </span>
        </div>
      </div>
    </footer>
  );
}
