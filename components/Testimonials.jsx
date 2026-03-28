const testimonials = [
  {
    quote:
      "Trackly feels like the first project tool that respects how freelancers actually work. It’s clean, fast, and never overcomplicated.",
    name: "Ava Martinez",
    company: "Brand Designer",
  },
  {
    quote:
      "I finally have one calm place for clients, deadlines, and deliverables. That alone made my week feel lighter.",
    name: "Jordan Lee",
    company: "Freelance Copywriter",
  },
  {
    quote:
      "Most tools are either too bare or way too heavy. Trackly hits the middle perfectly for solo client work.",
    name: "Noah Patel",
    company: "Product Consultant",
  },
];

export default function Testimonials() {
  return (
    <section className="section" id="testimonials">
      <div className="container">
        <span className="section-label">Testimonials</span>
        <h2 className="section-title">Made for freelancers who want clarity, not overhead.</h2>
        <p className="section-copy">
          Early interest is coming from people juggling multiple clients who want
          less admin and a steadier week.
        </p>

        <div className="grid-3">
          {testimonials.map((testimonial) => (
            <article className="card testimonial-card" key={testimonial.name}>
              <p className="quote">“{testimonial.quote}”</p>
              <div className="author">
                <div className="avatar" aria-hidden="true">
                  {testimonial.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
                <div>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.company}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
