
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowRight,
  Search,
  X,
  Layers3,
  ShieldCheck,
  Zap,
  Settings,
  CheckCircle2,
  Code2,
} from "lucide-react";

import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import ContactCTA from "../sections/ContactCTA";

import technologies, {
  technologyCategories,
} from "../data/technologies";

const engineeringPrinciples = [
  {
    icon: Layers3,
    title: "Scalability",
    description:
      "Architectures designed to adapt to evolving business requirements and growing application demands.",
  },
  {
    icon: ShieldCheck,
    title: "Security",
    description:
      "Security-focused development practices that consider data protection and application reliability.",
  },
  {
    icon: Zap,
    title: "Performance",
    description:
      "Efficient applications designed with responsiveness, optimization, and user experience in mind.",
  },
  {
    icon: Settings,
    title: "Maintainability",
    description:
      "Structured codebases and modern engineering practices that support long-term improvements.",
  },
];

const selectionProcess = [
  {
    number: "01",
    title: "Understand Requirements",
    description:
      "Understand your business objectives, technical requirements, existing systems, and project constraints.",
  },
  {
    number: "02",
    title: "Evaluate Technologies",
    description:
      "Evaluate suitable technologies based on scalability, performance, security, and business requirements.",
  },
  {
    number: "03",
    title: "Design Architecture",
    description:
      "Plan an application architecture and technology stack aligned with your project objectives.",
  },
  {
    number: "04",
    title: "Implement & Improve",
    description:
      "Develop, test, deploy, and continuously evaluate the solution based on agreed requirements.",
  },
];

const technologyBenefits = [
  "Business-aligned technology selection",
  "Modern application architecture",
  "Flexible technology solutions",
  "Security-focused engineering",
  "Scalable digital infrastructure",
  "Continuous technology improvement",
];

const TechnologyPage = () => {
  const [activeCategory, setActiveCategory] =
    useState("All Technologies");

  const [searchQuery, setSearchQuery] = useState("");

  const query = searchQuery.trim().toLowerCase();

  const filteredTechnologies = technologies.filter(
    (technology) => {
      const matchesCategory =
        activeCategory === "All Technologies" ||
        technology.category === activeCategory;

      const matchesSearch =
        technology.title.toLowerCase().includes(query) ||
        technology.description.toLowerCase().includes(query) ||
        technology.tools.some((tool) =>
          tool.toLowerCase().includes(query)
        );

      return matchesCategory && matchesSearch;
    }
  );

  const resetFilters = () => {
    setActiveCategory("All Technologies");
    setSearchQuery("");
  };

  return (
    <>
      {/* PAGE HERO */}

      <PageHero
        eyebrow="Our Technology Expertise"
        title="Modern Technologies."
        highlight="Future-Ready Solutions."
        description="We bring together modern technologies, engineering practices, and specialized expertise to help businesses build scalable digital solutions and navigate an evolving technology landscape."
        breadcrumbs={[
          { label: "Technology Expertise" },
        ]}
        ctaText="Discuss Your Project"
        ctaLink="/contact"
      />

      {/* TECHNOLOGY OVERVIEW */}

      <section className="bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="grid items-center gap-14 lg:grid-cols-2">

            {/* LEFT CONTENT */}

            <div>
              <SectionHeading
                eyebrow="Our Technology Ecosystem"
                title={
                  <>
                    The Right Technology
                    <span className="block text-blue-600">
                      for Every Challenge.
                    </span>
                  </>
                }
              />

              <div className="mt-7 space-y-5 text-base leading-8 text-slate-600">

                <p>
                  At InnovaRise Technology, we believe
                  technology should enable business growth,
                  simplify operations, and create meaningful
                  digital experiences.
                </p>

                <p>
                  Our technology approach spans software
                  development, mobile applications, artificial
                  intelligence, cloud computing, data
                  engineering, and modern digital
                  infrastructure.
                </p>

                <p>
                  We focus on identifying suitable
                  technologies based on your business
                  requirements, application objectives,
                  and long-term growth strategies.
                </p>

              </div>

              <Link
                to="/services"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Explore Our Services
                <ArrowUpRight size={18} />
              </Link>
            </div>

            {/* RIGHT VISUAL CARD */}

            <div className="relative isolate overflow-hidden rounded-[32px] bg-[#07152f] p-8 text-white sm:p-10">

              <div className="absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-blue-600/25 blur-[100px]" />

              <div className="inline-flex rounded-2xl bg-blue-500/15 p-5 text-blue-300">
                <Code2 size={36} strokeWidth={1.7} />
              </div>

              <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
                Engineering Excellence
              </p>

              <h3 className="mt-4 text-3xl font-bold leading-tight">
                Technology That
                <span className="block text-blue-300">
                  Creates Business Value.
                </span>
              </h3>

              <div className="mt-8 space-y-4">

                {technologyBenefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-blue-300"
                    />

                    <span className="text-sm font-medium text-slate-200">
                      {benefit}
                    </span>
                  </div>
                ))}

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY STACK */}

      <section className="bg-slate-50 py-24 lg:py-28">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <SectionHeading
            eyebrow="Technology Stack"
            title="Explore Our Technology Expertise."
            description="Discover the technologies, frameworks, platforms, and engineering tools that can support your digital transformation."
            centered
          />

          {/* SEARCH BAR */}

          <div className="mx-auto mt-10 max-w-xl">

            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">

              <Search
                size={21}
                className="shrink-0 text-slate-400"
              />

              <input
                type="search"
                aria-label="Search technologies"
                placeholder="Search Java, React, AWS, Python..."
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />

              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                  className="text-slate-400 hover:text-slate-900"
                >
                  <X size={19} />
                </button>
              )}

            </div>
          </div>

          {/* CATEGORY FILTERS */}

          <div className="mt-8 flex flex-wrap justify-center gap-3">

            {technologyCategories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                  activeCategory === category
                    ? "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                    : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                {category}
              </button>
            ))}

          </div>

          {/* RESULTS COUNT */}

          <div className="mt-10 flex items-center justify-between gap-4">

            <p
              aria-live="polite"
              className="text-sm font-medium text-slate-500"
            >
              Showing {filteredTechnologies.length} of{" "}
              {technologies.length} technology domains
            </p>

            {(searchQuery ||
              activeCategory !== "All Technologies") && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm font-bold text-blue-600 hover:text-blue-800"
              >
                Reset Filters
              </button>
            )}

          </div>

          {/* TECHNOLOGY CARDS */}

          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

            {filteredTechnologies.map((technology) => {
              const Icon = technology.icon;

              return (
                <article
                  key={technology.id}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
                >

                  {/* ICON */}

                  <div className="flex items-center justify-between gap-4">

                    <div className="inline-flex rounded-2xl bg-blue-50 p-4 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={29} strokeWidth={1.8} />
                    </div>

                    <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-500">
                      {technology.category}
                    </span>

                  </div>

                  {/* CONTENT */}

                  <h3 className="mt-7 text-xl font-bold tracking-tight text-slate-950">
                    {technology.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {technology.description}
                  </p>

                  <div className="mt-6 h-px bg-slate-100" />

                  {/* TECHNOLOGY TAGS */}

                  <p className="mt-6 text-xs font-bold uppercase tracking-widest text-slate-400">
                    Technologies & Tools
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">

                    {technology.tools.map((tool) => (
                      <span
                        key={tool}
                        className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                          query &&
                          tool.toLowerCase().includes(query)
                            ? "border-blue-300 bg-blue-100 text-blue-700"
                            : "border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                        }`}
                      >
                        {tool}
                      </span>
                    ))}

                  </div>

                  {/* CARD HOVER LINE */}

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-blue-600 transition-all duration-500 group-hover:w-full" />

                </article>
              );
            })}

          </div>

          {/* EMPTY SEARCH STATE */}

          {filteredTechnologies.length === 0 && (
            <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Search size={28} />
              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-900">
                No matching technologies found
              </h3>

              <p className="mt-3 text-sm text-slate-500">
                Try a different search term or select
                another technology category.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
              >
                View All Technologies
              </button>

            </div>
          )}

        </div>
      </section>

      {/* ENGINEERING PRINCIPLES */}

      <section className="relative isolate overflow-hidden bg-[#07152f] py-24 text-white lg:py-28">

        <div className="absolute -right-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px]" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mx-auto max-w-3xl text-center">

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300">
              Engineering Principles
            </p>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Built for Today.
              <span className="mt-2 block text-blue-300">
                Designed for Tomorrow.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-300">
              Our engineering philosophy focuses on
              creating technology solutions that deliver
              meaningful value and support evolving
              business requirements.
            </p>

          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

            {engineeringPrinciples.map((principle) => {
              const Icon = principle.icon;

              return (
                <article
                  key={principle.title}
                  className="group rounded-3xl border border-white/10 bg-white/5 p-7 transition hover:-translate-y-2 hover:border-blue-400/40 hover:bg-white/10"
                >

                  <div className="inline-flex rounded-2xl bg-blue-500/15 p-4 text-blue-300">
                    <Icon size={29} strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {principle.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {principle.description}
                  </p>

                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* TECHNOLOGY SELECTION PROCESS */}

      <section className="bg-white py-24 lg:py-28">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <SectionHeading
            eyebrow="Our Technology Approach"
            title="Choosing the Right Technology."
            description="Every project has unique requirements. Our structured approach helps align technology decisions with your business objectives."
            centered
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {selectionProcess.map((step) => (
              <article
                key={step.number}
                className="group relative rounded-3xl border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-xl"
              >

                <span className="text-5xl font-extrabold text-blue-100 transition group-hover:text-blue-200">
                  {step.number}
                </span>

                <h3 className="mt-6 text-xl font-bold text-slate-950">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>

              </article>
            ))}

          </div>

          <div className="mt-12 text-center">

            <Link
              to="/services/technology-consulting"
              className="inline-flex items-center gap-2 font-bold text-blue-600 transition hover:text-blue-800"
            >
              Explore Technology Consulting
              <ArrowRight size={19} />
            </Link>

          </div>

        </div>
      </section>

      {/* CONTACT CTA */}

      <ContactCTA />

    </>
  );
};

export default TechnologyPage;
