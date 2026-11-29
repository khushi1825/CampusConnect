import { Search, SlidersHorizontal } from "lucide-react";

function PlacementFilter({ search, setSearch, type, setType }) {
  return (
    <div className="plc-filter">

      <div className="plc-search">
        <Search size={19} />

        <input
          type="text"
          placeholder="Search company or job role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="plc-filter-select">
        <SlidersHorizontal size={18} />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="All">All Opportunities</option>
          <option value="Full Time">Full Time</option>
          <option value="Internship">Internship</option>
        </select>
      </div>

    </div>
  );
}

export default PlacementFilter;