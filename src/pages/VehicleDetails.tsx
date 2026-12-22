import { useParams, Link } from "react-router-dom";
import { vehicles } from "../data/vehicles";

export default function VehicleDetails() {
  const { slug } = useParams();

  const vehicle = vehicles.find((item) => item.slug === slug);

  if (!vehicle) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Vehicle not found</h1>
        <Link to="/" className="text-blue-600 hover:underline">
          Back to vehicles
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          ← Back to vehicles
        </Link>

        <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm">
          <img
            src={vehicle.image}
            alt={vehicle.imageAlt}
            className="h-72 w-full object-cover md:h-96"
          />

          <div className="space-y-6 p-6 md:p-10">
            <div>
              <p className="text-sm text-gray-500">
                {vehicle.year} · {vehicle.make}
              </p>

              <h1 className="mt-2 text-3xl font-bold text-gray-900">
                {vehicle.model} {vehicle.variant}
              </h1>

              <p className="mt-3 text-2xl font-bold text-blue-600">
                ₦{vehicle.price.toLocaleString("en-NG")}
              </p>
            </div>

            <p className="leading-7 text-gray-600">{vehicle.description}</p>

            <div className="grid grid-cols-2 gap-5 border-y border-gray-100 py-6 md:grid-cols-3">
              <Detail label="Condition" value={vehicle.condition} />
              <Detail
                label="Mileage"
                value={`${vehicle.mileage.toLocaleString()} km`}
              />
              <Detail label="Body type" value={vehicle.bodyType} />
              <Detail label="Transmission" value={vehicle.transmission} />
              <Detail label="Fuel type" value={vehicle.fuelType} />
              <Detail label="Engine" value={vehicle.engine} />
              <Detail label="Horsepower" value={`${vehicle.horsepower} HP`} />
              <Detail label="Drivetrain" value={vehicle.drivetrain} />
              <Detail label="Seats" value={String(vehicle.seats)} />
            </div>

            <div>
              <h2 className="mb-4 text-xl font-semibold text-gray-900">
                Features
              </h2>

              <div className="flex flex-wrap gap-3">
                {vehicle.features.map((feature) => (
                  <span
                    key={feature}
                    className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

interface DetailProps {
  label: string;
  value: string;
}

function Detail({ label, value }: DetailProps) {
  return (
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-1 font-medium text-gray-900">{value}</p>
    </div>
  );
}
