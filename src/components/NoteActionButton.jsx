import React from 'react';

const NoteActionButton = ({ variant, onClick }) => {
  if (variant === 'delete') {
    return (
      <button
        data-testid="note-item-delete-button"
        className="note-item__delete-button"
        onClick={onClick}
      >
        Hapus
      </button>
    );
  }

  if (variant === 'archive') {
    return (
      <button
        data-testid="note-item-archive-button"
        className="note-item__archive-button"
        onClick={onClick}
      >
        Arsipkan
      </button>
    );
  }

  if (variant === 'unarchive') {
    return (
      <button
        data-testid="note-item-archive-button"
        className="note-item__archive-button"
        onClick={onClick}
      >
        Pindahkan
      </button>
    );
  }

  return null;
};

export default NoteActionButton;