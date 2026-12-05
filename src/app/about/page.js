
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="bg-[#FAF8F5] text-[#0B1F3A]">

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B1F3A] px-6 py-20 text-white md:px-10 md:py-28">
        <div className="pointer-events-none absolute -right-20 -top-28 h-96 w-96 rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-8 -top-16 h-72 w-72 rounded-full border border-[#D5B36A]/20" />

        <div className="relative mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.3fr_0.7fr] md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D5B36A]" />
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#D5B36A]">
                About Salaam
              </p>
            </div>

            <h1 className="mt-7 max-w-3xl font-serif text-5xl leading-[1.12] tracking-[-0.035em] md:text-7xl">
              Giving your work
              <br />
              <span className="text-[#D5B36A]">a place to be seen.</span>
            </h1>
          </div>

          <div className="max-w-sm border-l border-white/20 pl-6 pb-1 md:ml-auto">
            <p className="text-sm leading-8 text-white/70 md:text-base">
              Professional websites for academics, researchers and
              individuals who want to present their work with clarity.
            </p>
          </div>
        </div>
      </section>

      {/* Meet Salaam */}
      <section className="border-b border-[#E8E5DE] bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[0.85fr_1.15fr] md:items-center md:gap-20 md:px-10 md:py-24">
          <div className="flex min-h-[320px] items-center justify-center bg-[#F0EFE9] md:min-h-[440px]">
            <p className="font-serif text-7xl text-[#0B1F3A]">
              SR<span className="text-[#C2A15C]">.</span>
            </p>
          </div>

          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#C2A15C]" />
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A58A58]">
                Meet your web developer
              </p>
            </div>

            <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight md:text-5xl">
              Hello, I'm Salaam Rasak.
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
              className="mt-8 inline-flex items-center gap-3 border-b border-[#C2A15C] pb-2 text-sm font-medium transition-colors hover:text-[#A58A58]"
            >
              Explore services <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <div className="max-w-2xl">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A58A58]">
            The approach
          </p>

          <h2 className="mt-5 font-serif text-4xl leading-tight tracking-tight md:text-5xl">
            Good design. Clear communication. Practical development.
          </h2>
        </div>

        <div className="mt-12 grid gap-8 border-t border-[#DDE2E6] pt-8 md:grid-cols-3 md:gap-12">
          <div>
            <h3 className="font-serif text-xl">Purposeful design</h3>
            <p className="mt-3 text-sm leading-7 text-[#64717B]">
              Layouts that reflect your professional identity and make
              information easy to explore.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl">Clear presentation</h3>
            <p className="mt-3 text-sm leading-7 text-[#64717B]">
              Your work and experience organised in a way visitors can
              understand and navigate.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl">Responsive development</h3>
            <p className="mt-3 text-sm leading-7 text-[#64717B]">
              Websites built to work across desktop, tablet and mobile
              devices.
            </p>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="mx-6 mb-16 mt-8 border border-[#E8E5DE] bg-[#F0EFE9] px-6 py-16 text-center md:mx-10 md:py-20">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A58A58]">
          Start a conversation
        </p>

        <h2 className="mx-auto mt-5 max-w-2xl font-serif text-4xl leading-tight tracking-tight md:text-5xl">
          Let's give your work the online presence it deserves.
        </h2>

        <Link
          href="/contact"
          className="mt-9 inline-flex items-center gap-3 bg-[#0B1F3A] px-7 py-4 text-xs font-semibold text-white transition-colors hover:bg-[#A58A58]"
        >
          Get in touch <span>↗</span>
        </Link>
      </section>
    </main>
  );
}
