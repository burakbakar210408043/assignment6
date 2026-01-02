const FilterForm = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="filter-form">
      <input
        type="text"
        placeholder="Post başlıklarında ara..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
};

export default FilterForm;