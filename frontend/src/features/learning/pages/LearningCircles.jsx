import { useState } from "react";
import CircleMemberCard from "../components/CircleMemberCard";

function LearningCircles({ circles, onJoin, onOpen }) {
  const [query, setQuery] = useState("");
  const filteredCircles = circles.filter((circle) => `${circle.name} ${circle.topic}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <section className="learning-section" id="circles">
      <div className="learning-section-header">
        <div>
          <p className="learning-section-eyebrow">LEARN TOGETHER</p>
          <h2>Find your learning circle</h2>
          <p className="learning-section-description">Meet peers who are learning what you’re learning.</p>
        </div>
        <input className="learning-search" aria-label="Search circles" placeholder="Search circles" value={query} onChange={(event) => setQuery(event.target.value)} />
      </div>
      <div className="learning-grid">
        {filteredCircles.map((circle) => <CircleMemberCard key={circle.id} circle={circle} onJoin={() => onJoin(circle.id)} onOpen={() => onOpen(circle)} />)}
      </div>
      {filteredCircles.length === 0 && <p className="learning-empty-state">No circles match that search. Try another topic.</p>}
    </section>
  );
}

export default LearningCircles;
