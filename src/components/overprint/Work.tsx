/**
 * 02 · Plates — selected work, each rendered as a halftone plate + spec table.
 * App projects show a screenshot; browser tools with no screenshots (Gable,
 * Tooldom) get a logo-only plate, matching how Dunite Labs presents them.
 */
export default function Work() {
  return (
    <section className="opsec" id="work">
      <div className="wrap">
        <div className="head reveal">
          <div className="plate-no">
            <b>02</b> Plates
          </div>
          <div>
            <h2>
              Selected <span className="alt">work</span>
            </h2>
            <p>
              Five plates, pulled by hand. All live, all built to survive real
              users.
            </p>
          </div>
        </div>

        <div className="works">
          <article className="work reveal">
            <figure className="plate">
              <div className="im" style={{ aspectRatio: "5 / 4" }}>
                <img
                  src="/projects/Guava_music_3.webp"
                  alt="Guava Music player"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="cap">
                <span>Plate 01</span>
                <span>Android · Kotlin</span>
              </figcaption>
            </figure>
            <div className="txt">
              <span className="stamp live">Play Store</span>
              <h3>
                Guava <em>Music</em>
              </h3>
              <p>
                An offline Android music player that gives your own library the
                polish of a streaming app — lyrics, quick picks and playlists
                drawn from your own listening, and nothing ever leaving the
                device.
              </p>
              <dl>
                <dt>Role</dt>
                <dd>Solo developer</dd>
                <dt>Stack</dt>
                <dd>Kotlin · Jetpack · ExoPlayer</dd>
                <dt>Year</dt>
                <dd>2025</dd>
                <dt>Registers</dt>
                <dd>Audio · privacy · polish</dd>
              </dl>
              <a
                className="go"
                href="https://play.google.com/store/apps/details?id=com.guava.music"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get it on Play Store ↗
              </a>
            </div>
          </article>

          <article className="work flip reveal">
            <figure className="plate tint-b">
              <div className="im" style={{ aspectRatio: "5 / 4" }}>
                <img
                  src="/projects/speedmathspro_wide.webp"
                  alt="SpeedMathsPro app screens"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="cap">
                <span>Plate 02</span>
                <span>Mobile · Flutter</span>
              </figcaption>
            </figure>
            <div className="txt">
              <span className="stamp live">Play Store</span>
              <h3>
                Speed<em>Maths</em>Pro
              </h3>
              <p>
                A daily ranked mental-maths trainer: custom drills that mix
                operations and difficulty, a mastery game, teachable tips &amp;
                tricks and practice heatmaps — with every attempt on the record.
              </p>
              <dl>
                <dt>Role</dt>
                <dd>Solo developer</dd>
                <dt>Stack</dt>
                <dd>Flutter · Dart · Firebase</dd>
                <dt>Year</dt>
                <dd>2025</dd>
                <dt>Registers</dt>
                <dd>Ranked drills · streaks · boards</dd>
              </dl>
              <a
                className="go"
                href="https://play.google.com/store/apps/details?id=com.speedmathspro"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get it on Play Store ↗
              </a>
            </div>
          </article>

          <article className="work reveal">
            <figure className="plate">
              <div className="im" style={{ aspectRatio: "5 / 4" }}>
                <img
                  src="/projects/oasis.webp"
                  alt="OASIS-G groundwater platform"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="cap">
                <span>Plate 03</span>
                <span>GIS · React</span>
              </figcaption>
            </figure>
            <div className="txt">
              <span className="stamp">Shipped · CGWB</span>
              <h3>
                OASIS-<em>G</em>
              </h3>
              <p>
                Groundwater and isotopic data turned into maps an officer can
                actually read and question. Started life as a hackathon entry; it
                now runs inside the department.
              </p>
              <dl>
                <dt>Role</dt>
                <dd>Front-end &amp; GIS</dd>
                <dt>Stack</dt>
                <dd>React · Leaflet · Firebase</dd>
                <dt>Year</dt>
                <dd>2023–24</dd>
                <dt>Registers</dt>
                <dd>Mapping · data · public sector</dd>
              </dl>
              <a
                className="go"
                href="https://cgwb.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                See the platform ↗
              </a>
            </div>
          </article>

          <article className="work flip reveal">
            <figure className="plate tint-b">
              <div className="im mark" style={{ aspectRatio: "5 / 4" }}>
                <img src="/projects/gable-icon.svg" alt="Gable logo" />
              </div>
              <figcaption className="cap">
                <span>Plate 04</span>
                <span>Web · 3D</span>
              </figcaption>
            </figure>
            <div className="txt">
              <span className="stamp live">Live · in-browser</span>
              <h3>Gable</h3>
              <p>
                Draw the home, then walk through it. A free 3D floor-plan studio
                that runs entirely in the browser — walls drawn on a grid, rooms
                measured automatically, one-click furnishing and a first-person
                3D walkthrough. Six export formats, no account.
              </p>
              <dl>
                <dt>Role</dt>
                <dd>Studio build</dd>
                <dt>Stack</dt>
                <dd>Web app · in-browser 3D</dd>
                <dt>Year</dt>
                <dd>2026</dd>
                <dt>Registers</dt>
                <dd>Floor plans · 3D · exports</dd>
              </dl>
              <a
                className="go"
                href="https://gable.dunitelabs.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Gable ↗
              </a>
            </div>
          </article>

          <article className="work reveal">
            <figure className="plate">
              <div className="im mark" style={{ aspectRatio: "5 / 4" }}>
                <img src="/projects/tooldom-icon.svg" alt="Tooldom logo" />
              </div>
              <figcaption className="cap">
                <span>Plate 05</span>
                <span>Web Tools</span>
              </figcaption>
            </figure>
            <div className="txt">
              <span className="stamp live">Live · in-browser</span>
              <h3>Tooldom</h3>
              <p>
                Every tool you need, running on your device — 605 private
                browser tools for PDFs, images, text, code and files. No uploads,
                no accounts, no tracking.
              </p>
              <dl>
                <dt>Role</dt>
                <dd>Studio build</dd>
                <dt>Stack</dt>
                <dd>Web app · 605 tools</dd>
                <dt>Year</dt>
                <dd>2026</dd>
                <dt>Registers</dt>
                <dd>PDF · image · text</dd>
              </dl>
              <a
                className="go"
                href="https://tooldom.dunitelabs.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Tooldom ↗
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
