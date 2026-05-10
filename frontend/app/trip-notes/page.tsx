"use client";

import { useState } from "react";

const initialNotes = [
  {
    id: 1,
    title: "Hotel Check-In",
    content:
      "Check-in starts at 2 PM. Carry passport copy for verification.",
    createdAt: "12 June 2025 • 09:30 AM",
  },
  {
    id: 2,
    title: "Airport Pickup",
    content:
      "Driver contact: +33 987654321. Pickup near Terminal 2.",
    createdAt: "13 June 2025 • 07:15 AM",
  },
];

export default function TripNotesPage() {

  const [notes, setNotes] =
    useState(initialNotes);

  const [title, setTitle] =
    useState("");

  const [content, setContent] =
    useState("");

  const handleAddNote = () => {

    if (!title.trim() || !content.trim()) {
      return;
    }

    const newNote = {
      id: Date.now(),
      title,
      content,
      createdAt: new Date().toLocaleString(),
    };

    setNotes([
      newNote,
      ...notes,
    ]);

    setTitle("");
    setContent("");
  };

  const handleDeleteNote = (
    id: number
  ) => {

    setNotes(
      notes.filter(
        (note) => note.id !== id
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="flex">

        {/* Sidebar */}

        <aside className="w-64 min-h-screen bg-black text-white p-6">

          <h1 className="text-3xl font-bold mb-10">
            Traveloop
          </h1>

          <nav className="space-y-4">

            <div className="hover:bg-gray-800 px-4 py-3 rounded-xl cursor-pointer transition">
              Dashboard
            </div>

            <div className="hover:bg-gray-800 px-4 py-3 rounded-xl cursor-pointer transition">
              My Trips
            </div>

            <div className="bg-white text-black px-4 py-3 rounded-xl font-medium">
              Trip Notes
            </div>

          </nav>

        </aside>

        {/* Main Content */}

        <main className="flex-1 p-8">

          {/* Header */}

          <div className="mb-8">

            <h1 className="text-3xl font-bold text-gray-900">
              Trip Notes & Journal
            </h1>

            <p className="text-gray-500 mt-2">
              Keep reminders, travel details, and personal notes in one place.
            </p>

          </div>

          {/* Add Note */}

          <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">

            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Add New Note
            </h2>

            {/* Title */}

            <div className="mb-5">

              <label className="block text-sm font-medium mb-2">
                Note Title
              </label>

              <input
                type="text"
                placeholder="Enter note title..."
                value={title}
                onChange={(e) =>
                  setTitle(
                    e.target.value
                  )
                }
                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-black"
              />

            </div>

            {/* Content */}

            <div className="mb-6">

              <label className="block text-sm font-medium mb-2">
                Note Content
              </label>

              <textarea
                rows={5}
                placeholder="Write your travel note..."
                value={content}
                onChange={(e) =>
                  setContent(
                    e.target.value
                  )
                }
                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-black resize-none"
              />

            </div>

            <button
              onClick={handleAddNote}
              className="bg-black text-white px-6 py-3 rounded-xl hover:opacity-90 transition"
            >
              Save Note
            </button>

          </div>

          {/* Notes List */}

          <div className="space-y-6">

            {notes.map((note) => (

              <div
                key={note.id}
                className="bg-white rounded-2xl shadow-sm p-6"
              >

                {/* Top */}

                <div className="flex items-start justify-between gap-4 mb-4">

                  <div>

                    <h2 className="text-2xl font-semibold text-gray-900">
                      {note.title}
                    </h2>

                    <p className="text-sm text-gray-500 mt-2">
                      {note.createdAt}
                    </p>

                  </div>

                  <button
                    onClick={() =>
                      handleDeleteNote(
                        note.id
                      )
                    }
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    Delete
                  </button>

                </div>

                {/* Content */}

                <p className="text-gray-700 leading-7">
                  {note.content}
                </p>

              </div>

            ))}

          </div>

        </main>

      </div>

    </div>
  );
}