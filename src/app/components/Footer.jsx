
import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="mt-16 bg-[#0B1F3A] text-white">
      <div className="mx-auto max-w-7xl px-6 pb-9 pt-16 sm:px-8 md:px-10 md:pt-20">

        <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-[1.2fr_0.7fr_1.1fr] md:gap-14">

          {/* BRAND */}
          <div>
            <Link
              href="/"
              className="inline-block font-serif text-3xl font-semibold tracking-tight text-white"
            >
              RS<span className="text-[#D5B36A]">.</span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/60">
              Thoughtfully designed websites for academics, researchers and professionals.
            </p>
          </div>

          {/* NAVIGATION */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D5B36A]">
              Explore
            </p>

            <nav className="mt-6 flex flex-col items-start gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm text-white/65 transition-colors duration-200 hover:text-[#D5B36A]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* CONTACT */}
          <div className="border-t border-white/15 pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D5B36A]">
              Have a project in mind?
            </p>

            <h3 className="mt-5 max-w-sm font-serif text-3xl leading-[1.2] tracking-tight text-white">
              Let's create a website that represents your work.
            </h3>

            <Link
              href="/contact"
              className="group mt-7 inline-flex items-center gap-3 border-b border-[#D5B36A] pb-2 text-xs font-semibold text-[#E4C77F] transition-colors duration-200 hover:text-white"
            >
              Start a conversation
              <span className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </Link>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="flex flex-col gap-3 pt-7 text-[11px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Rasak Salaam. All rights reserved.
          </p>

          <p>Designed with care.</p>
        </div>

      </div>
    </footer>
  );
}
