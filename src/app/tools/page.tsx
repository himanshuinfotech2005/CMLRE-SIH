'use client';

export default function ToolsPage() {
  const aiTools = [
    { id: 1, name: "Otolith Age Predictor", description: "Predict fish age from otolith images", status: "Coming Soon" },
    { id: 2, name: "eDNA Classifier", description: "Classify species from eDNA samples", status: "Coming Soon" },
    { id: 3, name: "Ocean Health Analyzer", description: "Analyze oceanographic data trends", status: "Coming Soon" },
    { id: 4, name: "Biodiversity Tracker", description: "Monitor species diversity in regions", status: "Coming Soon" }
  ];

  return (
    <div className="space-y-10 max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      <header>
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-lg tracking-tight animate-fade-in">
          AI Tools
        </h1>
        <p className="mt-2 text-cyan-200 text-lg bg-gradient-to-r from-cyan-900/40 to-indigo-900/40 px-4 py-2 rounded-lg shadow">
          Placeholder page for AI tools — future AI integrations will appear here.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {aiTools.map((tool) => (
          <div
            key={tool.id}
            className="bg-gradient-to-br from-indigo-900 via-gray-900 to-cyan-900/80 rounded-2xl p-6 shadow-2xl border border-cyan-900/30 backdrop-blur-md transition-transform duration-300 hover:scale-105 animate-fade-in"
          >
            <h2 className="text-xl font-bold text-cyan-200 mb-2 drop-shadow">{tool.name}</h2>
            <p className="text-base text-indigo-100">{tool.description}</p>
            <span className="mt-3 inline-block px-2 py-1 text-xs font-medium bg-gradient-to-r from-cyan-700/40 to-indigo-700/40 text-cyan-100 rounded">
              {tool.status}
            </span>
            <div className="mt-4">
              <button
                className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold rounded-lg shadow disabled:opacity-50"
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
