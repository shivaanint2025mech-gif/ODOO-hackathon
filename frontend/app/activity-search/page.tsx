"use client";

import { useMemo, useState } from "react";

const activities = [
  {
    id: 1,
    title: "Eiffel Tower Guided Tour",
    city: "Paris",
    type: "Sightseeing",
    cost: "High",
    duration: "3 Hours",
  },
  {
    id: 2,
    title: "Tokyo Street Food Walk",
    city: "Tokyo",
    type: "Food",
    cost: "Medium",
    duration: "2 Hours",
  },
  {
    id: 3,
    title: "Bali Waterfall Adventure",
    city: "Bali",
    type: "Adventure",
    cost: "Medium",
    duration: "5 Hours",
  },
  {
    id: 4,
    title: "Rome Museum Pass",
    city: "Rome",
    type: "Culture",
    cost: "Low",
    duration: "4 Hours",
  },
  {
    id: 5,
    title: "Bangkok Night Market Tour",
    city: "Bangkok",
    type: "Food",
    cost: "Low",
    duration: "2 Hours",
  },
];

export default function ActivitySearchPage() {

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [costFilter, setCostFilter] = useState("All");

  const filteredActivities = useMemo(() => {

    return activities.filter((activity) => {

      const matchesSearch =
        activity.title
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesType =
        typeFilter === "All" ||
        activity.type === typeFilter;

      const matchesCost =
        costFilter === "All" ||
        activity.cost === costFilter;

      return (
        matchesSearch &&
        matchesType &&
        matchesCost
      );
    });

  }, [search, typeFilter, costFilter]);

  const activityTypes = [
    "All",
    ...new Set(
      activities.map(
        (activity) => activity.type
      )
    ),
  ];

  const costLevels = [
    "All",
    "Low",
    "Medium",
    "High",
  ];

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
              City Search
            </div>

            <div className="bg-white text-black px-4 py-3 rounded-xl font-medium">
              Activity Search
            </div>

          </nav>

        </aside>

        {/* Main Content */}

        <main className="flex-1 p-8">

          {/* Header */}

          <div className="mb-8">

            <h1 className="text-3xl font-bold text-gray-900">
              Explore Activities
            </h1>

            <p className="text-gray-500 mt-2">
              Add memorable experiences to your travel itinerary.
            </p>

          </div>

          {/* Filters */}

          <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              {/* Search */}

              <div>

                <label className="block text-sm font-medium mb-2">
                  Search Activity
                </label>

                <input
                  type="text"
                  placeholder="Search activities..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-black"
                />

              </div>

              {/* Type Filter */}

              <div>

                <label className="block text-sm font-medium mb-2">
                  Activity Type
                </label>

                <select
                  value={typeFilter}
                  onChange={(e) =>
                    setTypeFilter(
                      e.target.value
                    )
                  }
                  className="w-full border border-gray-300 rounded-xl p-3 bg-white outline-none focus:ring-2 focus:ring-black"
                >

                  {activityTypes.map((type) => (

                    <option
                      key={type}
                      value={type}
                    >
                      {type}
                    </option>

                  ))}

                </select>

              </div>

              {/* Cost Filter */}

              <div>

                <label className="block text-sm font-medium mb-2">
                  Cost Level
                </label>

                <select
                  value={costFilter}
                  onChange={(e) =>
                    setCostFilter(
                      e.target.value
                    )
                  }
                  className="w-full border border-gray-300 rounded-xl p-3 bg-white outline-none focus:ring-2 focus:ring-black"
                >

                  {costLevels.map((cost) => (

                    <option
                      key={cost}
                      value={cost}
                    >
                      {cost}
                    </option>

                  ))}

                </select>

              </div>

            </div>

          </div>

          {/* Activities Grid */}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {filteredActivities.map((activity) => (

              <div
                key={activity.id}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
              >

                {/* Image Placeholder */}

                <div className="h-44 bg-gray-200 flex items-center justify-center text-gray-500">

                  Activity Image

                </div>

                {/* Content */}

                <div className="p-6">

                  <div className="flex items-center justify-between mb-3">

                    <span className="bg-gray-100 text-xs px-3 py-1 rounded-full">
                      {activity.type}
                    </span>

                    <span className="text-sm text-gray-500">
                      {activity.duration}
                    </span>

                  </div>

                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    {activity.title}
                  </h2>

                  <p className="text-gray-500 text-sm mb-5">
                    {activity.city}
                  </p>

                  <div className="flex items-center justify-between mb-6">

                    <div>

                      <p className="text-xs text-gray-400">
                        Cost
                      </p>

                      <p className="font-medium">
                        {activity.cost}
                      </p>

                    </div>

                  </div>

                  {/* Actions */}

                  <div className="flex items-center gap-3">

                    <button className="flex-1 bg-black text-white py-3 rounded-xl hover:opacity-90 transition">
                      Add Activity
                    </button>

                    <button className="border border-gray-300 px-4 py-3 rounded-xl hover:bg-gray-100 transition">
                      View
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </main>

      </div>

    </div>
  );
}