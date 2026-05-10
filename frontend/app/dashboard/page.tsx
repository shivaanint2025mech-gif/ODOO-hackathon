const upcomingTrips = [
  {
    id: 1,
    destination: "Paris",
    date: "12 June - 18 June",
  },
  {
    id: 2,
    destination: "Tokyo",
    date: "03 July - 10 July",
  },
];

const recommendedCities = [
  "Bali",
  "Rome",
  "Singapore",
  "Dubai",
];

export default function DashboardPage() {

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="flex">

        {/* Sidebar */}

        <aside className="w-64 min-h-screen bg-black text-white p-6">

          <h1 className="text-3xl font-bold mb-10">
            Traveloop
          </h1>

          <nav className="space-y-4">

            <div className="bg-white text-black px-4 py-3 rounded-xl font-medium">
              Dashboard
            </div>

            <div className="hover:bg-gray-800 px-4 py-3 rounded-xl cursor-pointer transition">
              My Trips
            </div>

            <div className="hover:bg-gray-800 px-4 py-3 rounded-xl cursor-pointer transition">
              Budget
            </div>

            <div className="hover:bg-gray-800 px-4 py-3 rounded-xl cursor-pointer transition">
              Packing Checklist
            </div>

          </nav>

        </aside>

        {/* Main Content */}

        <main className="flex-1 p-8">

          {/* Header */}

          <div className="flex items-center justify-between mb-8">

            <div>

              <h1 className="text-3xl font-bold text-gray-900">
                Welcome back, Shivaani 👋
              </h1>

              <p className="text-gray-500 mt-2">
                Here’s an overview of your upcoming journeys.
              </p>

            </div>

            <button className="bg-black text-white px-6 py-3 rounded-xl hover:opacity-90 transition">
              + Plan New Trip
            </button>

          </div>

          {/* Stats Cards */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

            <div className="bg-white rounded-2xl p-6 shadow-sm">

              <p className="text-gray-500 text-sm">
                Upcoming Trips
              </p>

              <h2 className="text-3xl font-bold mt-2">
                2
              </h2>

            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">

              <p className="text-gray-500 text-sm">
                Total Budget
              </p>

              <h2 className="text-3xl font-bold mt-2">
                ₹1,25,000
              </h2>

            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">

              <p className="text-gray-500 text-sm">
                Countries Planned
              </p>

              <h2 className="text-3xl font-bold mt-2">
                5
              </h2>

            </div>

          </div>

          {/* Upcoming Trips */}

          <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">

            <div className="flex items-center justify-between mb-5">

              <h2 className="text-xl font-semibold">
                Upcoming Trips
              </h2>

              <button className="text-sm text-blue-600 hover:underline">
                View All
              </button>

            </div>

            <div className="space-y-4">

              {upcomingTrips.map((trip) => (

                <div
                  key={trip.id}
                  className="border border-gray-200 rounded-xl p-4 flex items-center justify-between"
                >

                  <div>

                    <h3 className="font-semibold text-lg">
                      {trip.destination}
                    </h3>

                    <p className="text-gray-500 text-sm">
                      {trip.date}
                    </p>

                  </div>

                  <button className="bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200 transition">
                    View Trip
                  </button>

                </div>

              ))}

            </div>

          </div>

          {/* Recommended Cities */}

          <div className="bg-white rounded-2xl p-6 shadow-sm">

            <h2 className="text-xl font-semibold mb-5">
              Recommended Destinations
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

              {recommendedCities.map((city) => (

                <div
                  key={city}
                  className="bg-gray-100 rounded-xl p-5 text-center font-medium hover:bg-gray-200 cursor-pointer transition"
                >
                  {city}
                </div>

              ))}

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}