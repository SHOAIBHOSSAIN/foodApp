import { useState } from "react";
import { Link } from "react-router-dom";

const SignIn = () => {
  const [notice, setNotice] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setNotice(
      "Sign-in is ready to connect, but this site does not have an account service yet.",
    );
  };

  return (
    <main className="flex min-h-[65vh] items-center justify-center px-4 pb-12 pt-24">
      <section className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-12 shadow-lg">
        <p className="mt-3 mb-2 px-3 text-sm font-semibold uppercase tracking-[0.2em] text-red-500">
          Welcome back
        </p>
        <h1 className="px-3 text-3xl font-bold text-gray-900">Sign in</h1>
        <p className="mt-2 px-3 text-sm text-gray-500">
          Enter your account details to continue.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5 px-3">
          <label className="block text-sm font-medium text-gray-700">
            Email address
            <input
              required
              type="email"
              name="email"
              autoComplete="email"
              className="mt-1.5 w-full rounded-lg border border-gray-300 p-3 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
            />
          </label>
          <label className="block text-sm font-medium text-gray-700">
            Password
            <input
              required
              type="password"
              name="password"
              autoComplete="current-password"
              className="mt-1.5 w-full rounded-lg border border-gray-300 p-3 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-lg bg-red-500 p-3 font-semibold text-white transition hover:bg-red-600"
          >
            Sign in
          </button>
        </form>

        {notice && (
          <p
            role="status"
            className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800"
          >
            {notice}
          </p>
        )}
        <p className="mt-6 mb-3 px-3 text-center text-sm text-gray-500">
          Want to order first?{" "}
          <Link
            to="/menu"
            className="font-semibold text-red-500 hover:text-red-600"
          >
            Browse the menu
          </Link>
        </p>
      </section>
    </main>
  );
};

export default SignIn;
