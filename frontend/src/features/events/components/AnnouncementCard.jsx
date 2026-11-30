import { useState } from "react";

export default function AnnouncementCard({
  announcement
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="cc-card">

      <div className="cc-between">

        <span
          className={
            announcement.priority === "High"
              ? "cc-tag cc-high"
              : "cc-tag"
          }
        >
          {announcement.priority} Priority
        </span>

        <small>{announcement.category}</small>

      </div>

      <h3>📢 {announcement.title}</h3>

      <p>
        {expanded
          ? announcement.message
          : announcement.message.length > 90
            ? announcement.message.slice(0, 90) + "..."
            : announcement.message}
      </p>

      <small>
        {announcement.date} | {announcement.postedBy}
      </small>

      <div className="cc-actions">
        <button onClick={() => setExpanded(!expanded)}>
          {expanded ? "Show Less" : "Read More"}
        </button>
      </div>

    </article>
  );
}