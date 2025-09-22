'use client';

export default function BiodiversityPage() {
  const speciesGroups = [
    { id: 1, name: "Fish", description: "List of marine fish species", status: "Coming Soon" },
    { id: 2, name: "Crustaceans", description: "Shrimps, crabs, lobsters", status: "Coming Soon" },
    { id: 3, name: "Mollusks", description: "Octopus, squid, clams, and others", status: "Coming Soon" },
    { id: 4, name: "Corals & Others", description: "Coral reefs and other marine invertebrates", status: "Coming Soon" }
  ];

  return (
    <div className="space-y-10 max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      <header>
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-lg tracking-tight animate-fade-in">
          Biodiversity
        </h1>
        <p className="mt-2 text-cyan-200 text-lg bg-gradient-to-r from-cyan-900/40 to-indigo-900/40 px-4 py-2 rounded-lg shadow">
          Placeholder page for species lists, filtering, and detailed info.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {speciesGroups.map((group) => (
          <div
            key={group.id}
            className="bg-gradient-to-br from-indigo-900 via-gray-900 to-cyan-900/80 rounded-2xl p-6 shadow-2xl border border-indigo-900/30 backdrop-blur-md transition-transform duration-300 hover:scale-105 animate-fade-in"
          >
            <h2 className="text-xl font-bold text-indigo-200 mb-2 drop-shadow">{group.name}</h2>
            <p className="text-base text-cyan-100">{group.description}</p>
            <span className="mt-3 inline-block px-2 py-1 text-xs font-medium bg-gradient-to-r from-indigo-700/40 to-cyan-700/40 text-indigo-100 rounded">
              {group.status}
            </span>
            <div className="mt-4">
              <button
                className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold rounded-lg shadow disabled:opacity-50"
                disabled
              >
                Explore
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
