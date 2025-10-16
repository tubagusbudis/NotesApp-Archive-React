import React, { useState } from "react";
import { HiCheckBadge } from "react-icons/hi2";

function NoteInput({ addNote }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const onTitleChangeHandler = (event) => {
    setTitle(event.target.innerText);
  };

  const onBodyChangeHandler = (event) => {
    setBody(event.target.innerText);
  };

  const onSubmitHandler = (event) => {
    event.preventDefault();
    addNote({ title, body });
  };

  return (
    <form className="add-new-page__input" onSubmit={onSubmitHandler}>
      <div
        className="add-new-page__input__title"
        contentEditable="true"
        data-placeholder="Buat judul catatan ..."
        onInput={onTitleChangeHandler}
      />
      <div
        className="add-new-page__input__body"
        contentEditable="true"
        data-placeholder="Tuliskan catatanmu di sini ..."
        onInput={onBodyChangeHandler}
      />
      <div className="add-new-page__action">
        <button className="action" type="submit" title="Simpan Catatan">
          <HiCheckBadge />
        </button>
      </div>
    </form>
  );
}

export default NoteInput;
