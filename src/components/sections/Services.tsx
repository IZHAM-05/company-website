const services = [
  {
    title: "Website Design",
    description: "Clean and modern designs that match your business needs.",
  },
  {
    title: "Web Development",
    description: "Fast and responsive websites built using modern technologies.",
  },
  {
    title: "Website Maintenance",
    description: "Ongoing updates, improvements, and support for your website.",
  },
];

export default function Services() {
  return (
    <section className="bg-gray-50 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">Our Services</h2>
          <p className="mt-4 text-gray-600">
            We help businesses build fast, modern, and professional websites.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-xl bg-white p-8 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-gray-900">
                {service.title}
              </h3>
              <p className="mt-4 text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}