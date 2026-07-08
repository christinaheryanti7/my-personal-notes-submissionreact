import React from 'react';
import NoteItem from './NoteItem';

function NotesList({ notes, onDelete, onArchive, searchKeyword, dataTestId = 'notes-list' }) {
  // [Basic] Validasi apakah array notes memiliki isi atau kosong
  const hasNotes = notes && notes.length > 0;

  // [Basic] Jika tidak ada catatan, tampilkan Empty State sesuai pattern pengujian
  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >
          Tidak ada catatan
        </p>
      </div>
    );
  }

  /**
   * [Advanced - Grouping]
   * Mengelompokkan catatan berdasarkan kombinasi Bulan dan Tahun (bahasa Indonesia).
   * Contoh hasil groupKey: "Juni 2026", "Juli 2026"
   */
  const getGroupKey = (dateString) => {
    const date = new Date(dateString);
    const options = { month: 'long', year: 'numeric' };
    return date.toLocaleDateString('id-ID', options);
  };

  // Menggunakan Array.prototype.reduce untuk mengelompokkan catatan ke dalam objek
  const groupedNotes = notes.reduce((groups, note) => {
    const key = getGroupKey(note.createdAt);
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(note);
    return groups;
  }, {});

  return (
    <div className="notes-list" data-testid={dataTestId}>
      {/* 
        [Advanced] Melakukan looping pada objek groupedNotes menggunakan Object.entries.
        Setiap grup di-render ke dalam struktur <section className="notes-group">
      */}
      {Object.entries(groupedNotes).map(([groupKey, groupNotes]) => (
        <section 
          key={groupKey} 
          data-testid={`${groupKey}-group`} 
          className="notes-group"
        >
          {/* Header grup yang menampilkan Bulan-Tahun dan Jumlah Item di dalamnya */}
          <div className="notes-group__header">
            <h3>{groupKey}</h3>
            <span data-testid={`${groupKey}-group-count`}>
              {groupNotes.length} catatan
            </span>
          </div>

          {/* Grid pembungkus item catatan di dalam grup tersebut */}
          <div className="notes-grid">
            {/* [Basic] Menggunakan array.map untuk merender NoteItem dari grup terkait */}
            {groupNotes.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                searchKeyword={searchKeyword}
                onDelete={onDelete}
                onArchive={onArchive}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default NotesList;