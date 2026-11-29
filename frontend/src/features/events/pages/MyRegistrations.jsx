export default function MyRegistrations({
  events,
  onCancel,
  onViewDetails
}) {
  return (
    <section>

      <h2>My Registrations</h2>

      <p>View and manage your registered events.</p>

      {!events.length && (
        <div className="cc-empty">
          <h3>No Registrations Yet</h3>
          <p>Explore campus events and register to participate.</p>
        </div>
      )}

      <div className="cc-grid">

        {events.map((event) => (
          <article
            className="cc-card"
            key={event.id}
          >

            <span className="cc-tag cc-success">
              ✓ Registered
            </span>

            <h3>{event.title}</h3>

            <p>Category: {event.category}</p>

            <p>📅 {event.date}</p>

            <p>🕒 {event.time}</p>

            <p>📍 {event.venue}</p>

            <div className="cc-actions">

              <button
                onClick={() => onViewDetails(event.id)}
              >
                View Details
              </button>

              <button
                className="cc-danger"
                onClick={() => {
                  if (
                    window.confirm(
                      "Are you sure you want to cancel this registration?"
                    )
                  ) {
                    onCancel(event.id);
                  }
                }}
              >
                Cancel Registration
              </button>

            </div>

          </article>
        ))}

      </div>

    </section>
  );
}