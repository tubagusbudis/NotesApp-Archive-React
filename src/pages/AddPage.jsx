import React from "react";
import { useNavigate } from "react-router-dom";
import NoteInput from "../components/NoteInput";

function AddPage({onAddNote}) {
  const navigate = useNavigate();

  const HandleAddNote = (note) => {
    onAddNote(note);
    navigate("/");
  };

  return (
    <section>
      <h2>Buat Catatan Baru</h2>
      <NoteInput addNote={HandleAddNote} />
    </section>
  );
}

export default AddPage;