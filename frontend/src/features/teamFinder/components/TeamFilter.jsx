
function TeamFilter({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  categories,
  selectedSkill,
  setSelectedSkill,
}) {
  return (
    <div className="team-filter">
      <div className="filter-search">
        <span className="search-icon">⌕</span>

        <input
          type="text"
          placeholder="Search teams, projects or skills..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="filter-row">
        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${
                selectedCategory === category ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <select
          className="skill-select"
          value={selectedSkill}
          onChange={(e) => setSelectedSkill(e.target.value)}
        >
          <option value="">All Skills</option>
          <option value="React">React</option>
          <option value="Java">Java</option>
          <option value="Python">Python</option>
          <option value="Node.js">Node.js</option>
          <option value="MongoDB">MongoDB</option>
          <option value="Machine Learning">Machine Learning</option>
          <option value="Flutter">Flutter</option>
          <option value="SQL">SQL</option>
        </select>
      </div>
    </div>
  );
}

export default TeamFilter;
