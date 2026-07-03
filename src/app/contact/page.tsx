import { Mail, MapPin, Phone, Send } from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    title: "Email",
    value: "contact@lovosis.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 98765 43210",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Bangalore, India",
  },
];

export default function ContactPage() {
  return (
    <main>
      <section className="bg-gradient-to-br from-gray-50 via-white to-blue-50 py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-blue-600">
            Contact Us
          </p>

          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
            Let&apos;s discuss your next web project.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Have a project idea or need a professional website? Send us a
            message and our team will get back to you.
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-blue-600">
              Get In Touch
            </p>

            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              We&apos;re ready to help your business grow online.
            </h2>

            <p className="mt-5 text-gray-600">
              Reach out to Lovosis for business websites, landing pages, UI
              design, website maintenance, or web application development.
            </p>

            <div className="mt-10 space-y-5">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;

                return (
                  <div
                    key={detail.title}
                    className="flex items-start gap-4 rounded-2xl border border-gray-200 p-5 shadow-sm"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {detail.title}
                      </h3>
                      <p className="mt-1 text-gray-600">{detail.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <form className="rounded-3xl border border-gray-200 bg-white p-8 shadow-xl">
            <div className="grid gap-5">
              <div>
                <label className="mb-2 block font-medium text-gray-900">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-gray-900">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-gray-900">
                  Service Interested In
                </label>
                <select className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100">
                  <option>Website Development</option>
                  <option>UI Design</option>
                  <option>Landing Page</option>
                  <option>Website Maintenance</option>
                  <option>Web Application Development</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block font-medium text-gray-900">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Tell us about your project"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                ></textarea>
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700"
              >
                Send Message
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}