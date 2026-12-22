import Link from "next/link";

export default function Register() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-10">
      <div className="absolute -left-20 -top-20 h-72 w-72 animate-pulse rounded-full bg-indigo-300 opacity-40 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 h-80 w-80 animate-pulse rounded-full bg-sky-300 opacity-40 blur-3xl" />

      <section className="animate-fade-up relative w-full max-w-md rounded-2xl border bg-white/80 p-8 shadow-xl backdrop-blur sm:p-10">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-700 text-xl font-bold text-white">
            U
          </div>
          <h2 className="text-2xl font-bold">Put your information</h2>
        </div>

        <form className="flex flex-col gap-6">
          <div className="relative">
            <label htmlFor="name" className="absolute -top-2.5 left-3 bg-white px-1 text-sm text-indigo-700">
              Full name
            </label>
            <input
              id="name"
              type="text"
              className="w-full rounded-md border border-gray-400 px-3 py-2.5 outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          <div className="relative">
            <label htmlFor="email" className="absolute -top-2.5 left-3 bg-white px-1 text-sm text-indigo-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="w-full rounded-md border border-gray-400 px-3 py-2.5 outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          <div className="relative">
            <label htmlFor="password" className="absolute -top-2.5 left-3 bg-white px-1 text-sm text-indigo-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="w-full rounded-md border border-gray-400 px-3 py-2.5 outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          <div className="relative">
            <label htmlFor="speciality" className="absolute -top-2.5 left-3 bg-white px-1 text-sm text-indigo-700">
              Speciality
            </label>
            <input
              id="speciality"
              type="text"
              className="w-full rounded-md border border-gray-400 px-3 py-2.5 outline-none focus:border-indigo-700 focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          <button className="rounded-lg bg-indigo-700 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-indigo-800 hover:shadow-lg">
            Register
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          You have an account?{" "}
          <Link href="/login" className="font-semibold text-indigo-700 hover:underline">
            Login
          </Link>
        </p>
      </section>
    </main>
  );
}