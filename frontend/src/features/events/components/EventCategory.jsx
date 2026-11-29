
export default function EventCategory({
  categories = [],
  selectedCategory = "All",
  onCategoryChange,
}) {
  return (
    <div className="event-category-container">
      <div className="event-category-heading">
        <h3>Explore Categories</h3>
        <p>Find events based on your interests</p>
      </div>

      <div className="event-category-list">
        {categories.map((category) => (
          <button
            key={category}
            className={`event-category-filter ${
              selectedCategory === category ? "active" : ""
            }`}
            onClick={() => onCategoryChange?.(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
