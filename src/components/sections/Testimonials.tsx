const testimonials = [
  {
    name: "Akhil Menon",
    role: "Business Owner",
    feedback:
      "Lovosis helped us build a clean and professional website that improved our online presence.",
  },
  {
    name: "Sarah Thomas",
    role: "Startup Founder",
    feedback:
      "The team understood our requirements clearly and delivered a modern website on time.",
  },
  {
    name: "Rahul Nair",
    role: "Marketing Manager",
    feedback:
      "Their process was smooth, professional, and easy to follow from planning to delivery.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-600">
            Testimonials
          </p>

          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            What Our Clients Say
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            We focus on building strong client relationships by delivering
            reliable, modern, and business-focused web solutions.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <p className="mb-6 text-gray-600">“{testimonial.feedback}”</p>

              <div>
                <h3 className="font-semibold text-gray-900">
                  {testimonial.name}
                </h3>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}