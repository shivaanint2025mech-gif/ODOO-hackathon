const itinerary = [
  {
    day: "Day 1",
    city: "Paris",
    date: "12 June 2025",
    activities: [
      "Visit Eiffel Tower",
      "Lunch near Seine River",
      "Evening Louvre Tour",
    ],
  },
  {
    day: "Day 2",
    city: "Paris",
    date: "13 June 2025",
    activities: [
      "Notre-Dame Visit",
      "Local Food Walk",
      "Shopping at Champs-Élysées",
    ],
  },
  {
    day: "Day 3",
    city: "Rome",
    date: "16 June 2025",
    activities: [
      "Colosseum Tour",
      "Roman Forum Visit",
      "Italian Dinner Experience",
    ],
  },
];

export default function TripViewPage() {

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
              Trip Overview
            </div>

          </nav>

        </aside>

        {/* Main Content */}

        <main className="flex-1 p-8">

          {/* Header */}

          <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">

            <div className="flex items-center justify-between">

              <div>

                <h1 className="text-4xl font-bold text-gray-900">
                  Europe Summer Escape
                </h1>

                <p className="text-gray-500 mt-3">
                  12 June 2025 — 18 June 2025
                </p>

              </div>

              <button className="bg-black text-white px-6 py-3 rounded-xl hover:opacity-90 transition">
                Share Trip
              </button>

            </div>

            {/* Summary */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">

              <div className="bg-gray-100 rounded-xl p-5">

                <p className="text-sm text-gray-500">
                  Destinations
                </p>

                <h2 className="text-2xl font-bold mt-2">
                  2 Cities
                </h2>

              </div>

              <div className="bg-gray-100 rounded-xl p-5">

                <p className="text-sm text-gray-500">
                  Total Activities
                </p>

                <h2 className="text-2xl font-bold mt-2">
                  9 Activities
                </h2>

              </div>

              <div className="bg-gray-100 rounded-xl p-5">

                <p className="text-sm text-gray-500">
                  Trip Duration
                </p>

                <h2 className="text-2xl font-bold mt-2">
                  7 Days
                </h2>

              </div>

            </div>

          </div>

          {/* Timeline */}

          <div className="space-y-6">

            {itinerary.map((day, index) => (

              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm p-6"
              >

                {/* Day Header */}

                <div className="flex items-center justify-between mb-6">

                  <div>

                    <h2 className="text-2xl font-semibold text-gray-900">
                      {day.day}
                    </h2>

                    <p className="text-gray-500 mt-1">
                      {day.city} • {day.date}
                    </p>

                  </div>

                  <span className="bg-gray-100 text-sm px-4 py-2 rounded-full">
                    {day.activities.length} Activities
                  </span>

                </div>

                {/* Activities */}

                <div className="space-y-4">

                  {day.activities.map(
                    (activity, activityIndex) => (

                      <div
                        key={activityIndex}
                        className="border border-gray-200 rounded-xl p-4 flex items-center justify-between"
                      >

                        <div>

                          <h3 className="font-medium text-gray-900">
                            {activity}
                          </h3>

                          <p className="text-sm text-gray-500 mt-1">
                            Scheduled Activity
                          </p>

                        </div>

                        <div className="text-sm text-gray-400">
                          Planned
                        </div>

                      </div>

                    )
                  )}

                </div>

              </div>

            ))}

          </div>

        </main>

      </div>

    </div>
  );
}