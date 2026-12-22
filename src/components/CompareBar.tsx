import { Link } from "react-router-dom";
import { useCompare } from "../context/CompareContext";

export default function CompareBar() {
  const { selectedVehicles, removeVehicle } = useCompare();

  if (selectedVehicles.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 z-50 w-full border-t border-gray-200 bg-white/90 shadow-2xl backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-900">
            Compare vehicles ({selectedVehicles.length}/3)
          </p>

          <div className="mt-3 flex flex-wrap gap-3">
            {selectedVehicles.map((vehicle) => (
              <div
                key={vehicle.id}
                className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2"
              >
                <span className="text-sm font-medium text-gray-800">
                  {vehicle.make} {vehicle.model}
                </span>

                <button
                  type="button"
                  onClick={() => removeVehicle(vehicle.id)}
                  aria-label={`Remove ${vehicle.make} ${vehicle.model}`}
                  className="text-gray-500 hover:text-red-600"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              selectedVehicles.forEach((vehicle) => removeVehicle(vehicle.id))
            }
            className="text-sm font-medium text-gray-500 hover:text-gray-900"
          >
            Clear all
          </button>

          <Link
            to="/compare"
            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Compare now
          </Link>
        </div>
      </div>
    </div>
  );
}
