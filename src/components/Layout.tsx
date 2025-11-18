import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      {/* Header */}
      <header className="bg-gray-950 text-white shadow-lg w-full border-b border-gray-800">
        <nav className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo/Brand */}
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl">🥃</span>
              <h1 className="text-xl sm:text-2xl font-bold">Whiskey Reviews</h1>
            </Link>

            {/* Navigation Links */}
            <div className="flex items-center space-x-4 sm:space-x-6">
              <Link
                to="/"
                className="text-gray-300 hover:text-white transition-colors font-medium"
              >
                Browse
              </Link>
              <Link
                to="/about"
                className="text-gray-300 hover:text-white transition-colors font-medium hidden sm:inline"
              >
                About
              </Link>
              <button className="bg-amber-600 hover:bg-amber-500 px-4 py-2 rounded-lg transition-colors font-medium text-white">
                Sign In
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 mt-auto border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <p className="text-sm">© 2025 Whiskey Reviews</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
