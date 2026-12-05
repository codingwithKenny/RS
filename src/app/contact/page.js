
import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="bg-[#FAF8F5] text-[#0B1F3A]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0B1F3A] px-6 py-20 text-white md:px-10 md:py-28">
        <div className="pointer-events-none absolute -right-24 -top-28 h-[420px] w-[420px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-10 -top-14 h-[320px] w-[320px] rounded-full border border-[#D5B36A]/20" />
        <div className="pointer-events-none absolute -right-2 top-10 h-[220px] w-[220px] rounded-full border border-white/[0.05]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#D5B36A]" />
            <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#D5B36A]">
              Get in touch
            </p>
          </div>

          <h1 className="mt-7 max-w-3xl font-serif text-5xl leading-[1.12] tracking-[-0.035em] md:text-7xl">
            Let's talk about
            <br />
            <span className="text-[#D5B36A]">your next website.</span>
          </h1>

          <p className="mt-7 max-w-lg text-sm leading-8 text-white/70 md:text-base">
            Have a project in mind? I'd love to hear what you're planning.
          </p>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#A58A58]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A58A58]">
                Start a conversation
              </p>
            </div>

            <h2 className="mt-6 max-w-md font-serif text-4xl leading-[1.15] tracking-tight md:text-5xl">
              Every good project starts with a conversation.
            </h2>

            <p className="mt-6 max-w-md text-sm leading-8 text-[#64717B]">
              Whether you have a clear plan or are still working through an
              idea, feel free to reach out. I'd be happy to hear about it.
            </p>
          </div>

          <div className="border border-[#E5E0D6] bg-white p-8 md:p-12">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A58A58]">
              Email
            </p>

            <h3 className="mt-5 font-serif text-2xl md:text-3xl">
              Get in touch directly.
            </h3>

            <p className="mt-3 max-w-sm text-sm leading-7 text-[#64717B]">
              Send me an email with a little about your project or what you
              have in mind.
            </p>

            <div className="mt-9 border-t border-[#EAE6DE] pt-7">
              <a
                href="mailto:rasaksalaam@gmail.com"
                className="group inline-flex flex-wrap items-center gap-3 font-serif text-lg text-[#0B1F3A] transition-colors hover:text-[#8B6B2E] md:text-2xl"
              >
                rasaksalaam@gmail.com
                <span className="text-sm transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </a>

              <p className="mt-4 text-xs leading-6 text-[#8A9298]">
                Click the email address to open your email app.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="px-6 pb-20 md:px-10 md:pb-28">
        <div className="mx-auto max-w-7xl border-t border-[#E5E0D6] pt-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <p className="font-serif text-xl text-[#0B1F3A]">
              I look forward to hearing from you.
            </p>

            <Link
              href="/"
              className="group inline-flex w-fit items-center gap-3 text-xs font-semibold text-[#51606E] transition-colors hover:text-[#8B6B2E]"
            >
              Back to homepage
              <span className="transition-transform duration-300 group-hover:-translate-x-1">
                ←
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
