import { useState } from "react";
import { GraduationCap, BriefcaseBusiness, Send } from "lucide-react";

import { mentors } from "../data/placementData";
import "../styles/placement.css";

function Mentorship() {
  const [requests, setRequests] = useState(() =>
    JSON.parse(localStorage.getItem("mentorRequests") || "[]")
  );

  const handleRequest = (mentorId) => {
    if (requests.includes(mentorId)) {
      return;
    }

    const updated = [...requests, mentorId];

    setRequests(updated);
    localStorage.setItem("mentorRequests", JSON.stringify(updated));

    alert("Mentorship request sent successfully!");
  };

  return (
    <div className="plc-page">

      <div className="plc-welcome">
        <div>
          <span className="plc-eyebrow">GROW WITH GUIDANCE</span>
          <h1>Connect with Mentors</h1>
          <p>
            Learn from seniors and alumni who can guide
            you through your career journey.
          </p>
        </div>
      </div>

      <div className="plc-section-heading">
        <div>
          <h2>Available Mentors</h2>
          <p>Connect with experienced professionals.</p>
        </div>
      </div>

      <div className="plc-mentor-grid">

        {mentors.map((mentor) => (
          <div className="plc-mentor-card" key={mentor.id}>

            <div className="plc-mentor-avatar">
              {mentor.name.charAt(0)}
            </div>

            <h2>{mentor.name}</h2>
            <p>{mentor.role} at {mentor.company}</p>

            <div className="plc-mentor-experience">
              <GraduationCap size={16} />
              {mentor.experience} experience
            </div>

            <div className="plc-skills">
              {mentor.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

            <div className="plc-mentor-status">
              <span className="plc-eligibility-dot"></span>
              {mentor.availability}
            </div>

            <button
              className="btn btn-primary plc-mentor-btn"
              disabled={requests.includes(mentor.id)}
              onClick={() => handleRequest(mentor.id)}
            >
              <Send size={16} />
              {requests.includes(mentor.id)
                ? "Request Sent"
                : "Request Mentorship"}
            </button>

          </div>
        ))}

      </div>

      <div className="plc-demo-note">
        Mentors shown here are fictional demonstration profiles.
        Requests are stored locally for the frontend prototype.
      </div>

    </div>
  );
}

export default Mentorship;