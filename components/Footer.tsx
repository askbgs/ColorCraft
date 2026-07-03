import Link from "next/link";
import { Paintbrush, Phone, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";
import { NAV_LINKS, SERVICES, CONTACT_INFO } from "@/lib/data";

const SOCIALS = [
  { Icon: Facebook, label: "Facebook", href: "https://facebook.com/colorcraftpainting" },
  { Icon: Instagram, label: "Instagram", href: "https://instagram.com/colorcraftpainting" },
  { Icon: Youtube, label: "YouTube", href: "https://youtube.com/@colorcraftpainting" },
  { Icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/company/colorcraftpainting" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white/70">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Link href="#" className="flex items-center gap-2" aria-label="ColorCraft Painting home">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-secondary to-accent text-white">
              <Paintbrush size={20} aria-hidden />
            </span>
            <span className="font-display text-xl font-bold text-white">ColorCraft</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed">
            Premium residential and commercial painting services. Flawless finishes,
            licensed professionals, guaranteed satisfaction.
          </p>
          <ul className="mt-6 flex gap-3">
            {SOCIALS.map(({ Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition-all hover:-translate-y-1 hover:bg-gradient-to-br hover:from-secondary hover:to-accent"
                >
                  <Icon size={17} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer navigation">
          <h3 className="font-display font-semibold text-white">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-accent">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services */}
        <div>
          <h3 className="font-display font-semibold text-white">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.title}>
                <a href="#services" className="transition-colors hover:text-accent">{s.title}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact + hours */}
        <div>
          <h3 className="font-display font-semibold text-white">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />
              <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`} className="hover:text-accent">
                {CONTACT_INFO.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />
              <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-accent">{CONTACT_INFO.email}</a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />
              {CONTACT_INFO.address}
            </li>
          </ul>
          <h3 className="mt-7 font-display font-semibold text-white">Working Hours</h3>
          <ul className="mt-3 space-y-1.5 text-sm">
            {CONTACT_INFO.hours.map((h) => (
              <li key={h.d}>
                <span className="text-white/50">{h.d}:</span> {h.h}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-sm">
        © {new Date().getFullYear()} ColorCraft Painting. All rights reserved.
      </div>
    </footer>
  );
}
