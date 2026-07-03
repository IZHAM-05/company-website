const solutions = [
  "Next.js Website Development",
  "Responsive UI Design",
  "Business Landing Pages",
  "Website Maintenance",
];

export default function SolutionsShowcase() {
  return (
    <section className="bg-gray-950 py-20 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-400">
            What We Build
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">
            Digital solutions designed for modern businesses.
          </h2>

          <p className="mt-5 text-gray-300">
            We combine clean design, responsive layouts, and reliable
            development practices to create websites that look professional and
            work smoothly across devices.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution) => (
            <div
              key={solution}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/10"
            >
              <div className="mb-5 h-10 w-10 rounded-full bg-blue-500"></div>
              <h3 className="text-lg font-semibold">{solution}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}