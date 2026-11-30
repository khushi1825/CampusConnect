import { useState } from "react";
import { MessageSquareText, GraduationCap, Building2 } from "lucide-react";

import { interviewExperiences } from "../data/placementData";
import "../styles/placement.css";

function InterviewExperiences() {
  const [search, setSearch] = useState("");

  const filtered = interviewExperiences.filter((item) =>
    item.company.toLowerCase().includes(search.toLowerCase()) ||
    item.student.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="plc-page">

      <div className="plc-welcome">
        <div>
          <span className="plc-eyebrow">LEARN FROM EXPERIENCE</span>
          <h1>Interview Experiences</h1>
          <p>
            Learn from seniors who have already experienced
            placement interviews.
          </p>
        </div>
      </div>

      <div className="plc-search experience-search">
        <MessageSquareText size={19} />
        <input
          placeholder="Search by company or student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="plc-experience-list">

        {filtered.map((item) => (
          <div className="plc-experience-card" key={item.id}>

            <div className="plc-experience-header">
              <div>
                <h2>{item.company}</h2>
                <p>{item.role}</p>
              </div>

              <span className="plc-result">{item.result}</span>
            </div>

            <div className="plc-experience-info">
              <span><GraduationCap size={16} /> {item.student}</span>
              <span><Building2 size={16} /> {item.year}</span>
              <span>Difficulty: {item.difficulty}</span>
            </div>

            <h3>Interview Rounds</h3>

            <ol className="plc-rounds">
              {item.rounds.map((round, index) => (
                <li key={index}>{round}</li>
              ))}
            </ol>

            <div className="plc-advice">
              <strong>Senior's Advice</strong>
              <p>{item.advice}</p>
            </div>

          </div>
        ))}

        {filtered.length === 0 && (
          <div className="plc-empty">
            <h3>No experiences found</h3>
            <p>Try another company or student name.</p>
          </div>
        )}

      </div>

    </div>
  );
}

export default InterviewExperiences;