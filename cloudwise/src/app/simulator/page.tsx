"use client";

import { useEffect, useState } from "react";
import { simulateElasticity } from "@/lib/elasticity";

interface Workload {
  name: string;
  traffic: number[];
}

export default function SimulatorPage() {
  const [workload, setWorkload] = useState<Workload | null>(null);
  const [simulation, setSimulation] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem("cloudwise_workload");

    if (saved) {
      try {
        const data = JSON.parse(saved) as Workload;

        if (
          Array.isArray(data.traffic) &&
          data.traffic.length === 24 &&
          data.traffic.every(
            value => Number.isFinite(value) && value >= 0
          )
        ) {
          setWorkload(data);
          setSimulation(
            simulateElasticity({ traffic: data.traffic })
          );
        }
      } catch {
        setWorkload(null);
      }
    }
  }, []);

  const currency = (value: number) =>
    "₹" + value.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  if (!workload || !simulation) {
    return (
      <main className="min-h-screen bg-slate-50 p-10 text-center">
        <h1 className="text-2xl font-bold">
          No Workload Found
        </h1>

        <p className="mt-3 text-slate-500">
          Please analyze your workload first.
        </p>

        <a
          href="/workload"
          className="mt-5 inline-block rounded-xl bg-blue-600 px-6 py-3 text-white"
        >
          Go to Workload Analyzer
        </a>
      </main>
    );
  }

  const maxTraffic = Math.max(
    1,
    ...simulation.hourlyResults.map((item: any) => item.traffic)
  );

  return (
    <main className="min-h-screen bg-[#f5f7fb] p-5 text-slate-800 md:p-10">

      <header className="mb-8">
        <p className="text-xs font-bold tracking-widest text-blue-600">
          CLOUDWISE / ELASTICITY
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Elasticity Simulator
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Intelligent infrastructure scaling based on hourly traffic.
        </p>
      </header>

      <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-800 p-7 text-white">

        <p className="text-sm text-blue-100">
          Current Workload
        </p>

        <h2 className="mt-2 text-2xl font-bold">
          {workload.name}
        </h2>

        <p className="mt-2 text-sm text-blue-100">
          Peak traffic: {simulation.peakTraffic} requests/second
        </p>

      </section>

      <section className="mt-7 grid gap-5 md:grid-cols-3">

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Elastic Monthly Cost
          </p>

          <h2 className="mt-3 text-2xl font-bold text-blue-700">
            {currency(simulation.monthlyCost)}
          </h2>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">
            Fixed Monthly Cost
          </p>

          <h2 className="mt-3 text-2xl font-bold text-slate-900">
            {currency(simulation.fixedMonthlyCost)}
          </h2>
        </div>

        <div className="rounded-2xl bg-emerald-50 p-6 shadow-sm">
          <p className="text-sm text-emerald-700">
            Estimated Monthly Savings
          </p>

          <h2 className="mt-3 text-2xl font-bold text-emerald-700">
            {currency(simulation.savings)}
          </h2>
        </div>

      </section>

      <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm">

        <h2 className="text-xl font-bold">
          24-Hour Traffic Analysis
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Hourly traffic and required infrastructure.
        </p>

        <div className="mt-7 space-y-5">

          {simulation.hourlyResults.map((item: any, index: number) => (

            <div key={index}>

              <div className="mb-2 flex flex-wrap justify-between gap-2 text-sm">

                <span className="font-semibold">
                  {item.hour}
                </span>

                <span className="text-slate-500">
                  {item.traffic} req/s
                </span>

                <span className="font-semibold text-blue-700">
                  {item.instances} × {item.vm}
                </span>

                <span className="font-semibold">
                  {currency(item.hourlyCost)}/hour
                </span>

              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-100">

                <div
                  className="h-full rounded-full bg-blue-500"
                  style={{
                    width: `${(item.traffic / maxTraffic) * 100}%`,
                  }}
                />

              </div>

            </div>

          ))}

        </div>

      </section>

      <section className="mt-8 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">

        <h2 className="text-xl font-bold">
          Scaling Summary
        </h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">

          <div className="rounded-xl bg-blue-50 p-5">
            <p className="text-sm text-blue-700">
              Fixed Infrastructure
            </p>

            <p className="mt-2 text-xl font-bold">
              {simulation.fixedInstances} × {simulation.fixedVM}
            </p>
          </div>

          <div className="rounded-xl bg-emerald-50 p-5">
            <p className="text-sm text-emerald-700">
              Elastic Infrastructure
            </p>

            <p className="mt-2 text-xl font-bold">
              {Math.min(
                ...simulation.hourlyResults.map(
                  (item: any) => item.instances
                )
              )} – {Math.max(
                ...simulation.hourlyResults.map(
                  (item: any) => item.instances
                )
              )} instances
            </p>
          </div>

        </div>

        <p className="mt-5 text-sm leading-6 text-slate-500">
          This simulation estimates hourly provisioning using the
          workload traffic curve. Monthly costs assume the same
          24-hour traffic pattern repeats for 30 days.
        </p>

      </section>

      <footer className="mt-8 text-center text-xs text-slate-400">
        CloudWise © 2026 | Elastic Infrastructure Intelligence
      </footer>

    </main>
  );
}