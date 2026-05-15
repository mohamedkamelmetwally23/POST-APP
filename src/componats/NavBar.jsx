import { Link } from "react-router-dom";
export default function Navbar({ user, setUser }) {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm ring-1 ring-gray-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-xl font-bold text-blue-600">
          Posts App
        </Link>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                Hi {user.name || user.userName}
              </span>
              <button
                onClick={() => {
                  localStorage.removeItem("user");
                  setUser(null);
                }}
                className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-700"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/auth"
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Login / Register
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}