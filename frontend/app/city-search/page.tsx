"use client";

import { useMemo, useState } from "react";

const cities = [
  {
    id: 1,
    city: "Paris",
    country: "France",
    costIndex: "High",
    popularity: "Very Popular",
  },
  {
    id: 2,
    city: "Tokyo",
    country: "Japan",
    costIndex: "High",
    popularity: "Trending",
  },
  {
    id: 3,
    city: "Bali",
    country: "Indonesia",
    costIndex: "Medium",
    popularity: "Popular",
  },
  {
    id: 4,
    city: "Rome",
    country: "Italy",
    costIndex: "Medium",
    popularity: "Very Popular",
  },
  {
    id: 5,
    city: "Bangkok",
    country: "Thailand",
    costIndex: "Low",
    popularity: "Popular",
  },
];

export default function CitySearchPage() {

  const [search, setSearch] = useState("");
  const [countryFilter, setCountryFilter] = useState("All");

  const filteredCities = useMemo(() => {

    return cities.filter((city) => {

      const matchesSearch =
        city.city
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCountry =
        countryFilter === "All" ||
        city.country === countryFilter;

      return (
        matchesSearch &&
        matchesCountry
      );
    });

  }, [search, countryFilter]);

  const countries = [
    "All",
    ...new Set(
      cities.map((city) => city.country)
    ),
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
              My Trips
            </div>

            <div className="bg-white text-black px-4 py-3 rounded-xl font-medium">
              City Search
            </div>

          </nav>

        </aside>

        {/* Main Content */}

        <main className="flex-1 p-8">

          {/* Header */}

          <div className="mb-8">

            <h1 className="text-3xl font-bold text-gray-900">
              Discover Cities
            </h1>

            <p className="text-gray-500 mt-2">
              Explore destinations and add them to your itinerary.
            </p>

          </div>

          {/* Search & Filters */}

          <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* Search */}

              <div>

                <label className="block text-sm font-medium mb-2">
                  Search City
                </label>

                <input
                  type="text"
                  placeholder="Search destinations..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-black"
                />

              </div>

              {/* Country Filter */}

              <div>

                <label className="block text-sm font-medium mb-2">
                  Filter by Country
                </label>

                <select
                  value={countryFilter}
                  onChange={(e) =>
                    setCountryFilter(
                      e.target.value
                    )
                  }
                  className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-black bg-white"
                >

                  {countries.map((country) => (

                    <option
                      key={country}
                      value={country}
                    >
                      {country}
                    </option>

                  ))}

                </select>

              </div>

            </div>

          </div>

          {/* City Cards */}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {filteredCities.map((city) => (

              <div
                key={city.id}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
              >

                {/* Placeholder Image */}

                <div className="h-40 bg-gray-200 flex items-center justify-center text-gray-500">

                  {city.city}

                </div>

                {/* Content */}

                <div className="p-6">

                  <div className="flex items-center justify-between mb-3">

                    <h2 className="text-2xl font-semibold text-gray-900">
                      {city.city}
                    </h2>

                    <span className="bg-gray-100 text-xs px-3 py-1 rounded-full">
                      {city.popularity}
                    </span>

                  </div>

                  <p className="text-gray-500 mb-2">
                    {city.country}
                  </p>

                  <div className="flex items-center justify-between mb-6">

                    <div>

                      <p className="text-xs text-gray-400">
                        Cost Index
                      </p>

                      <p className="font-medium">
                        {city.costIndex}
                      </p>

                    </div>

                  </div>

                  <button className="w-full bg-black text-white py-3 rounded-xl hover:opacity-90 transition">
                    Add to Trip
                  </button>

                </div>

              </div>

            ))}

          </div>

        </main>

      </div>

    </div>
  );
}