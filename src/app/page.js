
"use client";

import { useEffect } from "react";
import Link from "next/link";

function SectionLabel({ children, light = false }) {
  return (
    <p
      className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
        light ? "text-[#D5B36A]" : "text-[#A58A58]"
      }`}
    >
      {children}
    </p>
  );
}

function ArrowLink({ href, children, light = false }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 border-b pb-2 text-xs font-semibold transition-colors duration-300 ${
        light
          ? "border-[#D5B36A] text-[#E4C77F] hover:text-white"
          : "border-[#A58A58] text-[#0B1F3A] hover:text-[#A58A58]"
      }`}
    >
      {children}
      <span className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}

/* HERO WEBSITE ILLUSTRATION */

function WebsitePreview() {
  return (
    <div className="relative mx-auto w-full max-w-[510px]">
      <div className="absolute -right-5 top-12 h-40 w-40 rounded-full bg-[#D5B36A]/15 blur-3xl" />

      <div className="relative overflow-hidden rounded-xl border border-[#DDE2E6] bg-white shadow-[0_25px_70px_rgba(0,0,0,0.2)]">
        <div className="flex h-10 items-center gap-2 border-b border-[#E8E5DE] bg-[#F8F8F6] px-4">
          <span className="h-2 w-2 rounded-full bg-[#D9A29A]" />
          <span className="h-2 w-2 rounded-full bg-[#D9C58B]" />
          <span className="h-2 w-2 rounded-full bg-[#A8BBA5]" />

          <div className="ml-4 flex-1 rounded-md bg-white px-3 py-1 text-[9px] text-[#89939B]">
            www.youracademicwebsite.com
          </div>
        </div>

        <div className="px-5 pb-6 pt-5 sm:px-8 sm:pb-8">
          <div className="flex items-center justify-between border-b border-[#E8E5DE] pb-4">
            <div>
              <p className="font-serif text-[15px] font-semibold text-[#0B1F3A]">
                Dr. A. Researcher
              </p>

              <p className="mt-0.5 text-[8px] tracking-wide text-[#78838D]">
                ACADEMIC & RESEARCHER
              </p>
            </div>

            <div className="hidden gap-4 text-[8px] text-[#51606E] sm:flex">
              <span>About</span>
              <span>Research</span>
              <span>Publications</span>
              <span>Contact</span>
            </div>

            <div className="text-[9px] text-[#51606E] sm:hidden">
              MENU
            </div>
          </div>

          <div className="grid grid-cols-[1fr_105px] items-center gap-4 py-8 sm:grid-cols-[1fr_145px] sm:gap-7 sm:py-11">
            <div>
              <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-[#A27C35]">
                Welcome to my website
              </p>

              <h3 className="mt-3 font-serif text-[25px] leading-[1.12] text-[#0B1F3A] sm:text-[34px]">
                Research. Ideas. Impact.
              </h3>

              <p className="mt-3 max-w-[230px] text-[9px] leading-[1.8] text-[#687580] sm:text-[10px]">
                Exploring ideas, sharing knowledge and contributing to meaningful conversations through research.
              </p>

              <div className="mt-5 inline-flex items-center gap-2 bg-[#0B1F3A] px-3 py-2 text-[8px] font-medium text-white">
                Explore my work <span>↗</span>
              </div>
            </div>

            <div className="relative aspect-[4/5] overflow-hidden bg-[#E8E5DE]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#D6C6A7] via-[#B7B5A6] to-[#7D8990]" />

              <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-[#172B3C]/50 to-transparent" />

              <div className="absolute bottom-3 left-3 right-3">
                <div className="h-px w-6 bg-[#E6C986]" />

                <p className="mt-2 font-serif text-[10px] text-white">
                  Academic profile
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 border-t border-[#E8E5DE] pt-4">
            {[
              ["01", "Research"],
              ["02", "Publications"],
              ["03", "Experience"],
            ].map(([number, label]) => (
              <div
                key={label}
                className="border-r border-[#E8E5DE] px-2 last:border-0"
              >
                <p className="text-[8px] text-[#A27C35]">{number}</p>

                <p className="mt-1 font-serif text-[11px] text-[#0B1F3A]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-4 rounded-lg border border-[#E8E5DE] bg-white px-4 py-3 shadow-lg sm:-left-8">
        <p className="text-[8px] uppercase tracking-[0.15em] text-[#89939B]">
          Designed around you
        </p>

        <p className="mt-1 font-serif text-[13px] text-[#0B1F3A]">
          Your work, clearly presented.
        </p>
      </div>
    </div>
  );
}

function ContentItem({ number, title }) {
  return (
    <div className="flex items-center gap-6 border-t border-[#DDE2E6] py-7">
      <span className="text-xs font-medium text-[#A58A58]">
        {number}
      </span>

      <h3 className="font-serif text-xl text-[#0B1F3A] md:text-2xl">
        {title}
      </h3>

      <span className="ml-auto text-lg text-[#A58A58]">
        ↗
      </span>
    </div>
  );
}

/* PROFILE LINKS AS BUTTONS */

function ProfileLink({ href, children, email = false }) {
  return (
    <a
      href={href}
      target={email ? undefined : "_blank"}
      rel={email ? undefined : "noopener noreferrer"}
      className="group inline-flex min-h-10 items-center justify-center gap-2 rounded-sm border border-[#D5CBB7] bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1F3A] transition-all duration-300 hover:border-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white"
    >
      {children}
      <span className="text-[11px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        ↗
      </span>
    </a>
  );
}

export default function Home() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="overflow-hidden bg-[#FAF8F5]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0B1F3A] px-6 pb-24 pt-14 text-white md:px-10 md:pb-32 md:pt-20">
        <div className="pointer-events-none absolute -right-32 top-0 h-[500px] w-[500px] rounded-full border border-white/[0.06]" />

        <div className="pointer-events-none absolute -right-20 top-12 h-[380px] w-[380px] rounded-full border border-[#D5B36A]/10" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-14 md:grid-cols-[1.5fr_0.85fr] md:gap-10">

            <div className="reveal">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D5B36A]">
                Website design for professors, lecturers and researchers
              </p>

              <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-[1.08] tracking-[-0.045em] text-white md:text-7xl lg:text-[82px]">
                Professional websites
                <br />
                <span className="text-[#D5B36A]">for academics.</span>
              </h1>

              <p className="mt-7 max-w-lg text-sm leading-8 text-white/70">
                Present your research, publications and academic experience in one professional online space.
              </p>

              <div className="mt-9">
                <ArrowLink href="/services" light>
                  Explore services
                </ArrowLink>
              </div>
            </div>

            <div className="reveal md:pt-12">
              <WebsitePreview />
            </div>

          </div>
        </div>
      </section>

      {/* EVERYTHING IN ONE PLACE */}
      <section className="bg-[#F0EFE9] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-[0.9fr_1.1fr] md:items-center md:px-10">

          <div className="reveal">
            <SectionLabel>
              Everything in one place
            </SectionLabel>

            <h2 className="mt-5 max-w-xl font-serif text-4xl leading-[1.15] tracking-tight text-[#0B1F3A] md:text-5xl">
              Your work deserves a place of its own.
            </h2>
          </div>

          <div className="reveal border-l border-[#D5CBB7] md:pl-12">
            <p className="max-w-xl text-sm leading-8 text-[#64717B]">
              Bring your research, publications, academic background and professional achievements together in one website. Make it easier for people to explore your work and learn about you.
            </p>

            <div className="mt-8">
              <ArrowLink href="/about">
                Get to know me
              </ArrowLink>
            </div>
          </div>

        </div>
      </section>

      {/* THOUGHTFULLY PUT TOGETHER */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">

          <div className="reveal max-w-2xl">
            <SectionLabel>
              Thoughtfully put together
            </SectionLabel>

            <h2 className="mt-5 font-serif text-4xl leading-[1.15] tracking-tight text-[#0B1F3A] md:text-5xl">
              A website that reflects the work you do.
            </h2>
          </div>

          <div className="mt-14 grid gap-x-12 md:grid-cols-2">
            <div className="reveal">
              <ContentItem number="01" title="Academic profile" />
              <ContentItem number="02" title="Research and publications" />
            </div>

            <div className="reveal">
              <ContentItem number="03" title="Projects and collaborations" />
              <ContentItem number="04" title="Contact and opportunities" />
            </div>
          </div>

        </div>
      </section>

      {/* DISCOVER AND CONNECT */}
      <section className="bg-[#F0EFE9] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-[1fr_0.85fr] md:px-10">

          <div className="reveal">
            <SectionLabel>
              Be seen. Make connections.
            </SectionLabel>

            <h2 className="mt-5 max-w-xl font-serif text-4xl leading-[1.15] tracking-tight text-[#0B1F3A] md:text-5xl">
              Be easier to discover. Easier to connect with.
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-8 text-[#64717B]">
              Give collaborators, fellow researchers and potential opportunities a clear way to find your work, understand your expertise and get in touch.
            </p>

            <div className="mt-9">
              <ArrowLink href="/contact">
                Let's talk about your website
              </ArrowLink>
            </div>
          </div>

          <div className="reveal">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -right-4 -top-4 h-full w-full border border-[#C2B99F]" />

              <div className="relative border border-[#E8E5DE] bg-white p-7 shadow-[0_15px_45px_rgba(11,31,58,0.06)] md:p-10">
                <div className="mb-6 h-1 w-12 bg-[#C2A15C]" />

                <SectionLabel>
                  Your online presence
                </SectionLabel>

                <h3 className="mt-5 font-serif text-3xl leading-tight text-[#0B1F3A]">
                  A place for people to discover your work.
                </h3>

                <div className="mt-8 space-y-5">
                  {[
                    "Explore your research",
                    "Read your publications",
                    "Learn about your expertise",
                    "Get in touch with you",
                  ].map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-4 border-b border-[#E8E5DE] pb-4 last:border-0 last:pb-0"
                    >
                      <span className="text-xs font-medium text-[#A58A58]">
                        0{index + 1}
                      </span>

                      <p className="text-sm text-[#51606E]">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FOUNDER INTRODUCTION AND CONTACT */}
      <section className="bg-[#FAF8F5] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.5fr_0.65fr] lg:gap-16">

          {/* FOUNDER INTRODUCTION */}
          <div className="reveal grid items-center gap-9 sm:grid-cols-[0.75fr_1.25fr] sm:gap-10">

            {/* PORTRAIT */}
            <div className="relative mx-auto w-full max-w-[300px] sm:max-w-none">
              <div className="absolute -bottom-3 -right-3 h-full w-full border border-[#C2A15C]" />

              <div className="relative aspect-[4/5] overflow-hidden bg-[#E5E0D5]">
                <img
                  src="/rs.jpg"
                  alt="Rasak Salaam"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* INTRODUCTION */}
            <div>
              <SectionLabel>
                Meet the founder
              </SectionLabel>

              <h2 className="mt-5 font-serif text-4xl leading-tight tracking-tight text-[#0B1F3A] md:text-5xl">
                Rasak Salaam
              </h2>

              <p className="mt-4 text-[10px] font-semibold uppercase leading-6 tracking-[0.12em] text-[#A58A58]">
                Political Science Researcher
                <span className="px-2">|</span>
                Web Developer
              </p>

              <p className="mt-6 text-sm leading-8 text-[#51606E]">
                I combine academic research experience with web development to help scholars communicate their work professionally online.
              </p>

              {/* PROFESSIONAL PROFILE BUTTONS */}
              <div className="mt-8 border-t border-[#D8D1C3] pt-5">
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A58A58]">
                  Connect with me
                </p>

                <div className="flex flex-wrap gap-3">
                  <ProfileLink href="https://github.com/salaamrasak">
                    GitHub
                  </ProfileLink>

                  <ProfileLink href="https://scholar.google.com/citations?user=dqkKM6wAAAAJ&hl=en">
                    Google Scholar
                  </ProfileLink>

                  <ProfileLink href="https://orcid.org/0009-0008-3857-2895">
                    ORCID
                  </ProfileLink>

                  <ProfileLink
                    href="mailto:rasaksalaam@gmail.com"
                    email
                  >
                    Email
                  </ProfileLink>
                </div>
              </div>
            </div>
          </div>

          {/* CONTACT INVITATION */}
          <div className="reveal relative">
            <div className="absolute -right-3 -top-3 h-full w-full border border-[#C2A15C]/70" />

            <div className="relative bg-[#F0EFE9] px-7 py-10 md:px-9 md:py-12">
              <div className="mb-7 h-1 w-10 bg-[#C2A15C]" />

              <SectionLabel>
                Have a project in mind?
              </SectionLabel>

              <h3 className="mt-5 font-serif text-3xl leading-tight text-[#0B1F3A]">
                Let's create a website for your work.
              </h3>

              <p className="mt-5 text-sm leading-7 text-[#64717B]">
                Whether you're looking to present your research or build a professional online presence, let's talk about what you have in mind.
              </p>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 bg-[#0B1F3A] px-5 py-3.5 text-xs font-semibold text-white transition-colors duration-300 hover:bg-[#173F5F]"
                >
                  Start a conversation
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}
