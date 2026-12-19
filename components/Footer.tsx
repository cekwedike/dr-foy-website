import Link from "next/link";
import { FiInstagram, FiLinkedin, FiYoutube } from "react-icons/fi";
import { socialLinks, ventures } from "@/app/data/siteContent";
import BrandWordmark from "@/components/BrandWordmark";

const icons = { Instagram: FiInstagram, LinkedIn: FiLinkedin, YouTube: FiYoutube } as const;

const pages = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/press", label: "Press" },
  { href: "/book", label: "Book Dr. Foy" },
  { href: "/contact", label: "Contact" }
] as const;

/** The closing credits, kept short: his signature, the site, and where to follow him. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/15 bg-black pt-16 md:pt-20">
      <div className="gutter grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <Link href="/" aria-label="Dr Tochukwu MacFoy, home" className="inline-block">
            <BrandWordmark className="block whitespace-nowrap text-[clamp(2.25rem,3.6vw,3.5rem)]" />
          </Link>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
          <div>
            <p className="text-[0.9375rem] font-semibold text-white/50">Pages</p>
            <ul className="mt-3 space-y-1.5 text-[0.9375rem]">
              {pages.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-white/60">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[0.9375rem] font-semibold text-white/50">Ventures</p>
            <ul className="mt-3 space-y-1.5 text-[0.9375rem]">
              {ventures.map((venture) => (
                <li key={venture.slug}>
                  <Link href={`/work/${venture.slug}`} className="transition-colors hover:text-white/60">
                    {venture.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[0.9375rem] font-semibold text-white/50">Follow</p>
            <ul className="mt-3 space-y-1.5 text-[0.9375rem]">
              {socialLinks.map((social) => {
                const Icon = icons[social.label];
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 transition-colors hover:text-white/60"
                    >
                      <Icon aria-hidden className="h-4 w-4" />
                      {social.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </div>

      <p className="gutter mt-14 border-t border-white/15 py-5 text-[0.8125rem] text-white/50">© {year} Dr. Tochukwu Macfoy</p>
    </footer>
  );
}
