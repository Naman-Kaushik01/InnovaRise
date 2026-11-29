
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import SectionHeading from "../components/SectionHeading";
import industries from "../data/industries";

const Industries = () => {
  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-white py-24 lg:py-28"
    >

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* SECTION HEADING */}

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <SectionHeading
            eyebrow="Industries We Serve"
            title={
              <>
                Diverse Industries.
                <span className="block text-blue-600">
                  One Trusted Partner.
                </span>
              </>
            }
            description="We bring together technology expertise and specialized talent to support the evolving requirements of businesses across diverse industries."
          />

          <Link
            to="/industries"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-bold text-blue-600 transition hover:text-blue-800"
          >
            Explore All Industries

            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />

          </Link>

        </div>

        {/* INDUSTRY CARDS */}

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

          {industries.map((industry) => {

            const Icon = industry.icon;

            return (
              <Link
                key={industry.id}
                to={`/industries#${industry.id}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-slate-200 bg-slate-50 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:bg-white hover:shadow-xl"
              >

                <div className="flex items-center justify-between">

                  <div className="inline-flex rounded-2xl bg-blue-100/70 p-4 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">

                    <Icon
                      size={28}
                      strokeWidth={1.8}
                    />

                  </div>

                  <ArrowUpRight
                    size={21}
                    className="text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600"
                  />

                </div>

                <h3 className="mt-7 text-xl font-bold tracking-tight text-slate-950 transition group-hover:text-blue-600">
                  {industry.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">
                  {industry.description}
                </p>

                <div className="mt-6 h-px bg-slate-200" />

                <span className="mt-5 text-sm font-bold text-blue-600">
                  Explore Industry
                </span>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-blue-600 transition-all duration-500 group-hover:w-full" />

              </Link>
            );

          })}

        </div>

        {/* BOTTOM CTA */}

        <div className="mt-12 text-center">

          <Link
            to="/industries"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
          >
            Discover Our Industry Solutions
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </div>

    </section>
  );
};

export default Industries;
