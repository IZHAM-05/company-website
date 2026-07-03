const processSteps = [
  {
    number: "01",
    title: "Understand Requirements",
    description:
      "We begin by understanding the client’s business goals, target audience, and website requirements clearly.",
  },
  {
    number: "02",
    title: "Plan the Structure",
    description:
      "We create a proper website structure, decide the pages needed, and organize the content professionally.",
  },
  {
    number: "03",
    title: "Design and Development",
    description:
      "We build a modern, responsive, and user-friendly website using the right technologies.",
  },
  {
    number: "04",
    title: "Testing and Delivery",
    description:
      "We test the website on different devices, fix issues, and deliver a polished final product.",
  },
];

export default function Process() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-600">
            Our Process
          </p>

          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            How We Build Professional Websites
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            We follow a clear step-by-step process to make sure every project is
            planned, developed, tested, and delivered professionally.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-gray-200 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
                {step.number}
              </div>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                {step.title}
              </h3>

              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}