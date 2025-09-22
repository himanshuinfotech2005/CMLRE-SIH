'use client';

import biodiversityData from '@/data/biodiversityData.json';
import eDnaData from '@/data/eDnaResult.json';
import oceanData from '@/data/oceanographicData.json';
import otolithData from '@/data/otolithAnalysis.json';

import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function Home() {
  return (
    <div className="space-y-10 max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      <header className="flex flex-col md:flex-row items-center justify-between gap-4">
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-lg tracking-tight animate-fade-in">
          CMLRE — Prototype Dashboard
        </h1>
        <p className="text-base font-medium text-cyan-200 bg-gradient-to-r from-cyan-900/40 to-indigo-900/40 px-4 py-2 rounded-lg shadow animate-fade-in">
          Static data mocks • UI prototype
        </p>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-gradient-to-br from-gray-900 via-gray-800 to-indigo-900/80 rounded-2xl p-8 shadow-2xl border border-cyan-900/30 backdrop-blur-md transition-transform duration-300 hover:scale-[1.02] animate-fade-in">
          <h2 className="text-2xl font-bold text-cyan-300 mb-4 drop-shadow">Oceanographic Trends (Temperature)</h2>
          <div style={{ width: '100%', height: 320 }}>
            <ResponsiveContainer>
              <LineChart data={oceanData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="temperature" stroke="#38bdf8" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="salinity" stroke="#818cf8" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-900 via-gray-900 to-cyan-900/80 rounded-2xl p-8 shadow-2xl border border-indigo-900/30 backdrop-blur-md transition-transform duration-300 hover:scale-[1.02] animate-fade-in">
          <h2 className="text-2xl font-bold text-indigo-300 mb-4 drop-shadow">eDNA Snapshot</h2>
          <p className="text-base text-cyan-200">Sample: <strong>{eDnaData.sampleId}</strong></p>
          <p className="text-base text-cyan-200">Sequences found: <strong>{eDnaData.sequencesFound}</strong></p>
          <ul className="mt-4 space-y-2">
            {eDnaData.speciesDetected.map((s: any) => (
              <li key={s.scientificName} className="text-base text-indigo-100">
                <span className="font-semibold">{s.commonName}</span> (<em>{s.scientificName}</em>) — 
                <span className="ml-1 text-cyan-300">confidence: {Math.round(s.confidence * 100)}%</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-cyan-900/80 rounded-2xl p-8 shadow-2xl border border-cyan-900/30 backdrop-blur-md animate-fade-in">
        <h2 className="text-2xl font-bold text-cyan-300 mb-4 drop-shadow">Biodiversity Table</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left divide-y divide-cyan-900/40">
            <thead>
              <tr>
                <th className="px-4 py-2 text-base text-cyan-300">ID</th>
                <th className="px-4 py-2 text-base text-cyan-300">Scientific Name</th>
                <th className="px-4 py-2 text-base text-cyan-300">Common Name</th>
                <th className="px-4 py-2 text-base text-cyan-300">Family</th>
                <th className="px-4 py-2 text-base text-cyan-300">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-indigo-900/30">
              {biodiversityData.map((b: any) => (
                <tr key={b.id} className="hover:bg-indigo-900/20 transition">
                  <td className="px-4 py-3 text-base text-gray-100">{b.id}</td>
                  <td className="px-4 py-3 text-base text-cyan-200"><em>{b.scientificName}</em></td>
                  <td className="px-4 py-3 text-base text-gray-100">{b.commonName}</td>
                  <td className="px-4 py-3 text-base text-gray-100">{b.family}</td>
                  <td className="px-4 py-3 text-base text-indigo-300">{b.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-gray-900 via-indigo-900 to-cyan-900/80 rounded-2xl p-8 shadow-2xl border border-indigo-900/30 backdrop-blur-md transition-transform duration-300 hover:scale-[1.02] animate-fade-in">
          <h3 className="text-xl font-bold text-indigo-300 mb-2 drop-shadow">Otolith Analysis</h3>
          <p className="text-base text-cyan-200">Image ID: {otolithData.imageId}</p>
          <ul className="mt-4 text-base space-y-1 text-indigo-100">
            <li>Area: <span className="text-cyan-300">{otolithData.analysis.area}</span></li>
            <li>Perimeter: <span className="text-cyan-300">{otolithData.analysis.perimeter}</span></li>
            <li>Circularity: <span className="text-cyan-300">{otolithData.analysis.circularity}</span></li>
            <li>Aspect Ratio: <span className="text-cyan-300">{otolithData.analysis.aspectRatio}</span></li>
            <li>Predicted Age: <span className="text-indigo-300">{otolithData.predictedAge}</span></li>
          </ul>
        </div>

        <div className="bg-gradient-to-br from-indigo-900 via-gray-900 to-cyan-900/80 rounded-2xl p-8 shadow-2xl border border-cyan-900/30 backdrop-blur-md transition-transform duration-300 hover:scale-[1.02] animate-fade-in">
          <h3 className="text-xl font-bold text-cyan-300 mb-2 drop-shadow">Quick Actions</h3>
          <p className="text-base text-gray-300 mb-4">Preview AI tools and quick filters</p>
          <div className="flex gap-4">
            <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-bold rounded-lg shadow hover:scale-105 hover:from-cyan-400 hover:to-indigo-400 transition-all duration-200">
              Run Otolith Model
            </button>
            <button className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold rounded-lg shadow hover:scale-105 hover:from-indigo-400 hover:to-cyan-400 transition-all duration-200">
              Run eDNA Classifier
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

