import Image from "next/image";
import Link from "next/link";
import { CheckCircle, Target, Users, Lightbulb } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Clear Strategy",
    description:
      "We understand your business goals before planning the website structure and design.",
  },
  {
    icon: Lightbulb,
    title: "Modern Ideas",
    description:
      "We create clean, modern, and user-friendly digital experiences for growing businesses.",
  },
  {
    icon: Users,
    title: "Client Focus",
    description:
      "We work closely with clients and build solutions based on their actual needs.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className="bg-gradient-to-br from-gray-50 via-white to-blue-50 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-blue-600">
              About Lovosis
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
              We build digital solutions that help businesses grow online.
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              Lovosis Technology Private Limited creates modern, responsive, and
              professional websites for businesses that want a strong digital
              presence.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Professional website development",
                "Responsive layouts for all devices",
                "Clean design and reliable structure",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700"
            >
              Contact Us
            </Link>
          </div>

          <div className="rounded-3xl bg-white p-4 shadow-xl">
            <Image
              src="/images/about_page.jpg"
              alt="Lovosis professional web development"
              width={650}
              height={500}
              className="rounded-2xl"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-blue-600">
              Our Values
            </p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              We focus on quality, clarity, and long-term value.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="rounded-2xl border border-gray-200 p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <Icon className="h-10 w-10 text-blue-600" />
                  <h3 className="mt-6 text-xl font-semibold text-gray-900">
                    {value.title}
                  </h3>
                  <p className="mt-4 text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}