export default function EventCard({
  event,
  onViewDetails,
  onRegister,
  isRegistered,
  onToggleSave,
  isSaved,
  canRegister
}) {
  const seatsLeft = Math.max(
    0,
    event.capacity - event.registeredCount
  );

  return (
    <article className="cc-card">

      <div className="cc-between">
        <span className="cc-tag">
          {event.category}
        </span>

        <button
          aria-label={isSaved ? "Remove saved event" : "Save event"}
          onClick={() => onToggleSave(event.id)}
        >
          {isSaved ? "★ Saved" : "☆ Save"}
        </button>
      </div>

      <h3>{event.title}</h3>

      <small>Organized by {event.organizer}</small>

      <p>{event.description}</p>

      <p>📅 {event.date}</p>

      <p>🕒 {event.time}</p>

      <p>📍 {event.venue}</p>

      <p>👥 {seatsLeft} seats available</p>

      <progress
        value={event.registeredCount}
        max={event.capacity}
      />

      <small>
        {event.registeredCount}/{event.capacity} registered
      </small>

      <div className="cc-actions">

        <button
          onClick={() => onViewDetails(event.id)}
        >
          View Details
        </button>

        <button
          className="cc-primary"
          disabled={isRegistered || !canRegister}
          onClick={() => onRegister(event.id)}
        >
          {isRegistered
            ? "Registered"
            : canRegister
              ? "Register Now"
              : "Registration Closed"}
        </button>

      </div>

    </article>
  );
}