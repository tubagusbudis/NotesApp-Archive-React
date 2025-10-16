import React from "react";
import { useSearchParams } from "react-router-dom";
import NoteList from "../components/NoteList";
import SearchBar from "../components/SearchBar";

function ArchivePage({notes, onDelete, onArchive}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") || "";

  const onChangeSerchParams = (keyword) => {
    setSearchParams({keyword});
  };

  const archivedNotes = notes.filter((note) => note.archived);
  const filteredNotes = archivedNotes.filter((note) => 
  note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <section className="archive-page">
      <h2>Catatan Arsip</h2>
      <SearchBar keyword={keyword} keywordChange={onChangeSerchParams} />
      <NoteList notes={filteredNotes} onDelete={onDelete} onArchive={onArchive} emptyMessage={"Arsip Kosong"}/>
    </section>
  );
}

export default ArchivePage;