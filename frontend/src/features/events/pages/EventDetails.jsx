export default function EventDetails({
  event,
  onBack,
  onRegister,
  isRegistered,
  canRegister
}) {
  if (!event) {
    return (
      <section className="cc-card">
        <p>Event not found.</p>
        <button onClick={onBack}>Go Back</button>
      </section>
    );
  }

  const details = [
    ["Category", event.category],
    ["Date", event.date],
    ["Time", event.time],
    ["Venue", event.venue],
    ["Mode", event.mode],
    ["Organizer", event.organizer],
    ["Eligibility", event.eligibility],
    ["Total Capacity", event.capacity],
    ["Registered Students", event.registeredCount],
    [
      "Available Seats",
      event.capacity - event.registeredCount
    ],
    ["Registration Deadline", event.registrationDeadline]
  ];

  return (
    <section className="cc-card">

      <button onClick={onBack}>
        ← Back
      </button>

      <h1>{event.title}</h1>

      <span className="cc-tag">
        {event.category}
      </span>

      <h3>About the Event</h3>

      <p>{event.description}</p>

      <h3>Event Information</h3>

      <dl>
        {details.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <button
        className="cc-primary"
        disabled={isRegistered || !canRegister}
        onClick={() => onRegister(event.id)}
      >
        {isRegistered
          ? "✓ Already Registered"
          : canRegister
            ? "Register for Event"
            : "Registration Closed"}
      </button>

    </section>
  );
}