import React from "react";

export default function Pagination({ meta, onChangePage }) {
  if (!meta.total_pages) return null;
  const pages = Array.from({ length: meta.total_pages }, (_, i) => i + 1);
  return (
    <div className="pagination">
      {pages.map(p => <button key={p} onClick={()=>onChangePage(p)}>{p}</button>)}
    </div>
  );
}
