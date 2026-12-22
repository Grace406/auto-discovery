import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-950 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Link to="/" className="text-2xl font-bold text-white">
            AutoDiscover
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
            Discover, explore and compare vehicles to find the right match for
            your lifestyle and budget.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-white">Explore</h3>

          <div className="mt-4 flex flex-col gap-3 text-sm text-gray-400">
            <Link to="/" className="transition-colors hover:text-white">
              Browse vehicles
            </Link>

            <Link to="/compare" className="transition-colors hover:text-white">
              Compare vehicles
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-white">About</h3>

          <p className="mt-4 text-sm leading-7 text-gray-400">
            A vehicle discovery and comparison platform designed to make
            exploring your next vehicle easier.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AutoDiscover. All rights reserved.</p>
          <p>Built with care.</p>
        </div>
      </div>
    </footer>
  );
}
