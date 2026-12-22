import { Link } from "react-router-dom";
import type { Vehicle } from "../types/vehicle";
import { useCompare } from "../context/CompareContext";

interface VehicleCardProps {
  vehicle: Vehicle;
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const { addVehicle, removeVehicle, isSelected, selectedVehicles } =
    useCompare();

  const selected = isSelected(vehicle.id);
  const comparisonFull = selectedVehicles.length >= 3;

  function handleCompare() {
    if (selected) {
      removeVehicle(vehicle.id);
    } else {
      addVehicle(vehicle);
    }
  }

  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow hover:shadow-lg">
      <div className="relative h-56 overflow-hidden bg-gray-100">
        <img
          src={vehicle.image}
          alt={vehicle.imageAlt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-800">
          {vehicle.condition}
        </span>
      </div>

      <div className="space-y-4 p-5">
        <div>
          <p className="text-sm text-gray-500">
            {vehicle.year} · {vehicle.make}
          </p>

          <h3 className="mt-1 text-xl font-semibold text-gray-900">
            {vehicle.model} {vehicle.variant}
          </h3>

          <p className="mt-2 text-xl font-bold text-gray-900">
            ₦{vehicle.price.toLocaleString("en-NG")}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-4 text-sm text-gray-600">
          <span>{vehicle.mileage.toLocaleString()} km</span>
          <span>{vehicle.transmission}</span>
          <span>{vehicle.fuelType}</span>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <span className="text-sm text-gray-500">{vehicle.bodyType}</span>

          <Link
            to={`/vehicles/${vehicle.slug}`}
            className="text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800"
          >
            View details →
          </Link>
        </div>

        <button
          type="button"
          onClick={handleCompare}
          disabled={!selected && comparisonFull}
          className={`w-full rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
            selected
              ? "bg-blue-100 text-blue-700 hover:bg-blue-200"
              : comparisonFull
                ? "cursor-not-allowed bg-gray-100 text-gray-400"
                : "bg-gray-900 text-white hover:bg-gray-700"
          }`}
        >
          {selected
            ? "Remove from comparison"
            : comparisonFull
              ? "Comparison full (3/3)"
              : "Add to compare"}
        </button>
      </div>
    </article>
  );
}
