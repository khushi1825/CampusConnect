import { useState } from "react";
import { Bookmark } from "lucide-react";

import { placements } from "../data/placementData";
import PlacementCard from "../components/PlacementCard";
import "../styles/placement.css";

function SavedPlacements() {
  const [saved, setSaved] = useState(() =>
    JSON.parse(localStorage.getItem("placementSaved") || "[]")
  );

  const savedPlacements = placements.filter(
    (item) => saved.includes(item.id)
  );

  const handleSave = (id) => {
    const updated = saved.filter((item) => item !== id);

    setSaved(updated);
    localStorage.setItem("placementSaved", JSON.stringify(updated));
  };

  return (
    <div className="plc-page">

      <div className="plc-welcome">
        <div>
          <span className="plc-eyebrow">YOUR CAREER SHORTLIST</span>
          <h1>Saved Placements</h1>
          <p>Keep track of opportunities you are interested in.</p>
        </div>
      </div>

      <div className="plc-section-heading">
        <h2>
          <Bookmark size={21} /> Your Bookmarked Opportunities
        </h2>
        <span>{savedPlacements.length} saved</span>
      </div>

      {savedPlacements.length > 0 ? (
        <div className="plc-grid">
          {savedPlacements.map((placement) => (
            <PlacementCard
              key={placement.id}
              placement={placement}
              isSaved={true}
              onSave={handleSave}
            />
          ))}
        </div>
      ) : (
        <div className="plc-empty">
          <Bookmark size={35} />
          <h3>No saved placements yet</h3>
          <p>Bookmark opportunities from the Placement Hub.</p>
        </div>
      )}

    </div>
  );
}

export default SavedPlacements;