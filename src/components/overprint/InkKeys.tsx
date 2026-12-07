const keys = [
  {
    title: "Front-end & web",
    items: [
      "React.js",
      "Next.js",
      "Astro",
      "TypeScript & JavaScript",
      "HTML & modern CSS",
      "Tailwind CSS",
    ],
  },
  {
    title: "Mobile & back-end",
    items: [
      "Flutter & Dart",
      "Kotlin (Jetpack, ExoPlayer)",
      "Node.js & Express.js",
      "PHP",
      "REST APIs",
      "Firebase & Supabase",
    ],
  },
  {
    title: "Data & tooling",
    items: [
      "PostgreSQL",
      "MySQL",
      "Python",
      "Git & GitHub",
      "Postman",
      "Figma & Linux",
    ],
  },
];

/** 04 · Ink keys — the toolkit, set as three ruled columns. */
export default function InkKeys() {
  return (
    <section className="opsec" id="ink-keys">
      <div className="wrap">
        <div className="head reveal">
          <div className="plate-no">
            <b>04</b> Ink keys
          </div>
          <div>
            <h2>
              What I <span className="alt">reach for</span>
            </h2>
            <p>
              Comfortable across the stack; happiest in the front-end and the
              awkward middle where products usually break.
            </p>
          </div>
        </div>

        <div className="inkeys reveal">
          {keys.map((key) => (
            <div className="inkey" key={key.title}>
              <h4>{key.title}</h4>
              <ul>
                {key.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
