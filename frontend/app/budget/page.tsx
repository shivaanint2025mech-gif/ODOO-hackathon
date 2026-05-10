const expenses = [
  {
    category: "Flights",
    estimated: 45000,
    actual: 42000,
  },
  {
    category: "Hotels",
    estimated: 30000,
    actual: 28000,
  },
  {
    category: "Food",
    estimated: 15000,
    actual: 12000,
  },
  {
    category: "Activities",
    estimated: 10000,
    actual: 8500,
  },
  {
    category: "Transport",
    estimated: 8000,
    actual: 6500,
  },
];

export default function BudgetPage() {

  const totalEstimated = expenses.reduce(
    (sum, item) =>
      sum + item.estimated,
    0
  );

  const totalActual = expenses.reduce(
    (sum, item) =>
      sum + item.actual,
    0
  );

  const savings =
    totalEstimated - totalActual;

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
              Budget Planner
            </div>

          </nav>

        </aside>

        {/* Main Content */}

        <main className="flex-1 p-8">

          {/* Header */}

          <div className="mb-8">

            <h1 className="text-3xl font-bold text-gray-900">
              Trip Budget Overview
            </h1>

            <p className="text-gray-500 mt-2">
              Monitor estimated and actual expenses for your journey.
            </p>

          </div>

          {/* Summary Cards */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

            <div className="bg-white rounded-2xl shadow-sm p-6">

              <p className="text-sm text-gray-500">
                Estimated Budget
              </p>

              <h2 className="text-3xl font-bold mt-3">
                ₹{totalEstimated.toLocaleString()}
              </h2>

            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">

              <p className="text-sm text-gray-500">
                Actual Spending
              </p>

              <h2 className="text-3xl font-bold mt-3">
                ₹{totalActual.toLocaleString()}
              </h2>

            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">

              <p className="text-sm text-gray-500">
                Remaining Savings
              </p>

              <h2 className="text-3xl font-bold mt-3">
                ₹{savings.toLocaleString()}
              </h2>

            </div>

          </div>

          {/* Expense Breakdown */}

          <div className="bg-white rounded-2xl shadow-sm p-6">

            <div className="flex items-center justify-between mb-6">

              <h2 className="text-2xl font-semibold text-gray-900">
                Expense Breakdown
              </h2>

              <button className="bg-black text-white px-5 py-2 rounded-xl hover:opacity-90 transition">
                Add Expense
              </button>

            </div>

            {/* Table Header */}

            <div className="grid grid-cols-4 gap-4 border-b border-gray-200 pb-4 mb-4 text-sm font-medium text-gray-500">

              <div>
                Category
              </div>

              <div>
                Estimated
              </div>

              <div>
                Actual
              </div>

              <div>
                Status
              </div>

            </div>

            {/* Expense Rows */}

            <div className="space-y-4">

              {expenses.map((expense) => {

                const isWithinBudget =
                  expense.actual <=
                  expense.estimated;

                return (

                  <div
                    key={expense.category}
                    className="grid grid-cols-4 gap-4 items-center border border-gray-200 rounded-xl p-4"
                  >

                    <div className="font-medium text-gray-900">
                      {expense.category}
                    </div>

                    <div className="text-gray-600">
                      ₹{expense.estimated.toLocaleString()}
                    </div>

                    <div className="text-gray-600">
                      ₹{expense.actual.toLocaleString()}
                    </div>

                    <div>

                      <span
                        className={`text-sm px-3 py-1 rounded-full ${
                          isWithinBudget
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {isWithinBudget
                          ? "Within Budget"
                          : "Exceeded"}
                      </span>

                    </div>

                  </div>

                );
              })}

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}