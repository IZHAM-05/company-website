import { Code2 } from "lucide-react";

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Responsive Design",
  "REST API",
];

export default function TechStack() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-6 text-center text-sm font-semibold uppercase tracking-wide text-gray-500">
          Technologies We Use
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {technologies.map((tech) => (
            <div
              key={tech}
              className="rounded-full border border-gray-200 bg-gray-50 px-6 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:-translate-y-1 hover:border-blue-600 hover:text-blue-600"
            >
              <div className="flex items-center gap-2">
                <Code2 size={18} />
                <span>{tech}</span>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}