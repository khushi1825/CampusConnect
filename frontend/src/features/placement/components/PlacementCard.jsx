import { Link } from "react-router-dom";
import { MapPin, Bookmark, BriefcaseBusiness } from "lucide-react";
import EligibilityBadge from "./EligibilityBadge";
import ApplicationStatus from "./ApplicationStatus";

function PlacementCard({ placement, isSaved, onSave }) {
  return (
    <div className="plc-card">

      <div className="plc-card-top">
        <div
          className="plc-card-logo"
          style={{ backgroundColor: placement.color }}
        >
          {placement.logo}
        </div>

        <button
          className={`plc-save-btn ${isSaved ? "saved" : ""}`}
          onClick={() => onSave(placement.id)}
          aria-label="Save placement"
        >
          <Bookmark size={19} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="plc-card-company">
        {placement.company}
      </div>

      <h3>{placement.role}</h3>

      <div className="plc-card-meta">
        <span>
          <BriefcaseBusiness size={15} />
          {placement.type}
        </span>

        <span>
          <MapPin size={15} />
          {placement.location}
        </span>
      </div>

      <div className="plc-card-package">
        {placement.package}
        <span> / Compensation</span>
      </div>

      <div className="plc-card-bottom">
        <EligibilityBadge value={placement.eligibility} />
        <ApplicationStatus status={placement.status} />
      </div>

      <div className="plc-card-actions">
        <Link
          to={`/dashboard/placement/${placement.id}`}
          className="btn btn-primary plc-details-btn"
        >
          View Details
        </Link>
      </div>

    </div>
  );
}

export default PlacementCard;