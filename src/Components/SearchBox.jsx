import React from "react";


const SearchBox = ({ title, setTitle, onSearch }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="col col-sm-4 d-flex">
      <input
        className="form-control me-2"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Search for movies..."
      />
      <button className="btn btn-primary" onClick={onSearch}>Search</button>
    </div>
  );
};

export default SearchBox;
