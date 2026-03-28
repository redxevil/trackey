const steps = [
  {
    number: "Step 01",
    title: "Add your clients and projects",
    description:
      "Create a clean board for each active engagement and keep every deliverable attached to the right client from day one.",
  },
  {
    number: "Step 02",
    title: "Track deadlines and next actions",
    description:
      "Move work through a simple flow so you always know what’s due, what’s blocked, and what’s ready to send.",
  },
  {
    number: "Step 03",
    title: "Ship with less context switching",
    description:
      "Use one lightweight system to manage your week instead of bouncing between docs, notes, email, and task apps.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <span className="section-label">How It Works</span>
        <h2 className="section-title">A simple workflow that keeps freelance work moving.</h2>
        <p className="section-copy">
          Trackly stays out of the way while still giving you a reliable system
          for what’s active, what’s next, and what needs to go out today.
        </p>

        <div className="grid-3">
          {steps.map((step) => (
            <article className="card step-card" key={step.title}>
              <span className="step-number">{step.number}</span>
              <div className="step-line" aria-hidden="true" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
