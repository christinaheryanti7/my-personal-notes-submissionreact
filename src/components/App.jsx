import React from 'react';
import NotesList from './NotesList';
import NoteInput from './NoteInput';
import NoteSearch from './NoteSearch';
import { getInitialData } from '../utils'; // Mengambil data awal bawaan starter project

class App extends React.Component {
  constructor(props) {
    super(props);

    // Menginisialisasi state utama aplikasi
    this.state = {
      notes: getInitialData(),
      searchKeyword: ''
    };

    // Binding context keyword 'this' untuk method/fungsi class
    this.onAddNoteHandler = this.onAddNoteHandler.bind(this);
    this.onDeleteNoteHandler = this.onDeleteNoteHandler.bind(this);
    this.onToggleArchiveNoteHandler = this.onToggleArchiveNoteHandler.bind(this);
    this.onSearchChangeHandler = this.onSearchChangeHandler.bind(this);
  }

  // Fungsi untuk menambahkan catatan baru (Kriteria Basic)
  onAddNoteHandler({ title, body }) {
    const newNote = {
      id: +new Date(), // Menggunakan timestamp unik angka sebagai ID catatan
      title,
      body,
      createdAt: new Date().toISOString(),
      archived: false // Default catatan baru ditaruh di folder aktif
    };

    this.setState((prevState) => ({
      notes: [...prevState.notes, newNote]
    }));
  }

  // Fungsi untuk menghapus catatan menggunakan Array.prototype.filter (Kriteria Basic)
  onDeleteNoteHandler(id) {
    this.setState((prevState) => ({
      notes: prevState.notes.filter((note) => note.id !== id)
    }));
  }

  // Fungsi Toggle status arsip catatan (Kriteria Advanced)
  onToggleArchiveNoteHandler(id) {
    this.setState((prevState) => ({
      notes: prevState.notes.map((note) => 
        note.id === id ? { ...note, archived: !note.archived } : note
      )
    }));
  }

  // Fungsi untuk memperbarui kata kunci pencarian di state (Kriteria Skilled)
  onSearchChangeHandler(keyword) {
    this.setState({ searchKeyword: keyword });
  }

  render() {
    const { notes, searchKeyword } = this.state;

    // [Skilled] Menerapkan filter pencarian pada judul dan isi secara case-insensitive
    const filteredNotes = notes.filter((note) => {
      const keyword = searchKeyword.toLowerCase();
      return (
        note.title.toLowerCase().includes(keyword) ||
        note.body.toLowerCase().includes(keyword)
      );
    });

    // [Advanced] Memisahkan daftar catatan aktif dan catatan yang diarsip
    const activeNotes = filteredNotes.filter((note) => !note.archived);
    const archivedNotes = filteredNotes.filter((note) => note.archived);

    return (
      <div data-testid="note-app" className="note-app">
        {/* Bagian Header Aplikasi */}
        <header data-testid="note-app-header" className="note-app__header">
          <h1>Personal Notes</h1>
          {/* Menyisipkan komponen pencarian */}
          <NoteSearch 
            searchKeyword={searchKeyword} 
            onSearchChange={this.onSearchChangeHandler} 
          />
        </header>

        {/* Bagian Konten Utama Aplikasi */}
        <main data-testid="note-app-body" className="note-app__body">
          {/* Form Input Catatan */}
          <NoteInput onAddNote={this.onAddNoteHandler} />
          
          {/* Section Catatan Aktif */}
          <h2>Catatan Aktif</h2>
          <NotesList
            listId="active-notes"
            dataTestId="active-notes-list"
            notes={activeNotes}
            searchKeyword={searchKeyword}
            onDelete={this.onDeleteNoteHandler}
            onArchive={this.onToggleArchiveNoteHandler}
          />

          {/* Section Catatan Arsip */}
          <h2 data-testid="archived-notes-section">Arsip</h2>
          <NotesList
            listId="archived-notes"
            dataTestId="archived-notes-list"
            notes={archivedNotes}
            searchKeyword={searchKeyword}
            onDelete={this.onDeleteNoteHandler}
            onArchive={this.onToggleArchiveNoteHandler}
          />
        </main>
      </div>
    );
  }
}

export default App;