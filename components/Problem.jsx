const painPoints = [
  {
    title: "Client work scattered everywhere",
    description:
      "Deadlines live in one app, files in another, and status updates disappear inside email threads.",
  },
  {
    title: "Too much admin for a solo workflow",
    description:
      "Freelancers need just enough structure to stay organized, not a tool built for fifty-person operations teams.",
  },
  {
    title: "Deliverables slip when the week gets full",
    description:
      "Without one clear overview, priorities blur and important client work gets pushed to the edge of the day.",
  },
];

export default function Problem() {
  return (
    <section className="section" id="problem">
      <div className="container">
        <span className="section-label">The Problem</span>
        <h2 className="section-title">Freelance projects are simple until they’re spread across five tabs.</h2>
        <p className="section-copy">
          Trackly gives freelancers one calm workspace for clients, deadlines,
          deliverables, and what actually needs to happen next.
        </p>

        <div className="grid-3">
          {painPoints.map((item, index) => (
            <article className="card" key={item.title}>
              <div className="problem-number">0{index + 1}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
