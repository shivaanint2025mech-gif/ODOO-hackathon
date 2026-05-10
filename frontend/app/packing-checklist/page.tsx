"use client";

import { useState } from "react";

const initialItems = [
  {
    id: 1,
    name: "Passport",
    category: "Documents",
    packed: true,
  },
  {
    id: 2,
    name: "T-Shirts",
    category: "Clothing",
    packed: false,
  },
  {
    id: 3,
    name: "Phone Charger",
    category: "Electronics",
    packed: false,
  },
];

export default function PackingChecklistPage() {

  const [items, setItems] =
    useState(initialItems);

  const [newItem, setNewItem] =
    useState("");

  const [category, setCategory] =
    useState("Clothing");

  const handleAddItem = () => {

    if (!newItem.trim()) return;

    const item = {
      id: Date.now(),
      name: newItem,
      category,
      packed: false,
    };

    setItems([...items, item]);

    setNewItem("");
  };

  const togglePacked = (
    id: number
  ) => {

    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id
          ? {
              ...item,
              packed: !item.packed,
            }
          : item
      )
    );
  };

  const removeItem = (
    id: number
  ) => {

    setItems((prevItems) =>
      prevItems.filter(
        (item) => item.id !== id
      )
    );
  };

  const resetChecklist = () => {

    setItems((prevItems) =>
      prevItems.map((item) => ({
        ...item,
        packed: false,
      }))
    );
  };

  const packedCount =
    items.filter(
      (item) => item.packed
    ).length;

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
                Packing Checklist
              </h1>

              <p className="text-gray-500 mt-2">
                Stay organized before your journey begins.
              </p>

            </div>

            <button
              onClick={resetChecklist}
              className="border border-gray-300 px-5 py-3 rounded-xl hover:bg-gray-100 transition"
            >
              Reset Checklist
            </button>

          </div>

          {/* Summary Card */}

          <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Packed Items
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  {packedCount}/{items.length}
                </h2>

              </div>

              <div className="text-sm text-gray-500">
                Trip Preparation Progress
              </div>

            </div>

          </div>

          {/* Add Item */}

          <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              {/* Item Input */}

              <div className="md:col-span-2">

                <label className="block text-sm font-medium mb-2">
                  Checklist Item
                </label>

                <input
                  type="text"
                  placeholder="Add new item..."
                  value={newItem}
                  onChange={(e) =>
                    setNewItem(
                      e.target.value
                    )
                  }
                  className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-black"
                />

              </div>

              {/* Category */}

              <div>

                <label className="block text-sm font-medium mb-2">
                  Category
                </label>

                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(
                      e.target.value
                    )
                  }
                  className="w-full border border-gray-300 rounded-xl p-3 bg-white outline-none focus:ring-2 focus:ring-black"
                >

                  <option>
                    Clothing
                  </option>

                  <option>
                    Documents
                  </option>

                  <option>
                    Electronics
                  </option>

                  <option>
                    Accessories
                  </option>

                </select>

              </div>

            </div>

            <button
              onClick={handleAddItem}
              className="mt-5 bg-black text-white px-6 py-3 rounded-xl hover:opacity-90 transition"
            >
              Add Item
            </button>

          </div>

          {/* Checklist */}

          <div className="bg-white rounded-2xl shadow-sm p-6">

            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Packing Items
            </h2>

            <div className="space-y-4">

              {items.map((item) => (

                <div
                  key={item.id}
                  className="border border-gray-200 rounded-xl p-4 flex items-center justify-between"
                >

                  <div className="flex items-center gap-4">

                    <input
                      type="checkbox"
                      checked={item.packed}
                      onChange={() =>
                        togglePacked(
                          item.id
                        )
                      }
                      className="w-5 h-5"
                    />

                    <div>

                      <h3
                        className={`font-medium ${
                          item.packed
                            ? "line-through text-gray-400"
                            : "text-gray-900"
                        }`}
                      >
                        {item.name}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        {item.category}
                      </p>

                    </div>

                  </div>

                  <button
                    onClick={() =>
                      removeItem(item.id)
                    }
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    Remove
                  </button>

                </div>

              ))}

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}