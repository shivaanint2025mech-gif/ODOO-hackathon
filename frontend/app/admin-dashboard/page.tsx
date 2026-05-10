const recentUsers = [
  {
    id: 1,
    name: "Aarav Sharma",
    trips: 4,
    joined: "12 Jun 2025",
  },
  {
    id: 2,
    name: "Sophia Lee",
    trips: 7,
    joined: "13 Jun 2025",
  },
  {
    id: 3,
    name: "Lucas Martin",
    trips: 2,
    joined: "14 Jun 2025",
  },
];

const topCities = [
  {
    city: "Paris",
    trips: 128,
  },
  {
    city: "Tokyo",
    trips: 104,
  },
  {
    city: "Rome",
    trips: 89,
  },
  {
    city: "Bali",
    trips: 76,
  },
];

const popularActivities = [
  "Food Tours",
  "Museum Visits",
  "Adventure Sports",
  "City Walks",
];

export default function AdminDashboardPage() {

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="flex">

        {/* Sidebar */}

        <aside className="w-64 min-h-screen bg-black text-white p-6">

          <h1 className="text-3xl font-bold mb-10">
            Traveloop Admin
          </h1>

          <nav className="space-y-4">

            <div className="bg-white text-black px-4 py-3 rounded-xl font-medium">
              Analytics Dashboard
            </div>

            <div className="hover:bg-gray-800 px-4 py-3 rounded-xl cursor-pointer transition">
              User Management
            </div>

            <div className="hover:bg-gray-800 px-4 py-3 rounded-xl cursor-pointer transition">
              Platform Reports
            </div>

          </nav>

        </aside>

        {/* Main Content */}

        <main className="flex-1 p-8">

          {/* Header */}

          <div className="mb-8">

            <h1 className="text-3xl font-bold text-gray-900">
              Platform Analytics
            </h1>

            <p className="text-gray-500 mt-2">
              Monitor platform activity, engagement, and travel trends.
            </p>

          </div>

          {/* Analytics Cards */}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

            <div className="bg-white rounded-2xl shadow-sm p-6">

              <p className="text-sm text-gray-500">
                Total Users
              </p>

              <h2 className="text-3xl font-bold mt-3">
                12,480
              </h2>

            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">

              <p className="text-sm text-gray-500">
                Trips Created
              </p>

              <h2 className="text-3xl font-bold mt-3">
                4,230
              </h2>

            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">

              <p className="text-sm text-gray-500">
                Active Destinations
              </p>

              <h2 className="text-3xl font-bold mt-3">
                168
              </h2>

            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">

              <p className="text-sm text-gray-500">
                Monthly Engagement
              </p>

              <h2 className="text-3xl font-bold mt-3">
                82%
              </h2>

            </div>

          </div>

          {/* Charts & Insights */}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

            {/* Top Cities */}

            <div className="bg-white rounded-2xl shadow-sm p-6">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-2xl font-semibold text-gray-900">
                  Top Cities
                </h2>

                <button className="text-sm text-gray-500 hover:text-black transition">
                  View Report
                </button>

              </div>

              <div className="space-y-5">

                {topCities.map((city) => (

                  <div
                    key={city.city}
                  >

                    <div className="flex items-center justify-between mb-2">

                      <span className="font-medium text-gray-900">
                        {city.city}
                      </span>

                      <span className="text-sm text-gray-500">
                        {city.trips} Trips
                      </span>

                    </div>

                    {/* Progress Bar */}

                    <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">

                      <div
                        className="bg-black h-full rounded-full"
                        style={{
                          width: `${city.trips / 1.5}%`,
                        }}
                      />

                    </div>

                  </div>

                ))}

              </div>

            </div>

            {/* Popular Activities */}

            <div className="bg-white rounded-2xl shadow-sm p-6">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-2xl font-semibold text-gray-900">
                  Popular Activities
                </h2>

                <button className="text-sm text-gray-500 hover:text-black transition">
                  View Trends
                </button>

              </div>

              <div className="space-y-4">

                {popularActivities.map(
                  (activity, index) => (

                    <div
                      key={activity}
                      className="border border-gray-200 rounded-xl p-4 flex items-center justify-between"
                    >

                      <div>

                        <p className="font-medium text-gray-900">
                          {activity}
                        </p>

                        <p className="text-sm text-gray-500 mt-1">
                          Trending Activity
                        </p>

                      </div>

                      <div className="text-xl font-bold text-gray-300">
                        #{index + 1}
                      </div>

                    </div>

                  )
                )}

              </div>

            </div>

          </div>

          {/* User Table */}

          <div className="bg-white rounded-2xl shadow-sm p-6">

            <div className="flex items-center justify-between mb-6">

              <h2 className="text-2xl font-semibold text-gray-900">
                Recent Users
              </h2>

              <button className="bg-black text-white px-5 py-2 rounded-xl hover:opacity-90 transition">
                Manage Users
              </button>

            </div>

            {/* Table Header */}

            <div className="grid grid-cols-4 gap-4 border-b border-gray-200 pb-4 mb-4 text-sm font-medium text-gray-500">

              <div>
                User
              </div>

              <div>
                Trips Created
              </div>

              <div>
                Joined
              </div>

              <div>
                Status
              </div>

            </div>

            {/* User Rows */}

            <div className="space-y-4">

              {recentUsers.map((user) => (

                <div
                  key={user.id}
                  className="grid grid-cols-4 gap-4 items-center border border-gray-200 rounded-xl p-4"
                >

                  <div className="font-medium text-gray-900">
                    {user.name}
                  </div>

                  <div className="text-gray-600">
                    {user.trips}
                  </div>

                  <div className="text-gray-600">
                    {user.joined}
                  </div>

                  <div>

                    <span className="bg-green-100 text-green-700 text-sm px-3 py-1 rounded-full">
                      Active
                    </span>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}