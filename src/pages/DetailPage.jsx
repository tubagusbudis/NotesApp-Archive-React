import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { showFormattedDate } from "../utils/index";
import { FiTrash2, FiArchive, FiInbox } from "react-icons/fi";

function DatailPage({ notes, onDelete, onArchive }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const note = notes.find((note) => note.id === id);
  if (!note) {
    return <p>Catatan tidak ditemukan!</p>;
  }

  const handleDelete = () => {
    onDelete(id);
    navigate(note.archived ? "/archives" : "/");
  };

  const handleArchive = () => {
    onArchive(id);
    navigate("/");
  };

  return (
    <section>
      <div className="detail-page">
        <h3 className="detail-page__title">{note.title}</h3>
        <p className="detail-page__createdAt">
          {showFormattedDate(note.createdAt)}
        </p>
        <div className="detail-page__body">{note.body}</div>
        <div className="detail-page__action">
          <button className="action" title={note.archived ? "Aktifkan" : "Arsipkan"} onClick={handleArchive}>
            {note.archived ? <FiInbox /> : <FiArchive />}
          </button>
          <button className="action" title="Hapus Catatan" onClick={handleDelete}>
            <FiTrash2 />
          </button>
        </div>
      </div>
    </section>
  );
}

export default DatailPage;
