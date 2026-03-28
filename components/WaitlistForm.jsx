"use client";

import { useState } from "react";

export default function WaitlistForm({
  buttonLabel = "Start Free",
  source = "default",
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("Early access updates only.");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("loading");
    setMessage("Saving your spot...");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, source }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Something went wrong.");
      }

      setStatus("success");
      setMessage("You’re on the list. Watch your inbox for early access.");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(error.message || "Something went wrong. Please try again.");
    }
  }

  return (
    <div>
      <form className="waitlist-form" onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-label="Email address"
          required
        />
        <button className="button" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Submitting..." : buttonLabel}
        </button>
      </form>
      <p
        className={`form-note ${
          status === "error" ? "error" : status === "success" ? "success" : ""
        }`.trim()}
      >
        {message}
      </p>
    </div>
  );
}
