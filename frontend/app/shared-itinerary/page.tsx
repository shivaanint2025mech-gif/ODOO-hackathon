const itineraryDays = [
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
    city: "Rome",
    date: "16 June 2025",
    activities: [
      "Colosseum Visit",
      "Roman Food Walk",
      "Sunset City Tour",
    ],
  },
];

export default function SharedItineraryPage() {

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Top Banner */}

      <div className="bg-black text-white px-6 py-4 flex items-center justify-between">

        <div>

          <h1 className="text-xl font-semibold">
            Shared Travel Itinerary
          </h1>

          <p className="text-sm text-gray-300 mt-1">
            Publicly viewable trip plan
          </p>

        </div>

        <button className="bg-white text-black px-5 py-2 rounded-xl hover:bg-gray-200 transition">
          Copy Trip
        </button>

      </div>

      {/* Main Content */}

      <main className="max-w-5xl mx-auto p-8">

        {/* Hero Section */}

        <div className="bg-white rounded-3xl shadow-sm overflow-hidden mb-8">

          {/* Cover */}

          <div className="h-72 bg-gray-200 flex items-center justify-center text-gray-500 text-lg">

            Trip Cover Image

          </div>

          {/* Info */}

          <div className="p-8">

            <div className="flex items-start justify-between gap-6">

              <div>

                <h1 className="text-4xl font-bold text-gray-900">
                  Europe Summer Escape
                </h1>

                <p className="text-gray-500 mt-3">
                  A curated 7-day Europe itinerary covering iconic attractions,
                  food experiences, and local exploration.
                </p>

              </div>

              <button className="border border-gray-300 px-5 py-3 rounded-xl hover:bg-gray-100 transition whitespace-nowrap">
                Share
              </button>

            </div>

            {/* Stats */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">

              <div className="bg-gray-100 rounded-xl p-5">

                <p className="text-sm text-gray-500">
                  Duration
                </p>

                <h2 className="text-2xl font-bold mt-2">
                  7 Days
                </h2>

              </div>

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
                  Activities
                </p>

                <h2 className="text-2xl font-bold mt-2">
                  6 Planned
                </h2>

              </div>

            </div>

          </div>

        </div>

        {/* Timeline */}

        <div className="space-y-6">

          {itineraryDays.map((day, index) => (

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

                <span className="bg-gray-100 px-4 py-2 rounded-full text-sm">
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
                          Scheduled Experience
                        </p>

                      </div>

                      <div className="text-sm text-gray-400">
                        Included
                      </div>

                    </div>

                  )
                )}

              </div>

            </div>

          ))}

        </div>

        {/* Share Section */}

        <div className="bg-white rounded-2xl shadow-sm p-6 mt-8">

          <h2 className="text-2xl font-semibold text-gray-900 mb-5">
            Share This Itinerary
          </h2>

          <div className="flex flex-col md:flex-row gap-4">

            <input
              type="text"
              value="https://traveloop.app/shared/europe-summer-escape"
              readOnly
              className="flex-1 border border-gray-300 rounded-xl p-3 bg-gray-50 outline-none"
            />

            <button className="bg-black text-white px-6 py-3 rounded-xl hover:opacity-90 transition">
              Copy Link
            </button>

          </div>

          {/* Social Buttons */}

          <div className="flex flex-wrap gap-4 mt-6">

            <button className="border border-gray-300 px-5 py-3 rounded-xl hover:bg-gray-100 transition">
              Share on Instagram
            </button>

            <button className="border border-gray-300 px-5 py-3 rounded-xl hover:bg-gray-100 transition">
              Share on X
            </button>

            <button className="border border-gray-300 px-5 py-3 rounded-xl hover:bg-gray-100 transition">
              Share on WhatsApp
            </button>

          </div>

        </div>

      </main>

    </div>
  );
}