"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Scenario = {
  id: string;
  name: string;
  template?: string;
  users: number;
  storage: number;
  dataOut: number;
  traffic?: number[];
  savedAt?: string;
};

export default function ComparePage() {
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("cloudwise_scenarios");

    if (saved) {
      try {
        setScenarios(JSON.parse(saved));
      } catch {
        setScenarios([]);
      }
    }
  }, []);

  const scenarioA = scenarios.find((item) => item.id === first);
  const scenarioB = scenarios.find((item) => item.id === second);

  const comparison = [
    { label: "Workload Name", key: "name" },
    { label: "Template", key: "template" },
    { label: "Users", key: "users" },
    { label: "Storage (GB)", key: "storage" },
    { label: "Data Transfer (GB)", key: "dataOut" },
  ] as const;

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white md:p-10">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm text-cyan-400 hover:underline">
          ← Back to Dashboard
        </Link>

        <h1 className="mt-8 text-3xl font-bold">Compare Scenarios</h1>
        <p className="mt-2 text-slate-400">
          Compare two saved workloads side by side.
        </p>

        {scenarios.length < 2 ? (
          <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-900 p-8">
            <h2 className="text-xl font-semibold">Not enough scenarios</h2>
            <p className="mt-2 text-slate-400">
              Save at least two workloads before comparing them.
            </p>
            <Link
              href="/scenarios"
              className="mt-5 inline-block rounded-lg bg-cyan-500 px-5 py-3 font-semibold text-slate-950"
            >
              Go to Saved Scenarios
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-slate-400">
                  Select Scenario 1
                </label>
                <select
                  value={first}
                  onChange={(e) => setFirst(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-white"
                >
                  <option value="">Choose scenario</option>
                  {scenarios.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-400">
                  Select Scenario 2
                </label>
                <select
                  value={second}
                  onChange={(e) => setSecond(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-white"
                >
                  <option value="">Choose scenario</option>
                  {scenarios.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {scenarioA && scenarioB && first === second && (
              <p className="mt-5 text-amber-400">
                Please select two different scenarios.
              </p>
            )}

            {scenarioA && scenarioB && first !== second && (
              <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-700 bg-slate-900">
                <table className="w-full min-w-[500px] text-left">
                  <thead className="bg-slate-800">
                    <tr>
                      <th className="p-4">Metric</th>
                      <th className="p-4 text-cyan-300">
                        {scenarioA.name}
                      </th>
                      <th className="p-4 text-purple-300">
                        {scenarioB.name}
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {comparison.map((row) => (
                      <tr key={row.key} className="border-t border-slate-700">
                        <td className="p-4 text-slate-400">{row.label}</td>
                        <td className="p-4 font-semibold">
                          {scenarioA[row.key] ?? "N/A"}
                        </td>
                        <td className="p-4 font-semibold">
                          {scenarioB[row.key] ?? "N/A"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}