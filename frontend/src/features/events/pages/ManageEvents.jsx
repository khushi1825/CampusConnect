import { useState } from "react";
import { eventCategories } from "../data/eventsData";

const initialForm = {
  title: "",
  category: "Technical",
  date: "",
  time: "",
  venue: "",
  mode: "Offline",
  organizer: "",
  description: "",
  eligibility: "All students",
  capacity: 100,
  registeredCount: 0,
  registrationDeadline: "",
  status: "Upcoming"
};

export default function ManageEvents({
  events,
  onSave,
  onDelete
}) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function resetForm() {
    setForm(initialForm);
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (form.registrationDeadline > form.date) {
      setError("Registration deadline cannot be after the event date.");
      return;
    }
    if (form.date < new Date().toISOString().split("T")[0]) {
  setError("Event date cannot be in the past.");
  return;
}

if (
  form.registrationDeadline <
  new Date().toISOString().split("T")[0]
) {
  setError("Registration deadline cannot be in the past.");
  return;
}

    if (
      Number(form.capacity) < form.registeredCount
    ) {
      setError("Capacity cannot be less than existing registrations.");
      return;
    }

    if (
      !form.title.trim() ||
      !form.venue.trim() ||
      !form.organizer.trim() ||
      !form.description.trim()
    ) {
      setError("Please enter valid event information.");
      return;
    }

    onSave({
      ...form,
      id: form.id ?? Date.now(),
      capacity: Number(form.capacity)
    });

    resetForm();
  }

  return (
    <section>

      <h2>Manage Events</h2>

      <p>Create, update and manage campus events.</p>

      <div className="cc-stats">

        <div className="cc-card">
          <small>Total Events</small>
          <h2>{events.length}</h2>
        </div>

        <div className="cc-card">
          <small>Total Registrations</small>
          <h2>
            {events.reduce(
              (total, event) =>
                total + event.registeredCount,
              0
            )}
          </h2>
        </div>

        <div className="cc-card">
          <small>Total Capacity</small>
          <h2>
            {events.reduce(
              (total, event) =>
                total + event.capacity,
              0
            )}
          </h2>
        </div>

      </div>

      <form
        className="cc-card cc-form"
        onSubmit={handleSubmit}
      >

        <h3>
{form.id !== undefined
  ? "Edit Event"
  : "Create New Event"}
        </h3>

        <label>
          Event Title
          <input
            required
            name="title"
            value={form.title}
            onChange={handleChange}
          />
        </label>

        <label>
          Category
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            {eventCategories.slice(1).map((category) => (
              <option key={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label>
          Event Date
          <input
            required
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />
        </label>

        <label>
          Event Time
          <input
            required
            name="time"
            placeholder="10:00 AM"
            value={form.time}
            onChange={handleChange}
          />
        </label>

        <label>
          Venue
          <input
            required
            name="venue"
            value={form.venue}
            onChange={handleChange}
          />
        </label>

        <label>
          Mode
          <select
            name="mode"
            value={form.mode}
            onChange={handleChange}
          >
            <option>Offline</option>
            <option>Online</option>
            <option>Hybrid</option>
          </select>
        </label>

        <label>
          Organizer
          <input
            required
            name="organizer"
            value={form.organizer}
            onChange={handleChange}
          />
        </label>

        <label>
          Eligibility
          <input
            required
            name="eligibility"
            value={form.eligibility}
            onChange={handleChange}
          />
        </label>

        <label>
          Maximum Capacity
          <input
            required
            type="number"
            min="1"
            name="capacity"
            value={form.capacity}
            onChange={handleChange}
          />
        </label>

        <label>
          Registration Deadline
          <input
            required
            type="date"
            name="registrationDeadline"
            value={form.registrationDeadline}
            onChange={handleChange}
          />
        </label>

        <label className="cc-full">
          Description
          <textarea
            required
            rows="4"
            name="description"
            value={form.description}
            onChange={handleChange}
          />
        </label>

        {error && (
          <p className="cc-error" role="alert">
            {error}
          </p>
        )}

        <div className="cc-actions">

          <button
            className="cc-primary"
            type="submit"
          >
            {form.id !== undefined
  ? "Update Event"
  : "Create Event"}
          </button>

          <button
            type="button"
            onClick={resetForm}
          >
            Reset
          </button>

        </div>

      </form>

      <h2>All Events</h2>

      <div className="cc-grid">

        {events.map((event) => (
          <article
            className="cc-card"
            key={event.id}
          >

            <span className="cc-tag">
              {event.category}
            </span>

            <h3>{event.title}</h3>

            <p>{event.date}</p>

            <p>{event.venue}</p>

            <p>
              {event.registeredCount}/{event.capacity} Registered
            </p>

            <div className="cc-actions">

              <button
                onClick={() => setForm({ ...event })}
              >
                Edit Event
              </button>

              <button
                className="cc-danger"
                onClick={() => {
                  if (
                    window.confirm(
                      "Delete this event and its local registrations?"
                    )
                  ) {
                    onDelete(event.id);

                    if (form.id === event.id) {
                      resetForm();
                    }
                  }
                }}
              >
                Delete Event
              </button>

            </div>

          </article>
        ))}

      </div>

    </section>
  );
}