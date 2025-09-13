import React, { useState, useEffect } from 'react';
import NoteForm from './components/NoteForm';
import NotesList from './components/NotesList';
import FileSelector from './components/FileSelector';

const App = () => {
  const [selectedFile, setSelectedFile] = useState('File1');
  const [notes, setNotes] = useState({});

  useEffect(() => {
    const stored = localStorage.getItem('file-notes');
    if (stored) setNotes(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('file-notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = (note) => {
    const updated = {
      ...notes,
      [selectedFile]: [...(notes[selectedFile] || []), note],
    };
    setNotes(updated);
  };

  const deleteNote = (index) => {
    const updated = {
      ...notes,
      [selectedFile]: notes[selectedFile].filter((_, i) => i !== index),
    };
    setNotes(updated);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded shadow p-6">
        <h1 className="text-2xl font-bold mb-4">🗂 File Note Manager</h1>

        <FileSelector selected={selectedFile} setSelected={setSelectedFile} />

        <NoteForm onAdd={addNote} />

        <NotesList
          notes={notes[selectedFile] || []}
          onDelete={deleteNote}
        />
      </div>
    </div>
  );
};

export default App;
