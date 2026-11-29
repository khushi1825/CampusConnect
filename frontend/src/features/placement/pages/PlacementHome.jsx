import { useMemo, useState } from "react";
import { BriefcaseBusiness, Bookmark, Building2, TrendingUp } from "lucide-react";

import { placements } from "../data/placementData";
import PlacementCard from "../components/PlacementCard";
import PlacementFilter from "../components/PlacementFilter";
import "../styles/placement.css";

function PlacementHome() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");

  const [saved, setSaved] = useState(() => {
    return JSON.parse(localStorage.getItem("placementSaved") || "[]");
  });

  const handleSave = (id) => {
    const updated = saved.includes(id)
      ? saved.filter((item) => item !== id)
      : [...saved, id];

    setSaved(updated);
    localStorage.setItem("placementSaved", JSON.stringify(updated));
  };

  const filteredPlacements = useMemo(() => {
    return placements.filter((item) => {
      const matchesSearch =
        item.company.toLowerCase().includes(search.toLowerCase()) ||
        item.role.toLowerCase().includes(search.toLowerCase());

      const matchesType = type === "All" || item.type === type;

      return matchesSearch && matchesType;
    });
  }, [search, type]);

  return (
    <div className="plc-page">

      <div className="plc-welcome">
        <div>
          <span className="plc-eyebrow">CAREER DEVELOPMENT</span>
          <h1>Placement Intelligence Hub</h1>
          <p>
            Discover opportunities, prepare for interviews
            and take the next step in your career.
          </p>
        </div>
      </div>

      <div className="plc-stats">

        <div className="plc-stat-card">
          <div className="plc-stat-icon blue">
            <BriefcaseBusiness />
          </div>
          <div>
            <p>Total Opportunities</p>
            <h2>{placements.length}</h2>
          </div>
        </div>

        <div className="plc-stat-card">
          <div className="plc-stat-icon green">
            <Building2 />
          </div>
          <div>
            <p>Companies</p>
            <h2>{new Set(placements.map(p => p.company)).size}</h2>
          </div>
        </div>

        <div className="plc-stat-card">
          <div className="plc-stat-icon purple">
            <Bookmark />
          </div>
          <div>
            <p>Saved Opportunities</p>
            <h2>{saved.length}</h2>
          </div>
        </div>

        <div className="plc-stat-card">
          <div className="plc-stat-icon orange">
            <TrendingUp />
          </div>
          <div>
            <p>Open Opportunities</p>
            <h2>{placements.filter(p => p.status === "Open").length}</h2>
          </div>
        </div>

      </div>

      <div className="plc-section-heading">
        <div>
          <h2>Explore Opportunities</h2>
          <p>Find opportunities that match your skills and interests.</p>
        </div>
      </div>

      <PlacementFilter
        search={search}
        setSearch={setSearch}
        type={type}
        setType={setType}
      />

      <div className="plc-listing-info">
        Showing {filteredPlacements.length} opportunities
      </div>

      {filteredPlacements.length > 0 ? (
        <div className="plc-grid">
          {filteredPlacements.map((placement) => (
            <PlacementCard
              key={placement.id}
              placement={placement}
              isSaved={saved.includes(placement.id)}
              onSave={handleSave}
            />
          ))}
        </div>
      ) : (
        <div className="plc-empty">
          <h3>No opportunities found</h3>
          <p>Try changing your search or filters.</p>
        </div>
      )}

    </div>
  );
}

export default PlacementHome;