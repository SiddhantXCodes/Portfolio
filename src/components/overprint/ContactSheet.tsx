/** 05 · Pull a sheet — contact, oversized address plus ruled link chips. */
export default function ContactSheet() {
  return (
    <section className="opsec last contactsec" id="contact">
      <div className="wrap">
        <div className="head reveal">
          <div className="plate-no">
            <b>05</b> Pull a sheet
          </div>
          <div>
            <h2>
              Let&apos;s put something <span className="alt">on press</span>.
            </h2>
            <p>
              Roles, collaborations, or a product that needs building properly.
              Either way, mail me — I answer everything.
            </p>
            <a className="big" href="mailto:siddhantmishra@dunitelabs.com">
              siddhantmishra@dunitelabs.com
            </a>
            <div className="links">
              <a
                href="https://github.com/SiddhantXCodes"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/siddhantmishrapro/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                href="https://dunitelabs.pages.dev/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Dunitelabs
              </a>
              <a
                href="/siddhant_resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Résumé (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
