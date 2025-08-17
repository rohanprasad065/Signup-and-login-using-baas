import { Link } from "react-router-dom";

export default function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-200">
      <h1 className="text-5xl font-extrabold text-blue-900 mb-10 drop-shadow-lg">
        Welcome to MyApp
      </h1>
      <p className="text-gray-700 mb-6 text-center max-w-md">
        Please log in or sign up to access the dashboard and manage your account.
      </p>
      <div className="flex space-x-6">
        <Link
          to="/login"
          className="px-8 py-3 rounded-lg bg-blue-700 text-white font-semibold shadow-md hover:bg-blue-800 transition"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="px-8 py-3 rounded-lg bg-green-700 text-white font-semibold shadow-md hover:bg-green-800 transition"
        >
          Sign Up
        </Link>
      </div>
    </div>
  );
}
