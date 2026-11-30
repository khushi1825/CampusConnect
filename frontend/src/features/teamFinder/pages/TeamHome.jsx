
import { useTeamFinder } from "../TeamFinderContext";
import { useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";

import { categories } from "../data/teamData";

import TeamCard from "../components/TeamCard";
import TeamFilter from "../components/TeamFilter";

import "../styles/teamFinder.css";

function TeamHome() {
  const navigate = useNavigate();
  const { teams } = useTeamFinder();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState("");

  const filteredTeams = useMemo(() => {
    return teams.filter((team) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        !search ||
        team.name.toLowerCase().includes(search) ||
        team.projectName.toLowerCase().includes(search) ||
        team.description.toLowerCase().includes(search) ||
        team.skills.some((skill) =>
          skill.toLowerCase().includes(search)
        );

      const matchesCategory =
        selectedCategory === "All" ||
        team.category === selectedCategory;

      const matchesSkill =
        !selectedSkill ||
        team.skills.some(
          (skill) => skill.toLowerCase() === selectedSkill.toLowerCase()
        ) ||
        team.requiredSkills.some(
          (skill) => skill.toLowerCase() === selectedSkill.toLowerCase()
        );

      return matchesSearch && matchesCategory && matchesSkill;
    });
  }, [teams, searchTerm, selectedCategory, selectedSkill]);

  return (
    <div className="team-home">

      {/* Header */}
      <div className="team-home-header">
        <div>
          <span className="page-eyebrow">
            CAMPUS CONNECT / TEAM FINDER
          </span>

          <h1>Find Your Dream Team</h1>

          <p>
            Connect with talented students, discover exciting projects,
            and build something amazing together.
          </p>

          <button
            className="btn-primary"
            onClick={() => navigate("/teams/create")}
          >
            + Create Team
          </button>
        </div>

        <div className="team-home-header-icon">
          <span>✦</span>
        </div>
      </div>

      {/* Overview */}
      <div className="team-overview">
        <div className="overview-item">
          <span className="overview-icon purple">◈</span>
          <div>
            <h3>{teams.length}</h3>
            <p>Available Teams</p>
          </div>
        </div>

        <div className="overview-item">
          <span className="overview-icon green">✓</span>
          <div>
            <h3>
              {teams.filter((team) => team.status === "Recruiting").length}
            </h3>
            <p>Recruiting Now</p>
          </div>
        </div>

        <div className="overview-item">
          <span className="overview-icon orange">♙</span>
          <div>
            <h3>
              {teams.reduce(
                (total, team) =>
                  total + Math.max(0, team.maxMembers - team.members.length),
                0
              )}
            </h3>
            <p>Open Positions</p>
          </div>
        </div>
      </div>

      {/* Explore Teams */}
      <section className="team-discovery-section">
        <div className="section-heading">
          <div>
            <h2>Explore Teams</h2>
            <p>Find the right people for your next big idea.</p>
          </div>

          <span className="results-count">
            {filteredTeams.length} results
          </span>
        </div>

        <TeamFilter
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          categories={categories}
          selectedSkill={selectedSkill}
          setSelectedSkill={setSelectedSkill}
        />

        {filteredTeams.length > 0 ? (
          <div className="team-grid">
            {filteredTeams.map((team) => (
              <TeamCard
                key={team.id}
                team={team}
                onViewDetails={(teamId) =>
                  navigate(`/teams/${teamId}`)
                }
              />
            ))}
          </div>
        ) : (
          <div className="empty-teams">
            <div className="empty-teams-icon">⌕</div>
            <h3>No teams found</h3>
            <p>
              Try changing your search or selecting a different category.
            </p>

            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
                setSelectedSkill("");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default TeamHome;
