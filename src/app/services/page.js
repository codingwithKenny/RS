
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Website Design",
    description:
      "Carefully considered layouts and visual design that communicate your professional identity and present your work with clarity.",
  },
  {
    number: "02",
    title: "Website Development",
    description:
      "Well-structured, responsive websites developed to make your content accessible across devices.",
  },
  {
    number: "03",
    title: "Website Maintenance",
    description:
      "Continued website support, content updates and improvements as your professional needs evolve.",
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-[#FAF8F5] text-[#0B1F3A]">

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B1F3A] px-6 py-20 text-white md:px-10 md:py-28">
        <div className="pointer-events-none absolute -right-20 -top-28 h-96 w-96 rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-8 -top-16 h-72 w-72 rounded-full border border-[#D5B36A]/20" />

        <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.3fr_0.7fr] md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D5B36A]" />
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#D5B36A]">
                Services
              </p>
            </div>

            <h1 className="mt-7 max-w-3xl font-serif text-5xl leading-[1.12] tracking-[-0.035em] md:text-7xl">
              Thoughtful websites.
              <br />
              <span className="text-[#D5B36A]">Built with purpose.</span>
            </h1>
          </div>

          <div className="max-w-sm border-l border-white/20 pl-6 pb-1 md:ml-auto">
            <p className="text-sm leading-8 text-white/70 md:text-base">
              Professional website design, development and support for
              academics, researchers and professionals.
            </p>
            <p className="mt-6 text-[10px] uppercase tracking-[0.18em] text-white/40">
              Design · Development · Support
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="mb-14 max-w-xl">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A58A58]">
            What I offer
          </p>

          <h2 className="mt-5 font-serif text-3xl leading-tight tracking-tight md:text-4xl">
            Website services tailored to your needs.
          </h2>
        </div>

        <div className="border-t border-[#DDE2E6]">
          {services.map((service) => (
            <article
              key={service.number}
              className="grid gap-4 border-b border-[#DDE2E6] py-9 md:grid-cols-[100px_1fr_1fr] md:items-start md:gap-10 md:py-12"
            >
              <span className="font-serif text-2xl text-[#A58A58]">
                {service.number}
              </span>

              <h3 className="font-serif text-2xl tracking-tight md:text-3xl">
                {service.title}
              </h3>

              <p className="max-w-md text-sm leading-7 text-[#64717B]">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Audience */}
      <section className="border-y border-[#E8E5DE] bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 md:grid-cols-2 md:items-center md:px-10 md:py-20">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A58A58]">
              Who I work with
            </p>

            <h2 className="mt-5 max-w-md font-serif text-3xl leading-tight md:text-4xl">
              For professionals with work worth sharing.
            </h2>
          </div>

          <div className="flex flex-col">
            {[
              "Professors and lecturers",
              "Researchers",
              "Other professionals",
            ].map((item) => (
              <div
                key={item}
                className="border-b border-[#E8E5DE] py-4 text-sm text-[#51606E] first:border-t"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="mx-6 mb-16 mt-16 border border-[#E8E5DE] bg-[#F0EFE9] px-6 py-16 text-center md:mx-10 md:py-20">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A58A58]">
          Start a project
        </p>

        <h2 className="mx-auto mt-5 max-w-2xl font-serif text-4xl leading-tight tracking-tight md:text-5xl">
          Let's create a website that represents your work.
        </h2>

        <Link
          href="/contact"
          className="mt-9 inline-flex items-center gap-3 bg-[#0B1F3A] px-7 py-4 text-xs font-semibold text-white transition-colors hover:bg-[#A58A58]"
        >
          Discuss your project <span>↗</span>
        </Link>
      </section>
    </main>
  );
}
