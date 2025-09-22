'use client';

export default function OceanographyPage() {
  const oceanTools = [
    { id: 1, name: "Temperature Trends", description: "View monthly temperature variations", status: "Coming Soon" },
    { id: 2, name: "Salinity Maps", description: "Visualize ocean salinity levels across regions", status: "Coming Soon" },
    { id: 3, name: "Chlorophyll Analysis", description: "Analyze chlorophyll concentration in waters", status: "Coming Soon" },
    { id: 4, name: "Ocean Health Index", description: "Track overall health of ocean zones", status: "Coming Soon" },
  ];

  return (
    <div className="space-y-10 max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      <header>
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-lg tracking-tight animate-fade-in">
          Oceanography
        </h1>
        <p className="mt-2 text-cyan-200 text-lg bg-gradient-to-r from-cyan-900/40 to-indigo-900/40 px-4 py-2 rounded-lg shadow">
          Placeholder page for oceanography tools and visualizations.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {oceanTools.map((tool) => (
          <div
            key={tool.id}
            className="bg-gradient-to-br from-gray-900 via-gray-800 to-indigo-900/80 rounded-2xl p-6 shadow-2xl border border-cyan-900/30 backdrop-blur-md transition-transform duration-300 hover:scale-105 animate-fade-in"
          >
            <h2 className="text-xl font-bold text-cyan-200 mb-2 drop-shadow">{tool.name}</h2>
            <p className="text-base text-indigo-100">{tool.description}</p>
            <span className="mt-3 inline-block px-2 py-1 text-xs font-medium bg-gradient-to-r from-cyan-700/40 to-indigo-700/40 text-cyan-100 rounded">
              {tool.status}
            </span>
            <div className="mt-4">
              <button
                className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-bold rounded-lg shadow disabled:opacity-50"
                disabled
              >
                Launch
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
