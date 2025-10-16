import React from "react";
import NoteItem from "./NoteItem";

function NoteList({notes, onDelete, onArchive, emptyMessage}) {
  if (!notes.length) {
    return (
      <section className="notes-list-empty">
        <p className="notes-list-empty">{emptyMessage || "Tidak ada catatan"}</p>
      </section>
    );
  }

  return (
    <section className="notes-list">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          {...note}
          onDelete={onDelete}
          onArchive={onArchive}
        />
      ))}
    </section>
  );
}

export default NoteList;