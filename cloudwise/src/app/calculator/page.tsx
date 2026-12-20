"use client";

import { useEffect, useState } from "react";
import { calculateCloudCosts } from "@/lib/costCalculator";

interface Workload {
  name: string;
  users: number;
  storage: number;
  dataOut: number;
  traffic: number[];
}

interface CostItem {
  compute: number;
  storage: number;
  transfer: number;
  total: number;
}

const models = [
  {
    key: "onDemandIaaS",
    name: "On-Demand IaaS",
    description: "Pay as you use",
    color: "blue",
  },
  {
    key: "reservedIaaS",
    name: "Reserved IaaS",
    description: "40% compute discount",
    color: "emerald",
  },
  {
    key: "paas",
    name: "PaaS",
    description: "Managed platform",
    color: "violet",
  },
  {
    key: "saas",
    name: "SaaS",
    description: "Per-user pricing",
    color: "orange",
  },
  {
    key: "onPremise",
    name: "On-Premise",
    description: "Campus infrastructure",
    color: "slate",
  },
];

export default function CalculatorPage() {
  const [workload, setWorkload] = useState<Workload | null>(null);
  const [costs, setCosts] = useState<Record<string, CostItem> | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("cloudwise_workload");

    if (saved) {
      try {
        const data = JSON.parse(saved) as Workload;
        setWorkload(data);

        const result = calculateCloudCosts(data);

        setCosts(result.breakdown);
      } catch {
        setWorkload(null);
      }
    }
  }, []);

  const formatCurrency = (value: number) =>
    "₹" + value.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  if (!workload || !costs) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm">
          <div className="text-5xl">☁️</div>

          <h1 className="mt-5 text-2xl font-bold text-slate-900">
            No Workload Found
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            Please analyze your workload first to calculate cloud costs.
          </p>

          <a
            href="/workload"
            className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white"
          >
            Analyze Workload →
          </a>
        </div>
      </main>
    );
  }

  const sortedModels = models
    .map((model) => ({
      ...model,
      cost: costs[model.key],
    }))
    .sort((a, b) => a.cost.total - b.cost.total);

  const cheapest = sortedModels[0];

  const mostExpensive = sortedModels[sortedModels.length - 1];

  return (
    <main className="min-h-screen bg-[#f5f7fb] p-5 text-slate-800 md:p-10">

      {/* HEADER */}

      <header className="mb-8">
        <p className="text-xs font-bold tracking-widest text-blue-600">
          CLOUDWISE / COST ANALYSIS
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Cloud Cost Calculator
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Compare cloud infrastructure costs for your workload.
        </p>
      </header>

      {/* WORKLOAD INFORMATION */}

      <section className="mb-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

        <h2 className="text-lg font-bold">
          Workload Information
        </h2>

        <h3 className="mt-3 text-xl font-bold text-blue-700">
          {workload.name}
        </h3>

        <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Users</p>
            <p className="mt-2 text-xl font-bold">{workload.users}</p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Storage</p>
            <p className="mt-2 text-xl font-bold">{workload.storage} GB</p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Data Transfer</p>
            <p className="mt-2 text-xl font-bold">{workload.dataOut} GB</p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Peak Traffic</p>
            <p className="mt-2 text-xl font-bold">
              {Math.max(...workload.traffic)} req/s
            </p>
          </div>

        </div>
      </section>

      {/* LOWEST COST */}

      <section className="mb-8 grid gap-5 md:grid-cols-2">

        <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 p-6 text-white">

          <p className="text-sm text-emerald-100">
            Most Economical Option
          </p>

          <h2 className="mt-3 text-2xl font-bold">
            {cheapest.name}
          </h2>

          <p className="mt-3 text-3xl font-bold">
            {formatCurrency(cheapest.cost.total)}
          </p>

          <p className="mt-2 text-xs text-emerald-100">
            Estimated monthly cost
          </p>

        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">

          <p className="text-sm text-slate-500">
            Most Expensive Option
          </p>

          <h2 className="mt-3 text-2xl font-bold">
            {mostExpensive.name}
          </h2>

          <p className="mt-3 text-3xl font-bold text-slate-900">
            {formatCurrency(mostExpensive.cost.total)}
          </p>

          <p className="mt-2 text-xs text-slate-400">
            Estimated monthly cost
          </p>

        </div>

      </section>

      {/* COST COMPARISON */}

      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

        <h2 className="text-xl font-bold text-slate-900">
          Five-Way Cost Comparison
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Monthly estimated cost across different cloud models.
        </p>

        <div className="mt-7 space-y-6">

          {sortedModels.map((model, index) => {

            const percentage =
              mostExpensive.cost.total > 0
                ? (model.cost.total / mostExpensive.cost.total) * 100
                : 0;

            return (
              <div key={model.key}>

                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">

                  <div>
                    <h3 className="font-semibold text-slate-800">
                      {model.name}
                    </h3>

                    <p className="text-xs text-slate-400">
                      {model.description}
                    </p>
                  </div>

                  <div className="text-right">

                    <p className="font-bold text-slate-900">
                      {formatCurrency(model.cost.total)}
                    </p>

                    {index === 0 && (
                      <span className="text-xs font-semibold text-emerald-600">
                        Lowest Cost
                      </span>
                    )}

                  </div>

                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-100">

                  <div
                    style={{ width: `${percentage}%` }}
                    className="h-full rounded-full bg-blue-500 transition-all"
                  />

                </div>

              </div>
            );

          })}

        </div>

      </section>

      {/* COST BREAKDOWN */}

      <section className="mt-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

        <h2 className="text-xl font-bold">
          Detailed Cost Breakdown
        </h2>

        <div className="mt-6 overflow-x-auto">

          <table className="w-full min-w-[650px] text-left text-sm">

            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="p-4">Cloud Model</th>
                <th className="p-4">Compute</th>
                <th className="p-4">Storage</th>
                <th className="p-4">Transfer</th>
                <th className="p-4">Total</th>
              </tr>
            </thead>

            <tbody>

              {sortedModels.map((model) => (

                <tr key={model.key} className="border-b border-slate-100">

                  <td className="p-4 font-semibold">
                    {model.name}
                  </td>

                  <td className="p-4">
                    {formatCurrency(model.cost.compute)}
                  </td>

                  <td className="p-4">
                    {formatCurrency(model.cost.storage)}
                  </td>

                  <td className="p-4">
                    {formatCurrency(model.cost.transfer)}
                  </td>

                  <td className="p-4 font-bold text-blue-700">
                    {formatCurrency(model.cost.total)}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="mt-8 text-center text-xs text-slate-400">
        CloudWise © 2026 | Cloud Cost Intelligence Platform
      </footer>

    </main>
  );
}