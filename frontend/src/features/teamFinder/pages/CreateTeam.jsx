
import { useTeamFinder } from "../TeamFinderContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { categories, currentUser } from "../data/teamData";
import "../styles/teamFinder.css";

function CreateTeam() {
  const navigate = useNavigate();
  const { addTeam } = useTeamFinder();
  const [formData, setFormData] = useState({
    name: "",
    tagline: "",
    description: "",
    category: "",
    projectName: "",
    skills: [],
    requiredSkills: [],
    maxMembers: 4,
  });

  const [skillInput, setSkillInput] = useState("");
  const [requiredSkillInput, setRequiredSkillInput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addSkill = (type) => {
    const value =
      type === "skills" ? skillInput.trim() : requiredSkillInput.trim();

    if (!value) return;

    setFormData((prev) => {
      const existing = prev[type];

      if (existing.some((skill) => skill.toLowerCase() === value.toLowerCase())) {
        return prev;
      }

      return {
        ...prev,
        [type]: [...existing, value],
      };
    });

    if (type === "skills") {
      setSkillInput("");
    } else {
      setRequiredSkillInput("");
    }
  };

  const removeSkill = (type, skillToRemove) => {
    setFormData((prev) => ({
      ...prev,
      [type]: prev[type].filter((skill) => skill !== skillToRemove),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.category ||
        !formData.projectName.trim() || !formData.description.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (formData.skills.length === 0) {
      setError("Please add at least one existing team skill.");
      return;
    }

    const newTeam = {
      ...formData,
      id: `team-${Date.now()}`,
      ownerId: currentUser.id,
      ownerName: currentUser.name,
      members: [
        {
          id: currentUser.id,
          name: currentUser.name,
          role: "Team Leader",
          skills: currentUser.skills,
        },
      ],
      maxMembers: Number(formData.maxMembers),
      status: "Recruiting",
      createdAt: new Date().toISOString().split("T")[0],
    };

   addTeam(newTeam);
   navigate("/teams");
  };

  return (
    <div className="create-team-page">
     <button
  type="button"
  className="back-button"
  onClick={() => navigate("/teams")}
>
  ← Back
</button>

      <div className="create-team-header">
        <span className="page-eyebrow">SMART TEAM FINDER</span>
        <h1>Create Your Team</h1>
        <p>
          Have an exciting idea? Bring together talented students and
          turn your vision into reality.
        </p>
      </div>

      <form className="create-team-form" onSubmit={handleSubmit}>
        <div className="form-section">
          <h2>Basic Information</h2>
          <p>Tell students what your team is all about.</p>

          <div className="form-group">
            <label>Team Name *</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. CodeCrafters"
              maxLength={50}
            />
          </div>

          <div className="form-group">
            <label>Tagline</label>
            <input
              name="tagline"
              value={formData.tagline}
              onChange={handleChange}
              placeholder="A short description of your team"
              maxLength={100}
            />
          </div>

          <div className="form-group">
            <label>Project Name *</label>
            <input
              name="projectName"
              value={formData.projectName}
              onChange={handleChange}
              placeholder="e.g. Campus Marketplace"
              maxLength={60}
            />
          </div>

          <div className="form-group">
            <label>Project Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your team and the project..."
              rows={5}
              maxLength={1000}
            />
          </div>

          <div className="form-group">
            <label>Project Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="">Select a category</option>
              {categories.filter((item) => item !== "All").map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-section">
          <h2>Skills & Requirements</h2>
          <p>Tell students which skills your team has and needs.</p>

          <div className="form-group">
            <label>Existing Team Skills *</label>

            <div className="skill-input-row">
              <input
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                placeholder="e.g. React"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkill("skills");
                  }
                }}
              />

              <button
                type="button"
                onClick={() => addSkill("skills")}
                className="add-skill-btn"
              >
                Add
              </button>
            </div>

            <div className="form-skill-list">
              {formData.skills.map((skill) => (
                <span key={skill} className="form-skill">
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill("skills", skill)}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Skills Required</label>

            <div className="skill-input-row">
              <input
                value={requiredSkillInput}
                onChange={(e) => setRequiredSkillInput(e.target.value)}
                placeholder="e.g. UI/UX Design"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkill("requiredSkills");
                  }
                }}
              />

              <button
                type="button"
                onClick={() => addSkill("requiredSkills")}
                className="add-skill-btn"
              >
                Add
              </button>
            </div>

            <div className="form-skill-list">
              {formData.requiredSkills.map((skill) => (
                <span key={skill} className="form-skill required">
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill("requiredSkills", skill)}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2>Team Size</h2>
          <p>You will automatically be added as the team leader.</p>

          <div className="form-group">
            <label>Maximum Team Members</label>
            <select
              name="maxMembers"
              value={formData.maxMembers}
              onChange={handleChange}
            >
              {[2, 3, 4, 5, 6, 7, 8, 10].map((number) => (
                <option key={number} value={number}>
                  {number} Members
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="create-team-actions">
         <button
  type="button"
  className="btn-secondary"
  onClick={() => navigate("/teams")}
>
  Cancel
</button>

          <button type="submit" className="btn-primary">
            Create Team
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateTeam;
