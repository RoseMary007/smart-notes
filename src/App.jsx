import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");

  // Load notes from localStorage when app starts
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("smartNotes")) || [];
    setNotes(saved);
  }, []);

  // Save notes whenever updated
  useEffect(() => {
    localStorage.setItem("smartNotes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (!text.trim()) return;
    const newNote = {
      id: Date.now(),
      content: text,
      pinned: false,
      date: new Date().toLocaleString(),
    };
    setNotes([newNote, ...notes]);
    setText("");
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const togglePin = (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note
      )
    );
  };

  const highlightText = (text, search) => {
    if (!search) return text;
    const regex = new RegExp(`(${search})`, "gi");
    return text.replace(regex, "<mark>$1</mark>");
  };

  const filteredNotes = notes
    .filter((n) => n.content.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => (a.pinned === b.pinned ? 0 : a.pinned ? -1 : 1));

  return (
    <div className="app">
      <h1>📝 Smart Notes App</h1>

      <div className="input-section">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a note..."
        />
        <button onClick={addNote}>Add</button>
      </div>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search notes..."
        className="search"
      />

      <div className="notes-container">
        {filteredNotes.length === 0 && (
          <p className="empty">No notes found.</p>
        )}

        {filteredNotes.map((note) => (
          <div
            key={note.id}
            className={`note ${note.pinned ? "pinned" : ""}`}
          >
            <div className="note-header">
              <div
                className="note-text"
                dangerouslySetInnerHTML={{
                  __html: highlightText(note.content, search),
                }}
              ></div>
              <div className="actions">
                <button onClick={() => togglePin(note.id)}>📌</button>
                <button onClick={() => deleteNote(note.id)}>🗑️</button>
              </div>
            </div>
            <small>{note.date}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
