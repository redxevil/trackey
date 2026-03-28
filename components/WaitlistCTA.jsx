import WaitlistForm from "@/components/WaitlistForm";

export default function WaitlistCTA() {
  return (
    <section className="section" id="waitlist">
      <div className="container">
        <div className="cta-panel">
          <span className="section-label">Waitlist</span>
          <h2 className="section-title">Keep your freelance pipeline organized from day one.</h2>
          <p className="section-copy">
            Join the Trackly waitlist to get early access to a cleaner, calmer
            way to manage client work without enterprise-style overhead.
          </p>
          <p className="urgency-copy">
            Early access spots are limited for the first rollout.
          </p>
          <div style={{ marginTop: "24px" }}>
            <WaitlistForm buttonLabel="Start Free" source="cta" />
          </div>
        </div>
      </div>
    </section>
  );
}
