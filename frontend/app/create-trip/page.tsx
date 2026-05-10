"use client";

import { useState } from "react";
import { createTrip } from "../lib/api";

export default function CreateTripPage() {
  const [tripName, setTripName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleCreateTrip = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (
      !tripName ||
      !startDate ||
      !endDate
    ) {
      setError("Please fill all required fields");
      return;
    }

    try {
      await createTrip(
        tripName,
        description,
        startDate,
        endDate
      );
      setSuccess("Trip created successfully.");
      setError("");
      setTripName("");
      setStartDate("");
      setEndDate("");
      setDescription("");
    } catch (err) {
      setError("Unable to create trip. Please login and try again.");
      setSuccess("");
    }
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

            <div className="bg-white text-black px-4 py-3 rounded-xl font-medium">
              Create Trip
            </div>

            <div className="hover:bg-gray-800 px-4 py-3 rounded-xl cursor-pointer transition">
              My Trips
            </div>

            <div className="hover:bg-gray-800 px-4 py-3 rounded-xl cursor-pointer transition">
              Budget
            </div>

          </nav>

        </aside>

        {/* Main Content */}

        <main className="flex-1 p-8">

          <div className="max-w-3xl mx-auto">

            {/* Header */}

            <div className="mb-8">

              <h1 className="text-3xl font-bold text-gray-900">
                Create New Trip
              </h1>

              <p className="text-gray-500 mt-2">
                Start planning your next adventure.
              </p>

              {error ? (
                <p className="text-sm text-red-600 mt-3">
                  {error}
                </p>
              ) : null}

              {success ? (
                <p className="text-sm text-green-600 mt-3">
                  {success}
                </p>
              ) : null}

            </div>

            {/* Form */}

            <form
              onSubmit={handleCreateTrip}
              className="bg-white rounded-2xl shadow-sm p-8 space-y-6"
            >

              {/* Trip Name */}

              <div>

                <label className="block text-sm font-medium mb-2">
                  Trip Name
                </label>

                <input
                  type="text"
                  placeholder="e.g. Europe Summer Escape"
                  value={tripName}
                  onChange={(e) =>
                    setTripName(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-black"
                />

              </div>

              {/* Dates */}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div>

                  <label className="block text-sm font-medium mb-2">
                    Start Date
                  </label>

                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) =>
                      setStartDate(e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-black"
                  />

                </div>

                <div>

                  <label className="block text-sm font-medium mb-2">
                    End Date
                  </label>

                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) =>
                      setEndDate(e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-black"
                  />

                </div>

              </div>

              {/* Description */}

              <div>

                <label className="block text-sm font-medium mb-2">
                  Trip Description
                </label>

                <textarea
                  rows={5}
                  placeholder="Write a short description about your travel plans..."
                  value={description}
                  onChange={(e) =>
                    setDescription(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-black resize-none"
                />

              </div>

              {/* Cover Photo */}

              <div>

                <label className="block text-sm font-medium mb-2">
                  Cover Photo (Optional)
                </label>

                <input
                  type="file"
                  className="w-full border border-gray-300 rounded-xl p-3 bg-white"
                />

              </div>

              {/* Submit Button */}

              <div className="flex justify-end">

                <button
                  type="submit"
                  className="bg-black text-white px-8 py-3 rounded-xl hover:opacity-90 transition"
                >
                  Save Trip
                </button>

              </div>

            </form>

          </div>

        </main>

      </div>

    </div>
  );
}
