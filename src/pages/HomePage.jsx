import React from "react";
import {Link, useSearchParams} from "react-router-dom";
import NoteList from "../components/NoteList";
import SearchBar from "../components/SearchBar";
import {FiPlus} from "react-icons/fi";

function HomePage({notes, onDelete, onArchive}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") || "";

  const changeSerchParams = (keyword) => {
    setSearchParams({keyword});
  };

  const activeNotes = notes.filter((note) => !note.archived);
  const filteredNotes = activeNotes.filter((note) =>
  note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <section className="homepage">
      <h2>Catatan Aktif</h2>
      <SearchBar keyword={keyword} keywordChange={changeSerchParams} />
      <NoteList notes={filteredNotes} onDelete={onDelete} onArchive={onArchive} />
      <div className="homepage__action">
        <Link to='/notes/new' className="action" title="Tambah Catatan"><FiPlus /></Link>
      </div>
    </section>
  );
}

export default HomePage;