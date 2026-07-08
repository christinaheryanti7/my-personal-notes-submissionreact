import React from 'react';
import { showFormattedDate } from '../utils';
import NoteActionButton from './NoteActionButton';

function NoteItem({ note, onDelete, onArchive, searchKeyword }) {
  
  /**
   * [Advanced - Highlighting]
   * Fungsi untuk menyorot (highlight) teks yang cocok dengan kata kunci pencarian.
   * Menggunakan Regex dengan flag 'gi' (Global dan Case-Insensitive) agar pencarian
   * tidak sensitif terhadap huruf besar/kecil. Teks yang cocok akan dibungkus elemen <mark>.
   */
  const highlightText = (text, keyword) => {
    if (!keyword || !keyword.trim()) return text;

    // Membuat regex pemisah berdasarkan kata kunci secara case-insensitive
    const regex = new RegExp(`(${keyword})`, 'gi');
    const parts = text.split(regex);

    // Memetakan potongan teks, jika cocok dengan regex maka diberi tag <mark>
    return parts.map((part, index) =>
      regex.test(part) ? <mark key={index}>{part}</mark> : part
    );
  };

  return (
    <div
      className="note-item"
      data-testid="note-item"
      data-note-id={note?.id}
    >
      <div className="note-item__content" data-testid="note-item-content">
        {/* [Basic & Advanced] Menampilkan judul dengan fitur penyorotan kata kunci */}
        <h3 className="note-item__title" data-testid="note-item-title">
          {highlightText(note.title, searchKeyword)}
        </h3>
        
        {/* [Basic] Menampilkan tanggal terformat menggunakan utilitas bawaan starter project */}
        <p className="note-item__date" data-testid="note-item-date">
          {showFormattedDate(note.createdAt)}
        </p>
        
        {/* [Basic & Advanced] Menampilkan isi catatan dengan fitur penyorotan kata kunci */}
        <p className="note-item__body" data-testid="note-item-body">
          {highlightText(note.body, searchKeyword)}
        </p>
      </div>
      
      <div className="note-item__action" data-testid="note-item-action">
        {/* [Skilled] Menggunakan Reusable Component NoteActionButton untuk tombol Hapus */}
        <NoteActionButton 
          variant="delete" 
          onClick={() => onDelete(note.id)} 
        />

        {/* [Advanced] Menggunakan Reusable Component NoteActionButton untuk tombol Arsip / Pindahkan */}
        <NoteActionButton 
          variant={note.archived ? 'unarchive' : 'archive'} 
          onClick={() => onArchive(note.id)} 
        />
      </div>
    </div>
  );
}

export default NoteItem;