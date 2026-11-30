import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, BriefcaseBusiness, CalendarDays, IndianRupee } from "lucide-react";

import { placements } from "../data/placementData";
import EligibilityBadge from "../components/EligibilityBadge";
import ApplicationStatus from "../components/ApplicationStatus";
import "../styles/placement.css";

function PlacementDetails() {
  const { id } = useParams();

  const placement = placements.find(
    (item) => item.id === Number(id)
  );

  if (!placement) {
    return (
      <div className="plc-empty">
        <h2>Opportunity not found</h2>
        <Link to="/dashboard/placement">Back to placements</Link>
      </div>
    );
  }

  return (
    <div className="plc-page">

      <Link to="/dashboard/placement" className="plc-back">
        <ArrowLeft size={18} /> Back to Opportunities
      </Link>

      <div className="plc-detail-card">

        <div className="plc-detail-header">
          <div
            className="plc-card-logo"
            style={{ backgroundColor: placement.color }}
          >
            {placement.logo}
          </div>

          <div>
            <h1>{placement.role}</h1>
            <p>{placement.company}</p>
          </div>

          <ApplicationStatus status={placement.status} />
        </div>

        <div className="plc-detail-meta">
          <span><MapPin /> {placement.location}</span>
          <span><BriefcaseBusiness /> {placement.type}</span>
          <span><IndianRupee /> {placement.package}</span>
          <span><CalendarDays /> Deadline: {placement.deadline}</span>
        </div>

        <section>
          <h2>About the Opportunity</h2>
          <p>{placement.description}</p>
        </section>

        <section>
          <h2>Eligibility Criteria</h2>
          <EligibilityBadge value={placement.eligibility} />
        </section>

        <section>
          <h2>Required Skills</h2>
          <div className="plc-skills">
            {placement.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section>
          <h2>Selection Process</h2>

          <ol className="plc-rounds">
            {placement.rounds.map((round, index) => (
              <li key={index}>{round}</li>
            ))}
          </ol>
        </section>

        <div className="plc-demo-note">
          This is a demonstration opportunity. Actual applications
          will be enabled after backend integration.
        </div>

      </div>

    </div>
  );
}

export default PlacementDetails;