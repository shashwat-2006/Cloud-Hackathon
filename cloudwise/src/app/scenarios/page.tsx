"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Scenario = {
  id: string;
  savedAt: string;
  name: string;
  users: number;
  template: string;
  storage: number;
  dataOut: number;
  traffic: number[];
  osControl: boolean;
  campusData: boolean;
};

export default function ScenariosPage() {
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [message, setMessage] = useState("");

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

  function saveCurrentWorkload() {
    const current = localStorage.getItem("cloudwise_workload");

    if (!current) {
      setMessage("Please save a workload from Workload Analyzer first.");
      return;
    }

    try {
      const workload = JSON.parse(current);

      const newScenario: Scenario = {
        ...workload,
        id: crypto.randomUUID(),
        savedAt: new Date().toLocaleString(),
      };

      const updated = [...scenarios, newScenario];

      localStorage.setItem("cloudwise_scenarios", JSON.stringify(updated));
      setScenarios(updated);
      setMessage("Workload saved successfully!");
    } catch {
      setMessage("Unable to save workload. Please check your workload data.");
    }
  }

  function deleteScenario(id: string) {
    const updated = scenarios.filter((item) => item.id !== id);

    localStorage.setItem("cloudwise_scenarios", JSON.stringify(updated));
    setScenarios(updated);
    setMessage("Scenario deleted.");
  }

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white md:p-10">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm text-cyan-400 hover:underline">
          ← Back to Dashboard
        </Link>

        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold">Saved Scenarios</h1>
            <p className="mt-2 text-slate-400">
              Save and manage your cloud workload scenarios.
            </p>
          </div>

          <button
            onClick={saveCurrentWorkload}
            className="rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-400"
          >
            + Save Current Workload
          </button>
        </div>

        {message && (
          <p className="mt-5 rounded-lg bg-slate-800 p-3 text-sm text-cyan-300">
            {message}
          </p>
        )}

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {scenarios.map((scenario) => (
            <div
              key={scenario.id}
              className="rounded-2xl border border-slate-700 bg-slate-900 p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold">
                    {scenario.name || "Unnamed Workload"}
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">
                    {scenario.template || "Custom"}
                  </p>
                </div>

                <span className="rounded-lg bg-cyan-950 px-3 py-1 text-xs text-cyan-300">
                  Saved
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-slate-400">Users</p>
                  <p className="mt-1 font-semibold">{scenario.users}</p>
                </div>

                <div>
                  <p className="text-slate-400">Storage</p>
                  <p className="mt-1 font-semibold">{scenario.storage} GB</p>
                </div>

                <div>
                  <p className="text-slate-400">Data Transfer</p>
                  <p className="mt-1 font-semibold">{scenario.dataOut} GB</p>
                </div>

                <div>
                  <p className="text-slate-400">Saved At</p>
                  <p className="mt-1 text-xs font-semibold">
                    {scenario.savedAt}
                  </p>
                </div>
              </div>

              <button
                onClick={() => deleteScenario(scenario.id)}
                className="mt-6 rounded-lg border border-red-500/40 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10"
              >
                Delete Scenario
              </button>
            </div>
          ))}
        </div>

        {scenarios.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-700 p-10 text-center">
            <p className="text-lg font-semibold">No saved scenarios yet</p>
            <p className="mt-2 text-sm text-slate-400">
              Save your current workload to see it here.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}