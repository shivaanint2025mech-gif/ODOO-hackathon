"use client";

import { useState } from "react";

const savedDestinations = [
  "Paris",
  "Tokyo",
  "Bali",
  "Rome",
];

export default function SettingsPage() {

  const [name, setName] =
    useState("Shivaani");

  const [email, setEmail] =
    useState("shivaani@example.com");

  const [language, setLanguage] =
    useState("English");

  const handleSaveChanges = () => {

    alert("Profile updated successfully");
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
              Settings
            </div>

          </nav>

        </aside>

        {/* Main Content */}

        <main className="flex-1 p-8">

          {/* Header */}

          <div className="mb-8">

            <h1 className="text-3xl font-bold text-gray-900">
              Profile & Settings
            </h1>

            <p className="text-gray-500 mt-2">
              Manage your personal information and preferences.
            </p>

          </div>

          {/* Profile Section */}

          <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">

            <div className="flex items-center gap-6 mb-8">

              {/* Avatar */}

              <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-xl">

                S

              </div>

              <div>

                <h2 className="text-2xl font-semibold text-gray-900">
                  Shivaani
                </h2>

                <p className="text-gray-500 mt-1">
                  Travel Planner Account
                </p>

                <button className="mt-4 border border-gray-300 px-5 py-2 rounded-xl hover:bg-gray-100 transition">
                  Upload Photo
                </button>

              </div>

            </div>

            {/* Form */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Name */}

              <div>

                <label className="block text-sm font-medium mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-black"
                />

              </div>

              {/* Email */}

              <div>

                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-black"
                />

              </div>

              {/* Language */}

              <div>

                <label className="block text-sm font-medium mb-2">
                  Preferred Language
                </label>

                <select
                  value={language}
                  onChange={(e) =>
                    setLanguage(
                      e.target.value
                    )
                  }
                  className="w-full border border-gray-300 rounded-xl p-3 bg-white outline-none focus:ring-2 focus:ring-black"
                >

                  <option>
                    English
                  </option>

                  <option>
                    French
                  </option>

                  <option>
                    Japanese
                  </option>

                  <option>
                    Spanish
                  </option>

                </select>

              </div>

            </div>

            {/* Save Button */}

            <button
              onClick={handleSaveChanges}
              className="mt-8 bg-black text-white px-6 py-3 rounded-xl hover:opacity-90 transition"
            >
              Save Changes
            </button>

          </div>

          {/* Saved Destinations */}

          <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">

            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Saved Destinations
            </h2>

            <div className="flex flex-wrap gap-4">

              {savedDestinations.map(
                (destination) => (

                  <div
                    key={destination}
                    className="bg-gray-100 px-5 py-3 rounded-xl text-gray-700"
                  >
                    {destination}
                  </div>

                )
              )}

            </div>

          </div>

          {/* Danger Zone */}

          <div className="bg-white rounded-2xl shadow-sm p-8 border border-red-100">

            <h2 className="text-2xl font-semibold text-red-600 mb-3">
              Danger Zone
            </h2>

            <p className="text-gray-500 mb-6">
              Permanently delete your account and all associated travel data.
            </p>

            <button className="bg-red-500 text-white px-6 py-3 rounded-xl hover:bg-red-600 transition">
              Delete Account
            </button>

          </div>

        </main>

      </div>

    </div>
  );
}