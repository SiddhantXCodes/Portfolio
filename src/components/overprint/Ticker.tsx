import { Fragment } from "react";

const items = [
  "Full-stack developer",
  "Flutter specialist",
  "Smart India Hackathon winner",
  "GovTech & mobile",
  "Open to work",
];

/** Infinite ink-band ticker. CSS only — pauses on hover, stilled for reduced motion. */
export default function Ticker() {
  return (
    <div className="ticker" aria-hidden>
      <div className="track">
        {[0, 1].map((half) => (
          <span key={half}>
            {items.map((item, i) => (
              <Fragment key={i}>
                {item} <i>✳</i>{" "}
              </Fragment>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
