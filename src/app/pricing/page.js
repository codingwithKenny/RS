
import Link from "next/link";

const pricingLevels = [
  {
    number: "01",
    name: "Simple websites",
    price: "$300",
    description:
      "For individuals who need a clean, professional online presence.",
    includes: [
      "Personal or professional website",
      "Essential pages and information",
      "Responsive design",
      "Contact section",
    ],
  },
  {
    number: "02",
    name: "Advanced websites",
    price: "$700",
    description:
      "For professionals who need more room to present their work and activities.",
    includes: [
      "Multiple pages and content sections",
      "Research and publication presentation",
      "Custom design elements",
      "More tailored functionality",
    ],
  },
  {
    number: "03",
    name: "Complex websites",
    price: "$1,500+",
    description:
      "For projects that require more advanced features and custom development.",
    includes: [
      "Custom functionality",
      "Dynamic content and database integration",
      "Advanced user experiences",
      "Project specific features",
    ],
  },
];

export default function PricingPage() {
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
                Pricing
              </p>
            </div>

            <h1 className="mt-7 max-w-3xl font-serif text-5xl leading-[1.12] tracking-[-0.035em] md:text-7xl">
              Thoughtful work.
              <br />
              <span className="text-[#D5B36A]">Clear pricing.</span>
            </h1>
          </div>

          <div className="max-w-sm border-l border-white/20 pl-6 pb-1 md:ml-auto">
            <p className="text-sm leading-8 text-white/70 md:text-base">
              Website projects range from $300 for simpler websites to
              $1,500+ for more complex, custom built solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Price range */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="mb-14 max-w-2xl">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A58A58]">
            Website investment
          </p>

          <h2 className="mt-5 font-serif text-3xl leading-tight tracking-tight md:text-4xl">
            Find the right starting point for your project.
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#64717B]">
            The final cost depends on the size, features and requirements
            of your website. Here is a guide to the available price range.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {pricingLevels.map((level) => (
            <article
              key={level.number}
              className="flex flex-col border border-[#E5E1D9] bg-white p-7 md:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-lg text-[#A58A58]">
                  {level.number}
                </span>
                <span className="h-px w-10 bg-[#D5B36A]" />
              </div>

              <h3 className="mt-9 font-serif text-2xl">
                {level.name}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#64717B]">
                {level.description}
              </p>

              <div className="mt-8 border-y border-[#E8E5DE] py-6">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#A58A58]">
                  Starting from
                </p>
                <p className="mt-2 font-serif text-4xl tracking-tight">
                  {level.price}
                </p>
              </div>

              <ul className="mt-7 space-y-4">
                {level.includes.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-6 text-[#51606E]"
                  >
                    <span className="text-[#A58A58]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className="mt-9 inline-flex items-center justify-between border-b border-[#0B1F3A] pb-3 text-xs font-semibold transition-colors hover:border-[#A58A58] hover:text-[#A58A58]"
              >
                Discuss your project <span>↗</span>
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-7 text-xs leading-6 text-[#7B858C]">
          Prices are indicative starting points. Final quotes are based on
          the specific requirements and scope of each project.
        </p>
      </section>

      {/* Closing */}
      <section className="mx-6 mb-16 mt-4 border border-[#E8E5DE] bg-[#F0EFE9] px-6 py-16 text-center md:mx-10 md:py-20">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A58A58]">
          Have a project in mind?
        </p>

        <h2 className="mx-auto mt-5 max-w-2xl font-serif text-4xl leading-tight tracking-tight md:text-5xl">
          Let's find the right approach for your website.
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#64717B]">
          Get in touch to discuss your ideas, requirements and project
          estimate.
        </p>

        <Link
          href="/contact"
          className="mt-9 inline-flex items-center gap-3 bg-[#0B1F3A] px-7 py-4 text-xs font-semibold text-white transition-colors hover:bg-[#A58A58]"
        >
          Request a quote <span>↗</span>
        </Link>
      </section>
    </main>
  );
}
