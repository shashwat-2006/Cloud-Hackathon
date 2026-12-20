"use client";
import { getRecommendation } from "@/lib/recommendation";

import { useState } from "react";

const templates = {
  "College ERP": [
    10, 8, 6, 5, 5, 8, 20, 45, 70, 85, 90, 75,
    65, 70, 85, 95, 80, 60, 40, 30, 25, 20, 15, 10,
  ],
  "Food Delivery": [
    15, 10, 8, 5, 5, 8, 15, 25, 35, 40, 45, 60,
    75, 65, 50, 55, 70, 85, 95, 100, 90, 70, 45, 25,
  ],
};

export default function WorkloadAnalyzer() {
    const [recommendation, setRecommendation] = useState<any>(null);
  const [name, setName] = useState("");
  const [users, setUsers] = useState("500");
  const [template, setTemplate] = useState("College ERP");
  const [traffic, setTraffic] = useState<number[]>(templates["College ERP"]);
  const [storage, setStorage] = useState("100");
  const [dataOut, setDataOut] = useState("50");
  const [osControl, setOsControl] = useState(false);
  const [campusData, setCampusData] = useState(false);
  const [result, setResult] = useState(false);
  const [error, setError] = useState("");

  function changeTemplate(value: string) {
    setTemplate(value);

    if (value === "College ERP" || value === "Food Delivery") {
      setTraffic(templates[value]);
    }
  }

  function updateTraffic(index: number, value: string) {
    const updated = [...traffic];
    updated[index] = Math.max(0, Number(value));
    setTraffic(updated);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setResult(false);

    if (!name.trim()) {
      setError("Please enter your workload name.");
      return;
    }

    if (Number(users) < 1 || Number(storage) < 0 || Number(dataOut) < 0) {
      setError("Please enter valid positive values.");
      return;
    }

    if (traffic.length !== 24 || traffic.some((v) => !Number.isFinite(v) || v < 0)) {
      setError("Please enter valid traffic values for all 24 hours.");
      return;
    }
    const recommendationResult = getRecommendation({
  name,
  users: Number(users),
  storage: Number(storage),
  dataOut: Number(dataOut),
  osControl,
  campusData,
});

setRecommendation(recommendationResult);
localStorage.setItem(
  "cloudwise_workload",
  JSON.stringify({
    name,
    users: Number(users),
    storage: Number(storage),
    dataOut: Number(dataOut),
    traffic,
    osControl,
    campusData,
  })
);

    setResult(true);
  }

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-800">

      {/* HEADER */}
      <header className="border-b border-slate-200 bg-white px-6 py-5 md:px-10">
        <p className="text-xs font-semibold tracking-widest text-blue-600">
          CLOUDWISE / WORKLOAD
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          Workload Analyzer
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Tell us about your application and its cloud requirements.
        </p>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 p-5 md:p-10">

        {/* INTRODUCTION */}
        <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-800 p-7 text-white">
          <span className="text-3xl">☁️</span>
          <h2 className="mt-3 text-xl font-bold">
            Let's understand your workload
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
            Provide your application details, traffic requirements and
            infrastructure preferences. CloudWise will use these inputs
            for cloud recommendations and cost estimation.
          </p>
        </section>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* BASIC DETAILS */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="text-lg font-bold text-slate-900">
              01. Basic Workload Details
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Enter basic information about your application.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Workload Name *
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. College Management System"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Expected Number of Users *
                </label>
                <input
                  type="number"
                  min="1"
                  value={users}
                  onChange={(e) => setUsers(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Workload Template
                </label>
                <select
                  value={template}
                  onChange={(e) => changeTemplate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option>College ERP</option>
                  <option>Food Delivery</option>
                  <option>Custom</option>
                </select>
              </div>

            </div>
          </section>

          {/* TRAFFIC */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="text-lg font-bold text-slate-900">
              02. 24-Hour Traffic Curve
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Enter expected requests per second (req/s) for each hour.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {traffic.map((value, index) => (
                <div key={index}>
                  <label className="mb-2 block text-xs font-semibold text-slate-500">
                    {String(index).padStart(2, "0")}:00
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={value}
                    onChange={(e) => updateTraffic(index, e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setTraffic(templates["College ERP"])}
                className="rounded-lg bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
              >
                Load College ERP
              </button>

              <button
                type="button"
                onClick={() => setTraffic(templates["Food Delivery"])}
                className="rounded-lg bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
              >
                Load Food Delivery
              </button>

              <button
                type="button"
                onClick={() => setTraffic(Array(24).fill(0))}
                className="rounded-lg bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200"
              >
                Reset Traffic
              </button>
            </div>

          </section>

          {/* STORAGE AND TRANSFER */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="text-lg font-bold text-slate-900">
              03. Storage & Data Transfer
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Enter your monthly storage and outgoing data requirements.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Storage Required (GB) *
                </label>
                <input
                  type="number"
                  min="0"
                  value={storage}
                  onChange={(e) => setStorage(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Monthly Data Transfer Out (GB) *
                </label>
                <input
                  type="number"
                  min="0"
                  value={dataOut}
                  onChange={(e) => setDataOut(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

            </div>
          </section>

          {/* REQUIREMENTS */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="text-lg font-bold text-slate-900">
              04. Infrastructure Requirements
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Tell us about your infrastructure and data requirements.
            </p>

            <div className="mt-6 space-y-4">

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4 hover:border-blue-400">
                <input
                  type="checkbox"
                  checked={osControl}
                  onChange={(e) => setOsControl(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-blue-600"
                />

                <div>
                  <p className="text-sm font-semibold">
                    OS-Level Control Required
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    I need access to operating system configuration and control.
                  </p>
                </div>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4 hover:border-blue-400">
                <input
                  type="checkbox"
                  checked={campusData}
                  onChange={(e) => setCampusData(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-blue-600"
                />

                <div>
                  <p className="text-sm font-semibold">
                    Data Must Stay On Campus
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    My application data must remain within campus infrastructure.
                  </p>
                </div>
              </label>

            </div>
          </section>

          {/* ERROR */}
          {error && (
            <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* SUBMIT */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">

            <p className="text-xs text-slate-500">
              * All required fields must be completed.
            </p>

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
            >
              Analyze Workload →
            </button>

          </div>

        </form>

        {/* TEMPORARY FORM PREVIEW */}
        {result && recommendation && (
  <section className="rounded-2xl border border-blue-200 bg-white p-6 shadow-sm">

    <div className="mb-6">
      <span className="text-sm font-semibold text-emerald-600">
        ✓ ANALYSIS COMPLETED
      </span>

      <h2 className="mt-2 text-2xl font-bold text-slate-900">
        Cloud Recommendation
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        Results for {name}
      </p>
    </div>

    <div className="grid gap-5 md:grid-cols-2">

      <div className="rounded-xl bg-blue-50 p-5">
        <p className="text-sm text-blue-600">
          Recommended Service Model
        </p>

        <h3 className="mt-3 text-3xl font-bold text-blue-900">
          {recommendation.serviceModel}
        </h3>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          {recommendation.serviceReason}
        </p>
      </div>

      <div className="rounded-xl bg-violet-50 p-5">
        <p className="text-sm text-violet-600">
          Recommended Deployment Model
        </p>

        <h3 className="mt-3 text-3xl font-bold text-violet-900">
          {recommendation.deploymentModel}
        </h3>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          {recommendation.deploymentReason}
        </p>
      </div>

    </div>

  </section>
)}
        

      </main>
    </div>
  );
}