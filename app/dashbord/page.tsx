"use client";
import { useState } from "react";

export default function Dash() {
  const info = { name: "ibrahim", email: "yhfhfbu", speciality: "it" };

  const repositories = [
    { id: 1, title: "Algorithms and DS", speciality: "IT", desc: "This project I created...", author: "Ibrahim", user_id: "45458" },
    { id: 2, title: "Algorithms and DS", speciality: "IT", desc: "This project I created...", author: "Ibrahim", user_id: "45458" },
    { id: 3, title: "Algorithms and DS", speciality: "IT", desc: "This project I created...", author: "Ibrahim", user_id: "45458" },
  ];

  const public_repositories = [
    { id: 558, title: "Electricity generale", speciality: "ST", desc: "This project I created...", author: "Emma", user_id: "458742" },
    { id: 28, title: "SM", speciality: "IT", desc: "This project I created...", author: "Hhmaed", user_id: "4588745" },
    { id: 31, title: "Anatomy", speciality: "Medicine", desc: "This project I created...", author: "Mark", user_id: "458778" },
  ];

  const [isopen, setisopen] = useState(false);

  const Card = ({ repo }: { repo: (typeof repositories)[number] }) => (
    <div className="w-64 rounded-lg border bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-md">
      <h3 className="font-bold text-indigo-700">{repo.title}</h3>
      <p className="text-sm text-gray-500">
        {repo.author} · {repo.speciality}
      </p>
      <p className="mt-2 text-sm">{repo.desc}</p>
    </div>
  );

  return (
    <div>
      <header className="fixed left-0 right-0 top-0 z-50 flex h-20 items-center gap-4 border-b bg-white px-6">
        <button
          onClick={() => setisopen(!isopen)}
          className="rounded-md p-2 text-2xl text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label="Toggle sidebar"
        >
          ☰
        </button>
        <h2 className="text-3xl font-bold text-indigo-700">UniShare</h2>
      </header>

      <main className="flex min-h-screen pt-5">
        {isopen && (
          <div
            className="fixed inset-0 top-20 z-30 bg-black/40 md:hidden"
            onClick={() => setisopen(false)}
          />
        )}

        <aside
          className={`fixed bottom-0 left-0 top-20 z-40 flex w-64 shrink-0 flex-col gap-2 border-r bg-white p-4 transition-transform duration-300 ${
            isopen ? "translate-x-0" : "-translate-x-full"
          } md:translate-x-0 fixed`}
        >
          <button className="mb-2 rounded-lg bg-indigo-700 py-2.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-indigo-800 hover:shadow-lg">
            + New repo
          </button>

          <a className="rounded-md bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700">
            My repositories
          </a>
          <a className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
            Explore
          </a>
          <a className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
            Settings
          </a>
        </aside >

        <section className="flex-1 min-w-0 overflow-y-auto bg-slate-50 p-8 md:ml-64">
          <div>
            <h1 className="text-2xl font-bold">Hello {info.name} 👋</h1>
            <p className="mt-1 text-sm text-slate-500">
              Your repositories will appear here.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 py-6">
            {repositories.map((repo) => (
              <Card key={repo.id} repo={repo} />
            ))}
          </div>

          <div>
            <h2 className="text-lg font-semibold">Discover public repositories</h2>
            <div className="flex flex-wrap gap-6 py-4">
              {public_repositories.map((repo) => (
                <Card key={repo.id} repo={repo} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}