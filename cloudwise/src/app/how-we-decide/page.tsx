import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Workload Analysis",
    description:
      "CloudWise analyzes workload details such as users, storage requirements, data transfer and hourly traffic patterns.",
  },
  {
    number: "02",
    title: "Service Model Selection",
    description:
      "If the workload requires operating system control, IaaS is recommended. Otherwise, PaaS is selected.",
  },
  {
    number: "03",
    title: "Deployment Model Selection",
    description:
      "If campus-specific data requirements exist, Private Cloud is recommended. Otherwise, Public Cloud is suggested.",
  },
  {
    number: "04",
    title: "Cost Estimation",
    description:
      "CloudWise estimates monthly costs across IaaS, reserved IaaS, PaaS, SaaS and on-premise infrastructure.",
  },
  {
    number: "05",
    title: "Elasticity Analysis",
    description:
      "Hourly traffic is analyzed to estimate instance requirements and potential savings through automatic scaling.",
  },
];

export default function HowWeDecidePage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm text-cyan-400 hover:underline">
          ← Back to Dashboard
        </Link>

        <div className="mt-10">
          <p className="font-semibold uppercase tracking-widest text-cyan-400">
            Explainable Decision Engine
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            How CloudWise Decides
          </h1>

          <p className="mt-4 max-w-3xl leading-7 text-slate-400">
            CloudWise uses a rule-based recommendation engine to analyze
            workload requirements, recommend suitable cloud architecture,
            estimate costs and evaluate elasticity.
          </p>
        </div>

        <div className="mt-10 grid gap-5">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex gap-5 rounded-2xl border border-slate-800 bg-slate-900 p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 font-bold text-cyan-400">
                {step.number}
              </div>

              <div>
                <h2 className="text-xl font-semibold">{step.title}</h2>
                <p className="mt-2 leading-7 text-slate-400">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-6">
          <h2 className="text-xl font-bold text-cyan-300">
            Transparent Recommendations
          </h2>

          <p className="mt-3 leading-7 text-slate-300">
            Every recommendation includes an explanation of the rules used.
            This helps users understand why a particular cloud service model
            or deployment model was selected instead of receiving a
            recommendation without context.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/workload"
            className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-400"
          >
            Analyze Workload
          </Link>

          <Link
            href="/recommendation"
            className="rounded-xl border border-slate-700 px-6 py-3 font-semibold hover:bg-slate-800"
          >
            View Recommendation
          </Link>
        </div>
      </div>
    </main>
  );
}