const features = [
  {
    title: "Fast Development",
    description: "We build modern websites quickly without compromising quality.",
  },
  {
    title: "Responsive Design",
    description: "We make websites that look good on mobiles, tablets, and desktops.",
  },
  {
    title: "Reliable Support",
    description: "We provide clean, maintainable solutions that are easy to improve.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold text-gray-900">
          Why Choose Us
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-gray-200 p-8 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-gray-900">
                {feature.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}