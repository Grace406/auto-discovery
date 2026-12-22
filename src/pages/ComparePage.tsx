import { Link } from "react-router-dom";
import { useCompare } from "../context/CompareContext";

export default function ComparePage() {
  const { selectedVehicles, removeVehicle } = useCompare();

  if (selectedVehicles.length === 0) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6 text-center">
        <h1 className="text-3xl font-bold text-gray-900">
          No vehicles selected
        </h1>

        <p className="mt-3 text-gray-600">
          Select vehicles from our collection to compare their specifications.
        </p>

        <Link
          to="/"
          className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Explore vehicles
        </Link>
      </main>
    );
  }

  const specifications = [
    { label: "Price", key: "price" },
    { label: "Year", key: "year" },
    { label: "Condition", key: "condition" },
    { label: "Body type", key: "bodyType" },
    { label: "Mileage", key: "mileage" },
    { label: "Transmission", key: "transmission" },
    { label: "Fuel type", key: "fuelType" },
    { label: "Engine", key: "engine" },
    { label: "Horsepower", key: "horsepower" },
    { label: "Drivetrain", key: "drivetrain" },
    { label: "Fuel economy", key: "fuelEconomy" },
    { label: "Seats", key: "seats" },
  ] as const;

  function getValue(
    key: (typeof specifications)[number]["key"],
    value: string | number,
  ) {
    if (key === "price") {
      return `₦${Number(value).toLocaleString("en-NG")}`;
    }

    if (key === "mileage") {
      return `${Number(value).toLocaleString()} km`;
    }

    if (key === "horsepower") {
      return `${value} HP`;
    }

    return String(value);
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          ← Back to vehicles
        </Link>

        <div className="mb-10 mt-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Make an informed decision
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
            Compare vehicles
          </h1>

          <p className="mt-3 text-gray-600">
            Compare specifications side by side to find the right vehicle for
            you.
          </p>
        </div>

        {selectedVehicles.length < 2 && (
          <p className="mb-6 rounded-lg bg-blue-50 p-4 text-sm text-blue-700">
            Add another vehicle to make a meaningful comparison.
          </p>
        )}

        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full min-w-[650px] border-collapse text-left">
            <thead>
              <tr>
                <th className="w-40 border-b border-gray-200 p-5 text-sm font-semibold text-gray-500">
                  Specifications
                </th>

                {selectedVehicles.map((vehicle) => (
                  <th
                    key={vehicle.id}
                    className="min-w-52 border-b border-gray-200 p-5 align-top"
                  >
                    <img
                      src={vehicle.image}
                      alt={vehicle.imageAlt}
                      className="mb-4 h-36 w-full rounded-xl object-cover"
                    />

                    <p className="text-sm text-gray-500">
                      {vehicle.year} · {vehicle.make}
                    </p>

                    <h2 className="mt-1 text-lg font-bold text-gray-900">
                      {vehicle.model} {vehicle.variant}
                    </h2>

                    <button
                      type="button"
                      onClick={() => removeVehicle(vehicle.id)}
                      className="mt-3 text-sm font-medium text-red-600 hover:text-red-800"
                    >
                      Remove vehicle
                    </button>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {specifications.map((specification) => (
                <tr
                  key={specification.key}
                  className="border-b border-gray-100"
                >
                  <td className="p-5 text-sm font-semibold text-gray-600">
                    {specification.label}
                  </td>

                  {selectedVehicles.map((vehicle) => (
                    <td
                      key={vehicle.id}
                      className="p-5 text-sm font-medium text-gray-900"
                    >
                      {getValue(specification.key, vehicle[specification.key])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Link
          to="/"
          className="mt-8 inline-flex rounded-lg bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-700"
        >
          Add more vehicles
        </Link>
      </div>
    </main>
  );
}
