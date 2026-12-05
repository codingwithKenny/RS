
import Image from "next/image";
import Link from "next/link";

const approaches = [
  {
    number: "01",
    title: "Purposeful design",
    description:
      "Layouts that reflect your professional identity and make your work easy to explore.",
  },
  {
    number: "02",
    title: "Clear presentation",
    description:
      "Your research, experience and achievements organised in a way visitors can understand.",
  },
  {
    number: "03",
    title: "Responsive development",
    description:
      "Websites built to work smoothly across desktop, tablet and mobile devices.",
  },
];

const profileLinks = [
  {
    label: "GitHub",
    href: "https://github.com/salaamrasak",
    external: true,
  },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=dqkKM6wAAAAJ&hl=en",
    external: true,
  },
  {
    label: "ORCID",
    href: "https://orcid.org/0009-0008-3857-2895",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:rasaksalaam@gmail.com",
    external: false,
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#FAF8F5] text-[#0B1F3A]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0B1F3A] px-6 py-20 text-white md:px-10 md:py-28">
        <div className="pointer-events-none absolute -right-24 -top-28 h-[420px] w-[420px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-10 -top-14 h-[320px] w-[320px] rounded-full border border-[#D5B36A]/20" />
        <div className="pointer-events-none absolute right-8 top-16 h-[190px] w-[190px] rounded-full border border-white/[0.05]" />

        <div className="relative mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.3fr_0.7fr] md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D5B36A]" />
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#D5B36A]">
                About Rasak
              </p>
            </div>

            <h1 className="mt-7 max-w-3xl font-serif text-5xl leading-[1.12] tracking-[-0.035em] md:text-7xl">
              Giving your work
              <br />
              <span className="text-[#D5B36A]">a place to be seen.</span>
            </h1>
          </div>

          <div className="max-w-sm border-l border-white/20 pb-1 pl-6 md:ml-auto">
            <p className="text-sm leading-8 text-white/70 md:text-base">
              Professional websites for academics, researchers and
              individuals who want to present their work with clarity.
            </p>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="border-b border-[#E8E5DE] bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-[0.85fr_1.15fr] md:gap-20 md:px-10 md:py-24">

          {/* RASAK'S PHOTO */}
          <div className="relative min-h-[380px] overflow-hidden bg-[#F0EFE9] md:min-h-[500px]">
            <Image
              src="/rs.jpg"
              alt="Rasak Salaam"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover object-center"
            />

            <div className="pointer-events-none absolute inset-0 border border-black/[0.04]" />

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0B1F3A]/75 to-transparent px-6 pb-6 pt-20">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-white">
                Rasak Salaam
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-white/70">
                Web Developer
              </p>
            </div>
          </div>

          {/* INTRODUCTION TEXT */}
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#C2A15C]" />
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A58A58]">
                Meet your web developer
              </p>
            </div>

            <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight md:text-5xl">
              Hello, I'm Rasak Salaam.
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#64717B]">
              I'm a web developer focused on creating professional websites
              for academics, researchers and other professionals.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#64717B]">
              I combine thoughtful design with practical development to
              present your research, publications and professional
              experience in a clear and accessible way.
            </p>

            <Link
              href="/services"
              className="group mt-8 inline-flex items-center gap-3 border-b border-[#C2A15C] pb-2 text-sm font-medium transition-colors hover:text-[#A58A58]"
            >
              Explore services
              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </Link>

            {/* PROFESSIONAL LINKS */}
            <div className="mt-10 border-t border-[#E8E5DE] pt-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A58A58]">
                Find me online
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                {profileLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={
                      item.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group inline-flex min-h-10 items-center justify-center gap-2 border border-[#D5CBB7] bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1F3A] transition-all duration-300 hover:border-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white"
                  >
                    {item.label}
                    <span className="text-[11px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-[#C2A15C]" />
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A58A58]">
              The approach
            </p>
          </div>

          <h2 className="mt-5 font-serif text-4xl leading-tight tracking-tight md:text-5xl">
            Good design. Clear communication. Practical development.
          </h2>
        </div>

        <div className="mt-14 grid gap-10 border-t border-[#DDE2E6] pt-8 md:grid-cols-3 md:gap-12">
          {approaches.map((item) => (
            <div key={item.number}>
              <p className="font-serif text-sm text-[#A58A58]">
                {item.number}
              </p>

              <h3 className="mt-5 font-serif text-2xl">
                {item.title}
              </h3>

              <p className="mt-4 max-w-sm text-sm leading-7 text-[#64717B]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CLOSING */}
      <section className="mx-6 mb-16 mt-4 border border-[#E5E0D6] bg-[#F0EFE9] px-6 py-16 text-center md:mx-10 md:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-7 bg-[#C2A15C]" />
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A58A58]">
              Start a conversation
            </p>
            <span className="h-px w-7 bg-[#C2A15C]" />
          </div>

          <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight md:text-5xl">
            Let's give your work the online presence it deserves.
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#64717B]">
            Have a website in mind? Let's talk about what you'd like to create.
          </p>

          <Link
            href="/contact"
            className="group mt-9 inline-flex items-center gap-3 bg-[#0B1F3A] px-7 py-4 text-xs font-semibold text-white transition-colors duration-300 hover:bg-[#8B6B2E]"
          >
            Get in touch
            <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </Link>
        </div>
      </section>

    </main>
  );
}
