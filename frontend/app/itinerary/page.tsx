"use client";

import { useState } from "react";

const initialStops = [
  {
    id: 1,
    city: "Paris",
    startDate: "2025-06-12",
    endDate: "2025-06-15",
    activities: [
      "Visit Eiffel Tower",
      "Louvre Museum Tour",
    ],
  },
  {
    id: 2,
    city: "Rome",
    startDate: "2025-06-16",
    endDate: "2025-06-18",
    activities: [
      "Colosseum Visit",
      "Food Walk",
    ],
  },
];

export default function ItineraryBuilderPage() {

  const [stops, setStops] = useState(initialStops);

  const handleAddStop = () => {

    const newStop = {
      id: Date.now(),
      city: "",
      startDate: "",
      endDate: "",
      activities: [],
    };

    setStops([...stops, newStop]);
  };

  const handleCityChange = (
    id: number,
    value: string
  ) => {

    setStops((prevStops) =>
      prevStops.map((stop) =>
        stop.id === id
          ? { ...stop, city: value }
          : stop
      )
    );
  };

  const handleDateChange = (
    id: number,
    field: "startDate" | "endDate",
    value: string
  ) => {

    setStops((prevStops) =>
      prevStops.map((stop) =>
        stop.id === id
          ? { ...stop, [field]: value }
          : stop
      )
    );
  };

  const handleAddActivity = (
    id: number
  ) => {

    const activity = prompt(
      "Enter activity"
    );

    if (!activity) return;

    setStops((prevStops) =>
      prevStops.map((stop) =>
        stop.id === id
          ? {
              ...stop,
              activities: [
                ...stop.activities,
                activity,
              ],
            }
          : stop
      )
    );
  };

  const moveStopUp = (index: number) => {

    if (index === 0) return;

    const updatedStops = [...stops];

    [
      updatedStops[index - 1],
      updatedStops[index],
    ] = [
      updatedStops[index],
      updatedStops[index - 1],
    ];

    setStops(updatedStops);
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
              Itinerary Builder
            </div>

          </nav>

        </aside>

        {/* Main Content */}

        <main className="flex-1 p-8">

          {/* Header */}

          <div className="flex items-center justify-between mb-8">

            <div>

              <h1 className="text-3xl font-bold text-gray-900">
                Itinerary Builder
              </h1>

              <p className="text-gray-500 mt-2">
                Organize cities, travel dates, and activities for your trip.
              </p>

            </div>

            <button
              onClick={handleAddStop}
              className="bg-black text-white px-6 py-3 rounded-xl hover:opacity-90 transition"
            >
              + Add Stop
            </button>

          </div>

          {/* Stops */}

          <div className="space-y-6">

            {stops.map((stop, index) => (

              <div
                key={stop.id}
                className="bg-white rounded-2xl shadow-sm p-6"
              >

                {/* Top Section */}

                <div className="flex items-center justify-between mb-6">

                  <div>

                    <h2 className="text-xl font-semibold">
                      Stop {index + 1}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                      Add destinations and activities
                    </p>

                  </div>

                  <button
                    onClick={() => moveStopUp(index)}
                    className="border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-100 transition"
                  >
                    Move Up
                  </button>

                </div>

                {/* Form */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

                  {/* City */}

                  <div>

                    <label className="block text-sm font-medium mb-2">
                      City
                    </label>

                    <input
                      type="text"
                      placeholder="Enter city"
                      value={stop.city}
                      onChange={(e) =>
                        handleCityChange(
                          stop.id,
                          e.target.value
                        )
                      }
                      className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-black"
                    />

                  </div>

                  {/* Start Date */}

                  <div>

                    <label className="block text-sm font-medium mb-2">
                      Start Date
                    </label>

                    <input
                      type="date"
                      value={stop.startDate}
                      onChange={(e) =>
                        handleDateChange(
                          stop.id,
                          "startDate",
                          e.target.value
                        )
                      }
                      className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-black"
                    />

                  </div>

                  {/* End Date */}

                  <div>

                    <label className="block text-sm font-medium mb-2">
                      End Date
                    </label>

                    <input
                      type="date"
                      value={stop.endDate}
                      onChange={(e) =>
                        handleDateChange(
                          stop.id,
                          "endDate",
                          e.target.value
                        )
                      }
                      className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-black"
                    />

                  </div>

                </div>

                {/* Activities */}

                <div>

                  <div className="flex items-center justify-between mb-4">

                    <h3 className="font-medium text-gray-900">
                      Activities
                    </h3>

                    <button
                      onClick={() =>
                        handleAddActivity(stop.id)
                      }
                      className="text-sm text-blue-600 hover:underline"
                    >
                      + Add Activity
                    </button>

                  </div>

                  {stop.activities.length === 0 ? (

                    <div className="border border-dashed border-gray-300 rounded-xl p-5 text-sm text-gray-500">
                      No activities added yet.
                    </div>

                  ) : (

                    <div className="space-y-3">

                      {stop.activities.map(
                        (
                          activity,
                          activityIndex
                        ) => (

                          <div
                            key={activityIndex}
                            className="border border-gray-200 rounded-xl p-4 flex items-center justify-between"
                          >

                            <span>
                              {activity}
                            </span>

                            <span className="text-xs bg-gray-100 px-3 py-1 rounded-full">
                              Planned
                            </span>

                          </div>

                        )
                      )}

                    </div>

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