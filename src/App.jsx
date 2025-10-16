import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AddPage from './pages/AddPage';
import DetailPage from './pages/DetailPage';
import ArchivePage from './pages/ArchivePage';
import NotFoundPage from './pages/NotFoundPage';
import { getAllNotes, addNote, deleteNote, archiveNote, unarchiveNote } from './utils/local-data';
import './styles/style.css';

function App() {
  const [notes, setNotes] = useState(getAllNotes());

  const onDeleteHandler = (id) => {
    deleteNote(id);
    setNotes(getAllNotes());
  }

  const onArchiveHandler = (id) => {
    const note = notes.find((note) => note.id === id);
    if (note.archived) {
      unarchiveNote(id);
    } else {
      archiveNote(id);
    }
    setNotes(getAllNotes());
  }

  const onAddNoteHandler = ({title, body}) => {
    addNote({title, body});
    setNotes(getAllNotes());
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        <header>
          <h1>
            <Link to="/">Aplikasi Catatan</Link>
          </h1>
          <nav className="navigation">
            <ul>
              <li><Link to="/archives">Arsip</Link></li>
            </ul>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path='/' element={<HomePage notes={notes} onDelete={onDeleteHandler} onArchive={onArchiveHandler} />} />
            <Route path='/archives' element={<ArchivePage notes={notes} onDelete={onDeleteHandler} onArchive={onArchiveHandler} />} />
            <Route path='/notes/new' element={<AddPage onAddNote={onAddNoteHandler} />} />
            <Route path='/notes/:id' element={<DetailPage notes={notes} onDelete={onDeleteHandler} onArchive={onArchiveHandler} />} />
            <Route path='*' element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
