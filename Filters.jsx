import React from "react";

export default function Filters({ query, setQuery }) {
  const handleSearch = (e) => setQuery({...query, search: e.target.value, page: 1});
  return (
    <input type="text" placeholder="Search" value={query.search || ""} onChange={handleSearch} />
  );
}
