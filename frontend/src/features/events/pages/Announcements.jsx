import { useState } from "react";
import AnnouncementCard from "../components/AnnouncementCard";
import { announcementsData } from "../data/eventsData";

export default function Announcements() {
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("All");

  const filteredAnnouncements = announcementsData.filter(
    (announcement) => {
      const matchesSearch =
        `${announcement.title} ${announcement.message}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesPriority =
        priority === "All" ||
        announcement.priority === priority;

      return matchesSearch && matchesPriority;
    }
  );

  return (
    <section>

      <h2>Campus Announcements</h2>

      <p>Stay updated with important campus information.</p>

      <input
        className="cc-search"
        placeholder="Search announcements..."
        aria-label="Search announcements"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="cc-actions">

        {["All", "High", "Medium"].map((item) => (
          <button
            key={item}
            className={priority === item ? "cc-primary" : ""}
            onClick={() => setPriority(item)}
          >
            {item}
          </button>
        ))}

      </div>

      <div className="cc-grid">

        {filteredAnnouncements.map((announcement) => (
          <AnnouncementCard
            key={announcement.id}
            announcement={announcement}
          />
        ))}

      </div>

      {!filteredAnnouncements.length && (
        <div className="cc-empty">
          No announcements found.
        </div>
      )}

    </section>
  );
}