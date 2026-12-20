"use client";

import { useEffect, useState } from "react";
import { getRecommendation } from "@/lib/recommendation";

type Workload = {
  name: string;
  users: number;
  storage: number;
  dataOut: number;
  osControl: boolean;
  campusData: boolean;
};

export default function RecommendationPage() {
  const [workload, setWorkload] = useState<Workload | null>(null);
  const [recommendation, setRecommendation] = useState<any>(null);

  useEffect(() => {
    const savedData = localStorage.getItem("cloudwise_workload");

    if (savedData) {
      const parsedData: Workload = JSON.parse(savedData);
      setWorkload(parsedData);
      setRecommendation(getRecommendation(parsedData));
    }
  }, []);

  if (!workload) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-3">
            No Workload Found
          </h1>
          <p className="text-slate-400">
            Please submit your workload first.
          </p>
          <a
            href="/workload"
            className="inline-block mt-6 bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl"
          >
            Go to Workload Analyzer
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        <a href="/" className="text-blue-400 hover:text-blue-300">
          ← Back to Dashboard
        </a>

        <div className="mt-8 mb-10">
          <p className="text-blue-400 font-semibold mb-2">
            CLOUDWISE AI ENGINE
          </p>
          <h1 className="text-4xl font-bold">
            Cloud Recommendation
          </h1>
          <p className="text-slate-400 mt-3">
            Recommended cloud architecture for your workload.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">
            Workload Overview
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            <div>
              <p className="text-slate-400 text-sm">Workload</p>
              <p className="font-semibold mt-1">{workload.name}</p>
            </div>

            <div>
              <p className="text-slate-400 text-sm">Users</p>
              <p className="font-semibold mt-1">{workload.users}</p>
            </div>

            <div>
              <p className="text-slate-400 text-sm">Storage</p>
              <p className="font-semibold mt-1">{workload.storage} GB</p>
            </div>

            <div>
              <p className="text-slate-400 text-sm">Data Transfer</p>
              <p className="font-semibold mt-1">{workload.dataOut} GB</p>
            </div>
          </div>
        </div>

        {recommendation && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-600 to-blue-900 rounded-2xl p-7">
              <p className="text-blue-100 text-sm font-semibold">
                RECOMMENDED SERVICE MODEL
              </p>
              <h2 className="text-4xl font-bold mt-4">
                {recommendation.serviceModel}
              </h2>
              <p className="text-blue-100 mt-4">
                {recommendation.serviceReason}
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-600 to-purple-900 rounded-2xl p-7">
              <p className="text-purple-100 text-sm font-semibold">
                RECOMMENDED DEPLOYMENT
              </p>
              <h2 className="text-4xl font-bold mt-4">
                {recommendation.deployment}
              </h2>
              <p className="text-purple-100 mt-4">
                {recommendation.deploymentReason}
              </p>
            </div>
          </div>
        )}

        <div className="mt-8 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-3">
            Why this recommendation?
          </h2>

          <ul className="space-y-3 text-slate-300">
            <li>✓ Workload: {workload.name}</li>
            <li>
              ✓ User base: {workload.users} users
            </li>
            <li>
              ✓ Operating system control:{" "}
              {workload.osControl ? "Required" : "Not required"}
            </li>
            <li>
              ✓ Campus data requirement:{" "}
              {workload.campusData ? "Yes" : "No"}
            </li>
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="/calculator"
            className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl font-semibold"
          >
            Compare Cloud Costs →
          </a>

          <a
            href="/simulator"
            className="bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-xl font-semibold"
          >
            Open Elasticity Simulator →
          </a>
        </div>
      </div>
    </main>
  );
}