
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Target,
  Layers3,
  Handshake,
  Lightbulb,
  Globe,
  Building2,
} from "lucide-react";

import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import ContactCTA from "../sections/ContactCTA";

import industries from "../data/industries";
import services from "../data/services";

const advantages = [
  {
    icon: Target,
    title: "Industry-Focused Approach",
    description:
      "Understanding the unique challenges, requirements, and objectives of your business sector.",
  },
  {
    icon: Layers3,
    title: "Customized Solutions",
    description:
      "Technology and workforce solutions designed around your specific operational requirements.",
  },
  {
    icon: Lightbulb,
    title: "Technology-Driven Innovation",
    description:
      "Leveraging modern technologies to identify opportunities for business improvement and digital transformation.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnerships",
    description:
      "Building collaborative business relationships through transparency, communication, and professional support.",
  },
];

const industryBenefits = [
  "Industry-specific technology solutions",
  "Specialized workforce support",
  "Customized software development",
  "Digital transformation opportunities",
  "Scalable business applications",
  "Business-focused technology consulting",
];

const IndustriesPage = () => {
  const [expandedIndustry, setExpandedIndustry] =
    useState(null);

  const toggleIndustry = (id) => {
    setExpandedIndustry((previous) =>
      previous === id ? null : id
    );
  };

  return (
    <>
      {/* PAGE HERO */}

      <PageHero
        eyebrow="Industries We Serve"
        title="Diverse Industries."
        highlight="One Trusted Technology Partner."
        description="We bring together technology, innovation, and specialized talent to support organizations across diverse industries and help them navigate evolving business challenges."
        breadcrumbs={[
          { label: "Industries" },
        ]}
        ctaText="Connect With Our Experts"
        ctaLink="/contact"
      />

      {/* INDUSTRY OVERVIEW */}

      <section className="bg-white py-24 lg:py-28">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="grid items-center gap-14 lg:grid-cols-2">

            {/* LEFT CONTENT */}

            <div>

              <SectionHeading
                eyebrow="Our Industry Expertise"
                title={
                  <>
                    Understanding Your Industry.
                    <span className="block text-blue-600">
                      Delivering the Right Solutions.
                    </span>
                  </>
                }
              />

              <div className="mt-7 space-y-5 text-base leading-8 text-slate-600">

                <p>
                  Every industry operates with its own
                  challenges, opportunities, and business
                  requirements. Finding the right technology
                  and talent is essential to achieving
                  sustainable growth.
                </p>

                <p>
                  At InnovaRise Technology, we focus on
                  understanding the unique needs of
                  organizations across diverse industries
                  and identifying solutions aligned with
                  their objectives.
                </p>

                <p>
                  From software development and artificial
                  intelligence to specialized staffing and
                  technology consulting, our approach
                  combines business understanding with
                  modern technology expertise.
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
                <Globe size={36} strokeWidth={1.7} />
              </div>

              <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
                Cross-Industry Solutions
              </p>

              <h3 className="mt-4 text-3xl font-bold leading-tight">
                Different Industries.
                <span className="block text-blue-300">
                  Shared Commitment to Excellence.
                </span>
              </h3>

              <div className="mt-8 grid grid-cols-2 gap-4">

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

                  <p className="text-4xl font-extrabold text-blue-300">
                    {String(industries.length).padStart(2, "0")}
                  </p>

                  <p className="mt-2 text-sm text-slate-300">
                    Industry Focus Areas
                  </p>

                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

                  <p className="text-4xl font-extrabold text-blue-300">
                    {String(services.length).padStart(2, "0")}
                  </p>

                  <p className="mt-2 text-sm text-slate-300">
                    Core Services
                  </p>

                </div>

              </div>

              <div className="mt-7 space-y-3">

                {industryBenefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-blue-300"
                    />

                    <span className="text-sm leading-6 text-slate-300">
                      {benefit}
                    </span>

                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* INDUSTRIES GRID */}

      <section
        id="industry-solutions"
        className="bg-slate-50 py-24 lg:py-28"
      >

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <SectionHeading
            eyebrow="Industries We Serve"
            title="Solutions Across Diverse Industries."
            description="Explore how our technology expertise and workforce solutions can support the unique requirements of different business sectors."
            centered
          />

          <div className="mt-14 grid items-start gap-7 md:grid-cols-2">

            {industries.map((industry) => {

              const Icon = industry.icon;

              const isExpanded =
                expandedIndustry === industry.id;

              const relatedServices = services.filter(
                (service) =>
                  industry.relatedServices.includes(
                    service.path
                  )
              );

              return (
                <article
                  id={industry.id}
                  key={industry.id}
                  className="group relative scroll-mt-28 overflow-hidden rounded-[28px] border border-slate-200 bg-white p-7 transition-all duration-300 hover:border-blue-200 hover:shadow-xl sm:p-9"
                >

                  {/* ICON AND NUMBER */}

                  <div className="flex items-center justify-between">

                    <div className="inline-flex rounded-2xl bg-blue-50 p-5 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">

                      <Icon
                        size={32}
                        strokeWidth={1.7}
                      />

                    </div>

                    <span className="text-5xl font-extrabold text-slate-100 transition group-hover:text-blue-100">
                      {industry.number}
                    </span>

                  </div>

                  {/* INDUSTRY CONTENT */}

                  <h3 className="mt-7 text-2xl font-bold tracking-tight text-slate-950">
                    {industry.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {industry.description}
                  </p>

                  <div className="mt-7 h-px bg-slate-100" />

                  {/* SOLUTIONS PREVIEW */}

                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.15em] text-slate-400">
                    Our Solutions
                  </p>

                  <div className="mt-4 space-y-3">

                    {industry.solutions
                      .slice(
                        0,
                        isExpanded
                          ? industry.solutions.length
                          : 3
                      )
                      .map((solution) => (
                        <div
                          key={solution}
                          className="flex items-start gap-3"
                        >

                          <CheckCircle2
                            size={18}
                            className="mt-0.5 shrink-0 text-blue-600"
                          />

                          <span className="text-sm font-medium leading-6 text-slate-700">
                            {solution}
                          </span>

                        </div>
                      ))}

                  </div>

                  {/* EXPAND BUTTON */}

                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      toggleIndustry(industry.id)
                    }
                    className="mt-7 flex w-full cursor-pointer items-center justify-between rounded-xl bg-blue-50 px-5 py-4 text-sm font-bold text-blue-600 transition hover:bg-blue-100"
                  >

                    {isExpanded
                      ? "Show Less"
                      : "Explore Industry Solutions"}

                    <ChevronDown
                      size={19}
                      className={`transition-transform duration-300 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />

                  </button>

                  {/* EXPANDED CONTENT */}

                  {isExpanded && (
                    <div className="mt-7 border-t border-slate-100 pt-6">

                      <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">
                        Related Services
                      </p>

                      <div className="mt-4 space-y-3">

                        {relatedServices.map((service) => {

                          const ServiceIcon = service.icon;

                          return (
                            <Link
                              key={service.path}
                              to={service.path}
                              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
                            >

                              <div className="flex items-center gap-3">

                                <ServiceIcon
                                  size={20}
                                  className="shrink-0 text-blue-600"
                                />

                                <span className="text-sm font-semibold text-slate-800">
                                  {service.title}
                                </span>

                              </div>

                              <ArrowUpRight
                                size={17}
                                className="shrink-0 text-blue-600"
                              />

                            </Link>
                          );

                        })}

                      </div>

                      <Link
                        to="/contact"
                        className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800"
                      >
                        Discuss Your Requirements
                        <ArrowRight size={17} />
                      </Link>

                    </div>
                  )}

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-blue-600 transition-all duration-500 group-hover:w-full" />

                </article>
              );

            })}

          </div>

        </div>

      </section>

      {/* WHY CHOOSE INNOVARISE */}

      <section className="relative isolate overflow-hidden bg-[#07152f] py-24 text-white lg:py-28">

        <div className="absolute -right-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px]" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mx-auto max-w-3xl text-center">

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300">
              The InnovaRise Advantage
            </p>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Industry Understanding.
              <span className="mt-2 block text-blue-300">
                Technology Expertise.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-300">
              We combine business understanding,
              technology capabilities, and a collaborative
              approach to support organizations across
              different industries.
            </p>

          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

            {advantages.map((advantage) => {

              const Icon = advantage.icon;

              return (
                <article
                  key={advantage.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-7 transition hover:-translate-y-2 hover:border-blue-400/40 hover:bg-white/10"
                >

                  <div className="inline-flex rounded-2xl bg-blue-500/15 p-4 text-blue-300">

                    <Icon
                      size={29}
                      strokeWidth={1.8}
                    />

                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {advantage.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {advantage.description}
                  </p>

                </article>
              );

            })}

          </div>

        </div>

      </section>

      {/* CUSTOM INDUSTRY SOLUTIONS */}

      <section className="bg-white py-24 lg:py-28">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="relative isolate overflow-hidden rounded-[36px] border border-blue-100 bg-blue-50 p-8 sm:p-12 lg:p-16">

            <div className="absolute -right-20 -top-20 -z-10 h-80 w-80 rounded-full bg-blue-200/50 blur-[90px]" />

            <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">

              <div className="max-w-3xl">

                <div className="inline-flex rounded-2xl bg-white p-4 text-blue-600 shadow-sm">
                  <Building2 size={30} />
                </div>

                <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                  Beyond Industry Boundaries
                </p>

                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                  Don't See Your Industry Listed?
                </h2>

                <p className="mt-5 text-base leading-8 text-slate-600">
                  Every business is unique. We welcome
                  opportunities to understand new industry
                  requirements and explore customized
                  technology and workforce solutions
                  aligned with your business objectives.
                </p>

              </div>

              <Link
                to="/contact"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Let's Discuss Your Business
                <ArrowUpRight size={18} />
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* CONTACT CTA */}

      <ContactCTA />

    </>
  );
};

export default IndustriesPage;
