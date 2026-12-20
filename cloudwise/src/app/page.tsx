import Link from "next/link";

const stats = [
  {
    title: "Monthly Cloud Cost",
    value: "₹12,480",
    change: "Estimated monthly",
    icon: "₹",
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Active Instances",
    value: "08",
    change: "Across all workloads",
    icon: "▣",
    color: "bg-violet-100 text-violet-700",
  },
  {
    title: "Cost Savings",
    value: "24.5%",
    change: "With elastic scaling",
    icon: "↗",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "Workload Capacity",
    value: "70%",
    change: "Target utilization",
    icon: "◉",
    color: "bg-orange-100 text-orange-700",
  },
];

const traffic = [35, 25, 20, 18, 22, 35, 55, 70, 85, 95, 80, 72, 65, 75, 90, 100, 85, 70, 60, 75, 90, 65, 45, 30];

const navigation = [
  { name: "Dashboard", icon: "⌂", href: "/" },
  { name: "Workload Analyzer", icon: "▤", href: "/workload" },
  { name: "Cloud Recommendation", icon: "✧", href: "/recommendation" },
  { name: "Cost Calculator", icon: "₹", href: "/calculator" },
  { name: "Elasticity Simulator", icon: "↗", href: "/simulator" },
  { name: "Saved Scenarios", icon: "▣", href: "/scenarios" },
  { name: "Compare Scenarios", icon: "⇄", href: "/compare" },
  { name: "How We Decide", icon: "ⓘ", href: "/how-we-decide" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-800">

      {/* SIDEBAR */}
      <aside className="fixed left-0 top-0 z-20 hidden h-screen w-64 border-r border-slate-200 bg-white lg:block">

        <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white">
            C
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              CloudWise
            </h1>
            <p className="text-xs text-slate-400">Cloud Cost Advisor</p>
          </div>
        </div>

        <div className="px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Main Menu
          </p>

          <nav className="space-y-1">
            {navigation.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                  index === 0
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                    : "text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                <span className="w-5 text-center text-lg">{item.icon}</span>
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-5 left-4 right-4 rounded-2xl bg-blue-50 p-4">
          <p className="text-sm font-semibold text-blue-900">
            CloudWise 2026
          </p>
          <p className="mt-1 text-xs leading-5 text-blue-700">
            Smart cloud decisions for smarter businesses.
          </p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="lg:ml-64">

        {/* HEADER */}
        <header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur-md md:px-8">

          <div>
            <p className="text-xs font-medium text-slate-400">
              CLOUDWISE / OVERVIEW
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">
              Dashboard
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">
                Cloud Administrator
              </p>
              <p className="text-xs text-slate-400">ABES Cloud Project</p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
              CA
            </div>
          </div>
        </header>
        {/* MOBILE NAVIGATION */}
<nav className="sticky top-20 z-10 flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
  {navigation.map((item) => (
    <Link
      key={item.name}
      href={item.href}
      className="flex shrink-0 items-center gap-2 rounded-lg bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-600"
    >
      <span>{item.icon}</span>
      {item.name}
    </Link>
  ))}
</nav>

        {/* DASHBOARD BODY */}
        <div className="space-y-8 p-5 md:p-8">

          {/* WELCOME SECTION */}
          <section className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
                Welcome to CloudWise 👋
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Monitor your workload, optimize cloud costs and make smarter decisions.
              </p>
            </div>

            <Link
              href="/workload"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
            >
              + Analyze Workload
            </Link>
          </section>

          {/* STAT CARDS */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>

                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold ${stat.color}`}>
                    {stat.icon}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold text-slate-900">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs text-slate-400">
                  {stat.change}
                </p>
              </div>
            ))}
          </section>

          {/* CHART AND RECOMMENDATION */}
          <section className="grid gap-6 xl:grid-cols-3">

            {/* TRAFFIC CHART */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm xl:col-span-2">

              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-bold text-slate-900">
                    Workload Traffic Overview
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Sample 24-hour traffic distribution
                  </p>
                </div>

                <span className="w-fit rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600">
                  24 Hours
                </span>
              </div>

              <div className="mt-8 flex h-40 items-end gap-1 sm:h-52 sm:gap-2">
                {traffic.map((height, index) => (
                  <div
                    key={index}
                    className="group relative flex h-full flex-1 items-end"
                  >
                    <div
                      style={{ height: `${height}%` }}
                      className="w-full rounded-t-md bg-blue-500 transition hover:bg-blue-700"
                      title={`${index}:00 - ${height}%`}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-3 flex justify-between text-xs text-slate-400">
                <span>00:00</span>
                <span>06:00</span>
                <span>12:00</span>
                <span>18:00</span>
                <span>23:00</span>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
                <span className="h-2.5 w-2.5 rounded-sm bg-blue-500" />
                Traffic intensity (illustrative data)
              </div>
            </div>

            {/* RECOMMENDATION CARD */}
            <div className="rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-900 p-6 text-white shadow-lg">

              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-medium">
                  Smart Insights
                </span>
                <span className="text-2xl">✧</span>
              </div>

              <h3 className="mt-7 text-xl font-bold">
                Cloud Recommendation
              </h3>

              <p className="mt-3 text-sm leading-6 text-blue-100">
                Analyze your workload to discover the most suitable cloud service and deployment model.
              </p>

              <div className="mt-6 rounded-xl bg-white/10 p-4">
                <p className="text-xs text-blue-200">Recommended service model</p>
                <p className="mt-2 text-xl font-bold">Awaiting Analysis</p>
              </div>

             <Link
  href="/recommendation"
  className="mt-6 block rounded-xl bg-white px-4 py-3 text-center text-sm font-bold text-blue-700 transition hover:bg-blue-50"
>
  View Recommendation →
</Link>
            
            </div>
          </section>

          {/* QUICK ACTIONS */}
          <section>
            <div className="mb-5">
              <h3 className="text-lg font-bold text-slate-900">
                Quick Actions
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Start working with your cloud infrastructure.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

              {[
                {
  title: "Cloud Recommendation",
  desc: "Get smart cloud architecture suggestions.",
  icon: "✧",
  href: "/recommendation",
},
                {
                  title: "Workload Analyzer",
                  desc: "Enter your workload details.",
                  icon: "▤",
                  href: "/workload",
                },
                {
                  title: "Cost Calculator",
                  desc: "Compare monthly cloud costs.",
                  icon: "₹",
                  href: "/calculator",
                },
                {
                  title: "Elasticity Simulator",
                  desc: "Simulate automatic scaling.",
                  icon: "↗",
                  href: "/simulator",
                },
                {
                  title: "Saved Scenarios",
                  desc: "View your saved workloads.",
                  icon: "▣",
                  href: "/scenarios",
                },
              ].map((action) => (
                <Link
                  href={action.href}
                  key={action.title}
                  className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl font-bold text-blue-600">
                    {action.icon}
                  </span>

                  <h4 className="mt-4 text-sm font-bold text-slate-800">
                    {action.title}
                  </h4>

                  <p className="mt-2 text-xs leading-5 text-slate-400">
                    {action.desc}
                  </p>

                  <p className="mt-4 text-xs font-semibold text-blue-600">
                    Explore →
                  </p>
                </Link>
              ))}

            </div>
          </section>

          {/* FOOTER */}
          <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-400">
            © 2026 CloudWise | ABES Engineering College | Cloud Hackathon
          </footer>

        </div>
      </main>
    </div>
  );
}