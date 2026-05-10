import { useEffect, useState } from "react";
import { getTrips } from "../lib/api";

type Trip = {
  id: number;
  title: string;
  description?: string | null;
  startDate: string;
  endDate: string;
  createdAt: string;
};

export default function MyTripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTrips = async () => {
      try {
        const data = await getTrips();
        setTrips(data);
        setError("");
      } catch (err) {
        setError("Unable to load trips. Please login first.");
      } finally {
        setLoading(false);
      }
    };

    loadTrips();
  }, []);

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
              Create Trip
            </div>

            <div className="bg-white text-black px-4 py-3 rounded-xl font-medium">
              My Trips
            </div>

            <div className="hover:bg-gray-800 px-4 py-3 rounded-xl cursor-pointer transition">
              Budget
            </div>

          </nav>

        </aside>

        {/* Main Content */}

        <main className="flex-1 p-8">

          {/* Header */}

          <div className="flex items-center justify-between mb-8">

            <div>

              <h1 className="text-3xl font-bold text-gray-900">
                My Trips
              </h1>

              <p className="text-gray-500 mt-2">
                Manage and review all your travel plans.
              </p>

            </div>

            <button className="bg-black text-white px-6 py-3 rounded-xl hover:opacity-90 transition">
              + Create New Trip
            </button>

          </div>

          {/* Trips Grid */}

          {loading ? (
            <div className="text-gray-500">Loading trips...</div>
          ) : error ? (
            <div className="text-red-600">{error}</div>
          ) : trips.length === 0 ? (
            <div className="text-gray-500">No trips found. Create one to get started.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {trips.map((trip) => {
                const start = new Date(trip.startDate);
                const end = new Date(trip.endDate);
                const now = new Date();
                const status =
                  end < now
                    ? "Completed"
                    : start > now
                    ? "Upcoming"
                    : "Active";
                const dates = `${start.toLocaleDateString()} - ${end.toLocaleDateString()}`;

                return (
                  <div
                    key={trip.id}
                    className="bg-white rounded-2xl shadow-sm overflow-hidden"
                  >

                {/* Card Image */}

                <div className="h-40 bg-gray-200 flex items-center justify-center text-gray-500">

                  Trip Cover

                </div>

                {/* Card Content */}

                <div className="p-6">

                  <div className="flex items-center justify-between mb-3">

                    <h2 className="text-xl font-semibold text-gray-900">
                      {trip.title}
                    </h2>

                    <span className="text-xs bg-gray-100 px-3 py-1 rounded-full">
                      {status}
                    </span>

                  </div>

                  <p className="text-gray-500 text-sm mb-2">
                    {dates}
                  </p>

                  <p className="text-gray-600 text-sm mb-6">
                    {trip.description || "No description provided."}
                  </p>

                  {/* Actions */}

                  <div className="flex items-center gap-3">

                    <button className="flex-1 bg-black text-white py-2 rounded-lg hover:opacity-90 transition">
                      View
                    </button>

                    <button className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition">
                      Edit
                    </button>

                    <button className="px-4 py-2 border border-red-200 text-red-500 rounded-lg hover:bg-red-50 transition">
                      Delete
                    </button>

                  </div>

                </div>

              </div>

              );
            })}

          </div>

        </main>

      </div>

    </div>
  );
}