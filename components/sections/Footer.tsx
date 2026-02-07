"use client";

import { FOOTER_COMPANY, FOOTER_SERVICES } from "@/libs/data";

const Footer = () => {
  return (
    <footer className="relative z-[1] bg-[rgba(10,30,50,0.9)] px-[5%] py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <h3 className="text-gold font-semibold text-lg mb-3">
            COREVANTA TECHNOLOGIES
          </h3>
          <p className="text-white/70 mb-2">
            Building strong digital foundations for businesses worldwide.
          </p>
          <p className="text-white/70">Built for Growth. Designed to Scale.</p>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-gold font-semibold text-lg mb-3">Services</h3>
          {FOOTER_SERVICES.map((s) => (
            <a
              key={s}
              href="#"
              className="block text-white/70 mb-2 hover:text-teal transition-colors duration-300"
            >
              {s}
            </a>
          ))}
        </div>

        {/* Company */}
        <div>
          <h3 className="text-gold font-semibold text-lg mb-3">Company</h3>
          {FOOTER_COMPANY.map((c) => (
            <a
              key={c}
              href="#"
              className="block text-white/70 mb-2 hover:text-teal transition-colors duration-300"
            >
              {c}
            </a>
          ))}
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-gold font-semibold text-lg mb-3">Contact</h3>
          <p className="text-white/70 mb-2">Email: hello@corevanta.com</p>
          <p className="text-white/70 mb-2">Phone: +63 XXX XXX XXXX</p>
          <p className="text-white/70">Location: Philippines</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-white/10 text-center text-white/50 text-sm">
        &copy; 2024 COREVANTA TECHNOLOGIES. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;