/** The masthead: name set in misregistered blue/pink, specs table, portrait plate. */
export default function Masthead() {
  return (
    <header className="mast">
      <div className="wrap grid">
        <div>
          <div className="eyebrow">
            <span className="dot" /> Full-stack developer · Flutter specialist
          </div>
          <h1 className="name">Siddhant Mishra</h1>
          <span className="name-soft">
            I make software that survives the second month, not just the launch
            post.
          </span>

          <div className="specs">
            <div>
              <span className="k">Location</span>
              <span>Jhansi · India</span>
            </div>
            <div>
              <span className="k">Email</span>
              <span>
                <a href="mailto:siddhantmishra@dunitelabs.com">
                  siddhantmishra@dunitelabs.com
                </a>
              </span>
            </div>
            <div>
              <span className="k">Studio</span>
              <span>
                <a
                  href="https://dunitelabs.pages.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Dunitelabs
                </a>{" "}
                — web, Android &amp; public-sector software
              </span>
            </div>
            <div>
              <span className="k">Status</span>
              <span>Open to software engineering &amp; product roles</span>
            </div>
          </div>
        </div>

        <figure className="plate">
          <div className="im">
            <img
              src="/profile.webp"
              alt="Portrait of Siddhant Mishra"
              fetchPriority="high"
            />
          </div>
          <figcaption className="cap">
            <span>Plate 00 · portrait</span>
            <span>1 of 1</span>
          </figcaption>
        </figure>
      </div>
    </header>
  );
}
