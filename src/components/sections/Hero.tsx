import Image from "next/image";
import Button from "@/components/ui/Button";

const highlights = ["Responsive Design", "Fast Performance", "Scalable Code"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-blue-100 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-200 blur-3xl"></div>

      <div className="relative mx-auto grid min-h-[85vh] max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2">
        <div>
          <div className="mb-5 inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Trusted Web Development Partner
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Build modern websites that grow your business.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
            Lovosis creates professional, responsive, and user-friendly websites
            that help businesses build trust and reach more customers online.
          </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button href="/contact">Start a Project →</Button>

          <Button href="/services" variant="secondary">
            Explore Services
          </Button>
        </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item}
                className="rounded-xl border border-gray-200 bg-white/80 p-4 shadow-sm"
              >
                <p className="text-sm font-semibold text-gray-900">✓ {item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-blue-100"></div>

          <Image
            src="/images/hero.jpg"
            alt="Modern website development workspace"
            width={650}
            height={650}
            className="relative rounded-3xl shadow-2xl"
            priority
          />
        </div>
      </div>
    </section>
  );
}