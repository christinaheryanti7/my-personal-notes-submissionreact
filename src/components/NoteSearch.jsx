import React from 'react';

function NoteSearch({ searchKeyword, onSearchChange }) {
  return (
    <div data-testid="note-search" className="note-search">
      {/* Input dikontrol (controlled component) melalui state di App.jsx */}
      <input
        type="text"
        data-testid="note-search-input"
        placeholder="Cari catatan..."
        value={searchKeyword}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}

export default NoteSearch;