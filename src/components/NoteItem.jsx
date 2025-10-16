import React from "react";
import { Link } from "react-router-dom";
import { showFormattedDate } from "../utils/index";
import { FiTrash, FiArchive, FiInbox } from "react-icons/fi";

function NoteItem({ id, title, createdAt, body, archived, onDelete, onArchive }) {
  return (
    <article className="note-item">
      <div className="note-item__content">
        <h3 className="note-item__title">
          <Link to={`/notes/${id}`}>{title}</Link>
        </h3>
        <p className="note-item__date">{showFormattedDate(createdAt)}</p>
        <p className="note-item__body">{body}</p>
      </div>
      <div className="note-item__action">
        <button className="note-item__delete-button" onClick={() => onDelete(id)} title="Hapus Catatan">
          <FiTrash />
        </button>
        <button className="note-item__archive-button" onClick={() => onArchive(id)} title={archived ? 'Aktifkan' : 'Arsipkan'}>
          {archived ? <FiInbox /> : <FiArchive />}
        </button>
      </div>
    </article>
  );
}

export default NoteItem;