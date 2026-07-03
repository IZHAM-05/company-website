import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="bg-blue-600 py-20">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <h2 className="text-3xl font-bold text-white md:text-4xl">
          Ready to build your professional website?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-blue-100">
          Let Lovosis help you create a modern, responsive, and business-focused
          website that supports your growth.
        </p>

        <div className="mt-8">
          <Link
            href="/contact"
            className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-600 transition hover:bg-gray-100"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}