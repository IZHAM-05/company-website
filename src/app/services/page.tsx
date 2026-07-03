import Link from "next/link";
import {
  Globe,
  Layout,
  Code2,
  Wrench,
  Megaphone,
  BriefcaseBusiness,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description:
      "Modern, responsive websites for businesses, startups, and service providers.",
  },
  {
    icon: Layout,
    title: "UI Design",
    description:
      "Clean and user-friendly layouts that make your business easy to understand.",
  },
  {
    icon: Code2,
    title: "Web Application Development",
    description:
      "Structured web applications with scalable code and reliable functionality.",
  },
  {
    icon: Wrench,
    title: "Website Maintenance",
    description:
      "Ongoing updates, improvements, and support after the website is launched.",
  },
  {
    icon: Megaphone,
    title: "Landing Pages",
    description:
      "Focused pages for campaigns, promotions, lead generation, and marketing.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Website Solutions",
    description:
      "Complete website solutions that support online visibility and business growth.",
  },
];

export default function ServicesPage() {
  return (
    <main>
      <section className="bg-gradient-to-br from-gray-50 via-white to-blue-50 py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-blue-600">
            Our Services
          </p>

          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
            Professional web solutions for growing businesses.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            We help businesses create modern websites, landing pages, and web
            solutions that look professional and work smoothly.
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="rounded-2xl border border-gray-200 p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
                  <Icon className="h-7 w-7 text-blue-600" />
                </div>

                <h2 className="text-xl font-semibold text-gray-900">
                  {service.title}
                </h2>

                <p className="mt-4 text-gray-600">{service.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-gray-950 py-20 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-400">
              Need a website?
            </p>
            <h2 className="text-3xl font-bold md:text-4xl">
              Let&apos;s build something professional.
            </h2>
          </div>

          <Link
            href="/contact"
            className="rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}