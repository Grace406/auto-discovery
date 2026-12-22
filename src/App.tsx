import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { vehicles } from "./data/vehicles";
import VehicleCard from "./components/VehicleCard";
import VehicleDetails from "./pages/VehicleDetails";
import ComparePage from "./pages/ComparePage";
import CompareBar from "./components/CompareBar";
import Footer from "./components/Footer";

function VehicleListing() {
  const [search, setSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedBodyType, setSelectedBodyType] = useState("All");
  const [maxPrice, setMaxPrice] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  const brands = ["All", ...new Set(vehicles.map((vehicle) => vehicle.make))];
  const bodyTypes = [
    "All",
    ...new Set(vehicles.map((vehicle) => vehicle.bodyType)),
  ];

  const filteredVehicles = vehicles
    .filter((vehicle) => {
      const matchesSearch =
        `${vehicle.make} ${vehicle.model} ${vehicle.variant}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesBrand =
        selectedBrand === "All" || vehicle.make === selectedBrand;

      const matchesBodyType =
        selectedBodyType === "All" || vehicle.bodyType === selectedBodyType;

      const matchesPrice =
        maxPrice === "All" || vehicle.price <= Number(maxPrice);

      return matchesSearch && matchesBrand && matchesBodyType && matchesPrice;
    })
    .sort((a, b) => {
      if (sortOrder === "low-to-high") return a.price - b.price;
      if (sortOrder === "high-to-low") return b.price - a.price;
      if (sortOrder === "newest") return b.year - a.year;
      return 0;
    });

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-50 border-b border-white/20 bg-white/30 shadow-lg backdrop-blur-[40px] backdrop-saturate-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link to="/" className="text-2xl font-bold text-gray-900">
            AutoDiscover
          </Link>

          <nav className="flex gap-4 text-sm font-medium text-gray-600 sm:gap-6">
            <Link to="/" className="hover:text-blue-600">
              Explore
            </Link>
            <Link to="/compare" className="hover:text-blue-600">
              Compare
            </Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-40 pt-12">
        <div className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
            Find your next vehicle
          </p>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Discover vehicles that move you.
          </h2>
          <p className="mt-3 max-w-xl text-gray-600">
            Explore a range of vehicles and find the right match for your needs.
          </p>
        </div>

        <div className="mb-8 grid gap-4 rounded-2xl border border-gray-200 bg-white p-5 md:grid-cols-2 lg:grid-cols-4">
          <input
            type="search"
            placeholder="Search vehicles..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
          />

          <select
            value={selectedBrand}
            onChange={(event) => setSelectedBrand(event.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand === "All" ? "All brands" : brand}
              </option>
            ))}
          </select>

          <select
            value={selectedBodyType}
            onChange={(event) => setSelectedBodyType(event.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            {bodyTypes.map((bodyType) => (
              <option key={bodyType} value={bodyType}>
                {bodyType === "All" ? "All body types" : bodyType}
              </option>
            ))}
          </select>

          <select
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">Any price</option>
            <option value="30000000">Under ₦30 million</option>
            <option value="40000000">Under ₦40 million</option>
            <option value="60000000">Under ₦60 million</option>
            <option value="100000000">Under ₦100 million</option>
          </select>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Available vehicles
            </h3>
            <p className="text-sm text-gray-500">
              {filteredVehicles.length} vehicles found
            </p>
          </div>

          <select
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm outline-none focus:border-blue-500"
          >
            <option value="default">Sort by: Default</option>
            <option value="low-to-high">Price: Low to high</option>
            <option value="high-to-low">Price: High to low</option>
            <option value="newest">Newest first</option>
          </select>
        </div>

        {filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-gray-200 bg-white py-16 text-center">
            <h3 className="text-lg font-semibold text-gray-900">
              No vehicles found
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Try adjusting your search or filters.
            </p>
          </div>
        )}
      </section>

      <Footer />
      <CompareBar />
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<VehicleListing />} />
      <Route path="/vehicles/:slug" element={<VehicleDetails />} />
      <Route path="/compare" element={<ComparePage />} />
    </Routes>
  );
}

export default App;
