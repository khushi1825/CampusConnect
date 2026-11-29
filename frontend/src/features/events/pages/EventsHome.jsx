import { useState, useEffect } from "react";

import EventCard from "../components/EventCard";
import EventCategory from "../components/EventCategory";
import AnnouncementCard from "../components/AnnouncementCard";

import EventDetails from "./EventDetails";
import MyRegistrations from "./MyRegistrations";
import Announcements from "./Announcements";
import ManageEvents from "./ManageEvents";

import {
  eventsData,
  eventCategories,
  announcementsData
} from "../data/eventsData";

import "../styles/events.css";

const STORAGE_KEY = "campusconnect.events.v1";

function loadInitialState() {
  try {
    const stored = JSON.parse(
      localStorage.getItem(STORAGE_KEY)
    );

    if (
      stored &&
      Array.isArray(stored.events) &&
      Array.isArray(stored.saved) &&
      Array.isArray(stored.registered)
    ) {
      return stored;
    }
  } catch {
    // Use initial data if browser storage is unavailable.
  }

  return {
    events: eventsData,
    saved: [],
    registered: []
  };
}

function getToday() {
  const date = new Date();

  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function canRegisterForEvent(event) {
  return Boolean(
    event &&
    event.date >= getToday() &&
    event.registrationDeadline >= getToday() &&
    event.registeredCount < event.capacity
  );
}
export default function EventsHome({
  showAdmin = false
}) {
  const [state, setState] = useState(loadInitialState);

  const [page, setPage] = useState("Events");
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [notice, setNotice] = useState("");

  const { events, saved, registered } = state;
  function handleResetDemoData() {
  const confirmReset = window.confirm(
    "Reset all demo events, saved events and registrations?"
  );

  if (!confirmReset) return;

  const initialState = {
    events: eventsData.map((event) => ({ ...event })),
    saved: [],
    registered: []
  };

  setState(initialState);
  setPage("Events");
  setSelectedEventId(null);
  setSearch("");
  setCategory("All");
  setNotice("Demo data has been reset successfully!");
}

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(state)
      );
    } catch {
      setNotice("Browser storage is unavailable.");
    }
  }, [state]);

  function navigateTo(nextPage) {
    setPage(nextPage);
    setSelectedEventId(null);
    setCategory("All");
    setSearch("");
    setNotice("");
  }

  function handleRegister(id) {
    const event = events.find((item) => item.id === id);

    if (registered.includes(id)) {
      setNotice("You are already registered.");
      return;
    }

    if (!canRegisterForEvent(event)) {
      setNotice("Registration is currently closed.");
      return;
    }

    setState((previous) => {
      const currentEvent = previous.events.find(
        (item) => item.id === id
      );

      if (
        previous.registered.includes(id) ||
        !canRegisterForEvent(currentEvent)
      ) {
        return previous;
      }

      return {
        ...previous,

        registered: [...previous.registered, id],

        events: previous.events.map((item) =>
          item.id === id
            ? {
                ...item,
                registeredCount: item.registeredCount + 1
              }
            : item
        )
      };
    });

    setNotice("Registration successful!");
  }

  function handleCancel(id) {
    setState((previous) => {
      if (!previous.registered.includes(id)) {
        return previous;
      }

      return {
        ...previous,

        registered: previous.registered.filter(
          (item) => item !== id
        ),

        events: previous.events.map((item) =>
          item.id === id
            ? {
                ...item,
                registeredCount: Math.max(
                  0,
                  item.registeredCount - 1
                )
              }
            : item
        )
      };
    });

    setNotice("Registration cancelled successfully.");
  }

  function handleToggleSave(id) {
    setState((previous) => ({
      ...previous,

      saved: previous.saved.includes(id)
        ? previous.saved.filter((item) => item !== id)
        : [...previous.saved, id]
    }));
  }

  function handleSaveEvent(event) {
    setState((previous) => {
      const exists = previous.events.some(
        (item) => item.id === event.id
      );

      return {
        ...previous,

        events: exists
          ? previous.events.map((item) =>
              item.id === event.id
                ? {
                    ...event,
                    registeredCount: item.registeredCount,
                    capacity: Math.max(
                      event.capacity,
                      item.registeredCount
                    )
                  }
                : item
            )
          : [...previous.events, event]
      };
    });

    setNotice("Event saved successfully.");
  }

  function handleDeleteEvent(id) {
    setState((previous) => ({
      ...previous,

      events: previous.events.filter(
        (event) => event.id !== id
      ),

      saved: previous.saved.filter(
        (item) => item !== id
      ),

      registered: previous.registered.filter(
        (item) => item !== id
      )
    }));

    setNotice("Event deleted successfully.");
  }

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      `${event.title} ${event.venue} ${event.organizer} ${event.category}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      event.category === category;

    const matchesSaved =
      page !== "Saved Events" ||
      saved.includes(event.id);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesSaved
    );
  });

  const selectedEvent = events.find(
    (event) => event.id === selectedEventId
  );

  const navigation = [
    "Events",
    "My Registrations",
    "Saved Events",
    "Announcements"
  ];

  if (showAdmin) {
    navigation.push("Manage Events");
  }

  const statistics = [
    {
      label: "Upcoming Events",
      value: events.filter(
        (event) => event.date >= getToday()
      ).length,
      icon: "📅"
    },
    {
      label: "My Registrations",
      value: registered.length,
      icon: "🎟️"
    },
    {
      label: "Saved Events",
      value: saved.length,
      icon: "⭐"
    },
    {
      label: "Announcements",
      value: announcementsData.length,
      icon: "📢"
    }
  ];

  return (
    <main className="cc-events">

      <header className="cc-hero">

        <small>CAMPUSCONNECT / STUDENT LIFE</small>

        <h1>Events & Campus Updates</h1>

        <p>
          Discover opportunities, participate in campus
          activities and stay connected.
        </p>

      </header>

      <nav
        className="cc-navigation"
        aria-label="Events navigation"
      >

        {navigation.map((item) => (
          <button
            key={item}
            className={page === item ? "cc-primary" : ""}
            onClick={() => navigateTo(item)}
          >
            {item}
          </button>
        ))}

      </nav>
{showAdmin && page === "Manage Events" && (
  <div className="cc-actions">
    <button
      className="cc-reset-button"
      onClick={handleResetDemoData}
    >
      ↻ Reset Demo Data
    </button>
  </div>
)}

      {notice && (
        <div className="cc-notice" role="status">

          <span>{notice}</span>

          <button
            aria-label="Dismiss notification"
            onClick={() => setNotice("")}
          >
            ×
          </button>

        </div>
      )}

      {selectedEventId !== null ? (

        <EventDetails
          event={selectedEvent}
          onBack={() => setSelectedEventId(null)}
          onRegister={handleRegister}
          isRegistered={registered.includes(selectedEventId)}
          canRegister={canRegisterForEvent(selectedEvent)}
        />

      ) : page === "My Registrations" ? (

        <MyRegistrations
          events={events.filter((event) =>
            registered.includes(event.id)
          )}
          onCancel={handleCancel}
          onViewDetails={setSelectedEventId}
        />

      ) : page === "Announcements" ? (

        <Announcements />

      ) : page === "Manage Events" && showAdmin ? (

        <ManageEvents
          events={events}
          onSave={handleSaveEvent}
          onDelete={handleDeleteEvent}
        />

      ) : (

        <>

          <div className="cc-stats">

            {statistics.map((stat) => (
              <div
                className="cc-card cc-stat"
                key={stat.label}
              >

                <span className="cc-stat-icon">
                  {stat.icon}
                </span>

                <div>
                  <small>{stat.label}</small>
                  <h2>{stat.value}</h2>
                </div>

              </div>
            ))}

          </div>

          <div className="cc-section-heading">

            <h2>
              {page === "Saved Events"
                ? "My Saved Events"
                : "Explore Campus Events"}
            </h2>

            <small>
              {filteredEvents.length} events found
            </small>

          </div>

          <input
            className="cc-search"
            aria-label="Search events"
            placeholder="Search by event, venue or organizer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <EventCategory
            categories={eventCategories}
            selectedCategory={category}
            onCategoryChange={setCategory}
          />

          <div className="cc-grid">

            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onViewDetails={setSelectedEventId}
                onRegister={handleRegister}
                onToggleSave={handleToggleSave}
                isRegistered={registered.includes(event.id)}
                isSaved={saved.includes(event.id)}
                canRegister={canRegisterForEvent(event)}
              />
            ))}

          </div>

          {!filteredEvents.length && (

            <div className="cc-empty">

              <h3>No Events Found</h3>

              <p>Try changing your search or category.</p>

              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
              >
                Clear Filters
              </button>

            </div>

          )}

          {page === "Events" && (

            <section className="cc-recent">

              <div className="cc-section-heading">

                <h2>Recent Announcements</h2>

                <button
                  onClick={() => navigateTo("Announcements")}
                >
                  View All →
                </button>

              </div>

              <div className="cc-grid">

                {announcementsData.slice(0, 3).map(
                  (announcement) => (
                    <AnnouncementCard
                      key={announcement.id}
                      announcement={announcement}
                    />
                  )
                )}

              </div>

            </section>

          )}

        </>

      )}

    </main>
  );
}