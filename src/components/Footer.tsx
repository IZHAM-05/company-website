import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
        {/* Company */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            <span className="text-blue-500">Lovosis</span>
          </h2>

          <p className="mt-4 leading-7">
            Building modern, responsive, and scalable websites that help
            businesses establish a strong online presence.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3">
            <Link href="/" className="hover:text-white">
              Home
            </Link>

            <Link href="/about" className="hover:text-white">
              About
            </Link>

            <Link href="/services" className="hover:text-white">
              Services
            </Link>

            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">
            Services
          </h3>

          <div className="space-y-3">
            <p>Website Development</p>
            <p>UI Design</p>
            <p>Landing Pages</p>
            <p>Website Maintenance</p>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">
            Contact
          </h3>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail size={18} />
              <span>contact@lovosis.com</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18} />
              <span>+91 98765 43210</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={18} />
              <span>Bangalore, India</span>
            </div>


          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm md:flex-row">
          <p>© 2026 Lovosis Technology Private Limited. All rights reserved.</p>

          <p>Designed & Developed using Next.js + Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}