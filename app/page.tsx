export default function Home() {
  const repositories = [
    { id: 1, title: "Algorithms and DS", speciality: "IT", desc: "This project I created...", author: "Ibrahim", user_id: "45458" },
    { id: 2, title: "Algorithms and DS", speciality: "IT", desc: "This project I created...", author: "Ibrahim", user_id: "45458" },
    { id: 3, title: "Algorithms and DS", speciality: "IT", desc: "This project I created...", author: "Ibrahim", user_id: "45458" },
    
  ];

  return (
    <main>
      <div className="flex flex-col items-center gap-2 py-6">
        <h1 className="text-5xl font-bold animate-fade-up">
          Welcome to your educational
        </h1>
        <h1 className="text-5xl font-bold text-indigo-700 animate-fade-up delay-1">
          zone
        </h1>
      </div>

      <section className="mx-auto w-3/5 rounded-md border p-6">
        <h2 className="mb-4 text-xl font-semibold">Discover public repositories</h2>

        <div className="grid gap-4 lg:grid-cols-2 sm:grid-cols-3">
          {repositories.map((repo) => (
            <div key={repo.id} className="rounded-lg border p-4 hover:shadow-md">
              <h3 className="font-bold text-indigo-700">{repo.title}</h3>
              <p className="text-sm text-gray-500">
                {repo.author} · {repo.speciality}
              </p>
              <p className="mt-2 text-sm">{repo.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}